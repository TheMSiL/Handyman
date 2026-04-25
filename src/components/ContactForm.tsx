import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import message from '../assets/Message.svg';
import phone from '../assets/Phone.svg';
import close from '../assets/close.svg';

interface ContactFormProps {
	type?: 'modal' | 'inline';
	onClose?: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ type = 'inline', onClose }) => {
	const { t, i18n } = useTranslation()

	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '+1 ',
		streetAddress: '',
		postalCode: '',
		projectType: '',
		message: '',
		agreement: false
	})
	const [photos, setPhotos] = useState<File[]>([])
	const [isProjectTypeOpen, setIsProjectTypeOpen] = useState(false)
	const [projectTypeOptions, setProjectTypeOptions] = useState<string[]>([])
	const fileInputRef = useRef<HTMLInputElement>(null)
	const projectTypeRef = useRef<HTMLDivElement>(null)

	const [errors, setErrors] = useState({
		name: '',
		email: '',
		phone: '',
		streetAddress: '',
		postalCode: '',
		projectType: '',
		message: '',
		agreement: '',
		photos: ''
	})

	const [isSubmitting, setIsSubmitting] = useState(false)
	const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null)

	const validateEmail = (email: string) => {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		return re.test(email)
	}

	const validatePhone = (phone: string) => {
		const trimmedPhone = phone.trim()
		// Должно быть +1 и ровно 10 цифр после
		const phonePattern = /^\+1\s?\d{10}$/
		return phonePattern.test(trimmedPhone.replace(/[\s()-]/g, ''))
	}

	const validatePostalCode = (postalCode: string) => {
		const normalized = postalCode.trim().toUpperCase().replace(/[\s-]/g, '')
		// Канадский почтовый код: A1A1A1 (6 символов)
		const canadianPostalCodePattern = /^[A-Z]\d[A-Z]\d[A-Z]\d$/
		return canadianPostalCodePattern.test(normalized)
	}

	useEffect(() => {
		setProjectTypeOptions(t('contactForm.projectTypeOptions', { returnObjects: true }) as string[])
	}, [t])

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (projectTypeRef.current && !projectTypeRef.current.contains(event.target as Node)) {
				setIsProjectTypeOpen(false)
			}
		}

		document.addEventListener('mousedown', handleClickOutside)
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [])

	const validatePhotos = (selectedFiles: File[]) => {
		const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif']
		const maxFileSize = 5 * 1024 * 1024

		for (const file of selectedFiles) {
			const extension = file.name.split('.').pop()?.toLowerCase() || ''
			const isValidMime = file.type.startsWith('image/') || file.type === 'application/octet-stream'

			if (!allowedExtensions.includes(extension) || !isValidMime) {
				return t('contactForm.errorPhotoFormat')
			}

			if (file.size > maxFileSize) {
				return t('contactForm.errorPhotoSize')
			}
		}

		return ''
	}

	const validateForm = () => {
		const newErrors = {
			name: '',
			email: '',
			phone: '',
			streetAddress: '',
			postalCode: '',
			projectType: '',
			message: '',
			agreement: '',
			photos: ''
		}

		let isValid = true

		if (!formData.name.trim()) {
			newErrors.name = t('contactForm.nameLabel') + ' ' + t('contactForm.errorRequired')
			isValid = false
		}

		if (!formData.email.trim()) {
			newErrors.email = t('contactForm.emailLabel') + ' ' + t('contactForm.errorRequired')
			isValid = false
		} else if (!validateEmail(formData.email)) {
			newErrors.email = t('contactForm.errorEmail')
			isValid = false
		}

		if (!formData.phone.trim()) {
			newErrors.phone = t('contactForm.phoneLabel') + ' ' + t('contactForm.errorRequired')
			isValid = false
		} else if (!validatePhone(formData.phone)) {
			newErrors.phone = t('contactForm.errorPhone')
			isValid = false
		}

		if (!formData.streetAddress.trim()) {
			newErrors.streetAddress = t('contactForm.streetAddressLabel') + ' ' + t('contactForm.errorRequired')
			isValid = false
		}

		if (!formData.postalCode.trim()) {
			newErrors.postalCode = t('contactForm.postalCodeLabel') + ' ' + t('contactForm.errorRequired')
			isValid = false
		} else if (!validatePostalCode(formData.postalCode)) {
			newErrors.postalCode = t('contactForm.errorPostalCode')
			isValid = false
		}

		if (!formData.projectType.trim()) {
			newErrors.projectType = t('contactForm.projectTypeLabel') + ' ' + t('contactForm.errorRequired')
			isValid = false
		}

		if (!formData.message.trim()) {
			newErrors.message = t('contactForm.messageLabel') + ' ' + t('contactForm.errorRequired')
			isValid = false
		} else if (formData.message.trim().length < 10) {
			newErrors.message = t('contactForm.errorMessageMinLength')
			isValid = false
		}

		if (photos.length > 5) {
			newErrors.photos = t('contactForm.errorPhotoCount')
			isValid = false
		}

		if (!formData.agreement) {
			newErrors.agreement = t('contactForm.errorAgreement')
			isValid = false
		}

		setErrors(newErrors)
		return isValid
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()

		setSubmitStatus(null)

		if (!validateForm()) {
			return
		}

		setIsSubmitting(true)

		const redirectToRequestReceived = () => {
			const currentLang = i18n.language === 'fr' ? 'fr' : 'en'
			window.location.assign(`/request-received/?lang=${currentLang}`)
		}

		try {
			const requestData = new FormData()
			requestData.append('name', formData.name)
			requestData.append('email', formData.email)
			requestData.append('phone', formData.phone)
			requestData.append('streetAddress', formData.streetAddress)
			requestData.append('postalCode', formData.postalCode)
			requestData.append('projectType', formData.projectType)
			requestData.append('message', formData.message)

			photos.forEach((file) => {
				requestData.append('photos[]', file)
			})

			const response = await fetch('/sendmail.php', {
				method: 'POST',
				body: requestData
			})

			const data = await response.json()

			if (data.status === 'Success') {
				setSubmitStatus({ type: 'success', message: t('contactForm.successMessage') })
				setFormData({ name: '', email: '', phone: '+1 ', streetAddress: '', postalCode: '', projectType: '', message: '', agreement: false })
				setPhotos([])
				setTimeout(() => {
					if (type === 'modal' && onClose) {
						onClose()
					}
					redirectToRequestReceived()
				}, 400)
			} else {
				setSubmitStatus({ type: 'error', message: t('contactForm.errorMessage') })
			}
		} catch (error) {
			setSubmitStatus({ type: 'error', message: t('contactForm.errorMessage') })
			console.error('Error submitting form:', error)
		} finally {
			setIsSubmitting(false)
		}
	}

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value, type } = e.target
		const checked = (e.target as HTMLInputElement).checked

		let nextValue = value

		if (name === 'name') {
			// Только буквы, пробелы, дефисы и апострофы
			nextValue = value.replace(/[^a-zA-Z\s'-]/g, '')
		}

		if (name === 'phone') {
			// Убираем все кроме цифр
			const digits = value.replace(/\D/g, '')
			// Если пользователь удалил +1, возвращаем его
			if (!value.startsWith('+1')) {
				nextValue = '+1 '
			} else {
				// Ограничиваем до 10 цифр после +1
				const phoneDigits = digits.slice(1, 11) // Берем цифры после 1
				nextValue = '+1 ' + phoneDigits
			}
		}

		if (name === 'postalCode') {
			// Только буквы и цифры, максимум 6 символов, автоматически в верхний регистр
			nextValue = value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)
		}

		setFormData(prev => ({
			...prev,
			[name]: type === 'checkbox' ? checked : nextValue
		}))

		if (errors[name as keyof typeof errors]) {
			setErrors(prev => ({
				...prev,
				[name]: ''
			}))
		}
	}

	const handleProjectTypeSelect = (value: string) => {
		setFormData(prev => ({
			...prev,
			projectType: value
		}))
		setIsProjectTypeOpen(false)
		if (errors.projectType) {
			setErrors(prev => ({
				...prev,
				projectType: ''
			}))
		}
	}

	const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (!e.target.files) return

		// Ограничиваем выбор только до 5 фото
		const remainingSlots = 5 - photos.length
		if (remainingSlots <= 0) {
			setErrors(prev => ({
				...prev,
				photos: t('contactForm.errorPhotoCount')
			}))
			e.target.value = ''
			return
		}

		const selectedFiles = Array.from(e.target.files).slice(0, remainingSlots)

		if (!selectedFiles.length) {
			return
		}

		const photoValidationError = validatePhotos(selectedFiles)

		if (photoValidationError) {
			setErrors(prev => ({
				...prev,
				photos: photoValidationError
			}))
			e.target.value = ''
			return
		}

		setPhotos(prev => [...prev, ...selectedFiles])
		setErrors(prev => ({
			...prev,
			photos: ''
		}))
		e.target.value = ''
	}

	const handlePhotoRemove = (index: number) => {
		setPhotos(prev => prev.filter((_, fileIndex) => fileIndex !== index))
	}

	return (
		<div className={`${type === 'modal' ? 'max-h-[90vh] sm:max-h-[80vh]' : 'max-h-max sm:max-h-[70vh]'} sm:p-6 p-5 bg-cement rounded-x w-fit  relative overflow-y-auto custom-scrollbar`} onClick={(e) => e.stopPropagation()}>
			{type === 'modal' && <img src={close} alt="close" className='absolute top-4 right-4 cursor-pointer' onClick={onClose} />}
			<div className={`flex items-center gap-5 lg:gap-8 ${type === 'modal' ? 'flex-col sm:pt-0 pt-5' : 'lg:flex-row flex-col'}`}>
				<div className='flex flex-col gap-5 lg:gap-10'>
					<div className={`text-bg ${type === 'modal' ? 'max-w-[380px] text-center' : 'lg:max-w-[300px]'}`}>
						<h4 className={`md:text-3xl sm:text-2xl text-lg mb-1 font-extrabold  ${type === 'modal' ? 'text-center' : 'lg:text-start text-center'}`}>{t('contactForm.title')}</h4>
						<p className='lg:text-start text-center'>{t('contactForm.subtitle')}</p>
					</div>
					{type !== 'modal' && <div className='flex flex-col gap-1.5'>
						<a className='flex items-center gap-1.5 text-sm text-bg font-medium duration-300 hover:text-white' href="tel:+14036076658">
							<img src={phone} alt="phone" />
							+1 (403) 607 6658
						</a>
						<a className='flex items-center gap-1.5 text-sm text-bg font-medium duration-300 hover:text-white' href="mailto:service@hadyman-prime.ca">
							<img src={message} alt="message" />
							service@hadyman-prime.ca
						</a>
					</div>}
				</div>
				<form onSubmit={handleSubmit} className='flex flex-col gap-5 w-full sm:text-base text-sm lg:w-[460px]'>
					{submitStatus && (
						<div className={`p-4 rounded-lg ${submitStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
							{submitStatus.message}
						</div>
					)}

					<div className='flex flex-col gap-2'>
						<label className='font-medium text-sm text-bg' htmlFor="name">{t('contactForm.nameLabel')}</label>
						<input
							name='name'
							id='name'
							value={formData.name}
							onChange={handleChange}
							className={`py-3 px-4 placeholder:text-primary/50 text-cemen bg-bg border rounded-lg outline-none ${errors.name ? 'border-bg' : 'border-bg'}`}
							type="text"
							placeholder={t('contactForm.namePlaceholder')}
						/>
						{errors.name && <span className='text-bg text_red text-sm'>{errors.name}</span>}
					</div>

					<div className='flex flex-col gap-2'>
						<label className='font-medium text-sm text-bg' htmlFor="email">{t('contactForm.emailLabel')}</label>
						<input
							name='email'
							id='email'
							value={formData.email}
							onChange={handleChange}
							className={`py-3 px-4 placeholder:text-primary/50 text-cemen bg-bg border rounded-lg outline-none ${errors.email ? 'border-bg' : 'border-bg'}`}
							type="email"
							placeholder={t('contactForm.emailPlaceholder')}
						/>
						{errors.email && <span className='text-bg text_red text-sm'>{errors.email}</span>}
					</div>

					<div className='flex flex-col gap-2'>
						<label className='font-medium text-sm text-bg' htmlFor="phone">{t('contactForm.phoneLabel')}</label>
						<input
							name='phone'
							id='phone'
							value={formData.phone}
							onChange={handleChange}
							className='py-3 px-4 placeholder:text-primary/50 text-cemen bg-bg border rounded-lg outline-none border-bg'
							type='tel'
							inputMode='numeric'
							maxLength={14}
							placeholder='+1 4035551234'
						/>
						{errors.phone && <span className='text-bg text_red text-sm'>{errors.phone}</span>}
					</div>

					<div className='grid sm:grid-cols-2 gap-3'>
						<div className='flex flex-col gap-2'>
							<label className='font-medium text-sm text-bg' htmlFor="streetAddress">{t('contactForm.streetAddressLabel')}</label>
							<input
								name='streetAddress'
								id='streetAddress'
								value={formData.streetAddress}
								onChange={handleChange}
								className='py-3 px-4 placeholder:text-primary/50 text-cemen bg-bg border rounded-lg outline-none border-bg'
								type='text'
								placeholder={t('contactForm.streetAddressPlaceholder')}
							/>
							{errors.streetAddress && <span className='text-bg text_red text-sm'>{errors.streetAddress}</span>}
						</div>
						<div className='flex flex-col gap-2'>
							<label className='font-medium text-sm text-bg' htmlFor="postalCode">{t('contactForm.postalCodeLabel')}</label>
							<input
								name='postalCode'
								id='postalCode'
								value={formData.postalCode}
								onChange={handleChange}
								className='py-3 px-4 placeholder:text-primary/50 text-cemen bg-bg border rounded-lg outline-none border-bg'
								type='text'
								inputMode='text'
								maxLength={6}
								placeholder='T2X1V4'
							/>
							{errors.postalCode && <span className='text-bg text_red text-sm'>{errors.postalCode}</span>}
						</div>
					</div>

					<div className='flex flex-col gap-2' ref={projectTypeRef}>
						<label className='font-medium text-sm text-bg'>{t('contactForm.projectTypeLabel')}</label>
						<button
							type='button'
							onClick={() => setIsProjectTypeOpen(prev => !prev)}
							className='py-3 px-4 bg-bg border border-bg rounded-lg text-left flex items-center justify-between text-primary'
						>
							<span className={formData.projectType ? '' : 'text-primary/50'}>
								{formData.projectType || t('contactForm.projectTypePlaceholder')}
							</span>
							<span className='text-cement'>{isProjectTypeOpen ? '▲' : '▼'}</span>
						</button>
						{isProjectTypeOpen && (
							<div className='bg-bg border border-bg rounded-lg mt-1 max-h-56 overflow-y-auto custom-scrollbar'>
								{projectTypeOptions.map((option) => (
									<button
										key={option}
										type='button'
										onClick={() => handleProjectTypeSelect(option)}
										className='w-full text-left px-4 py-2 hover:bg-primary/10 text-primary'
									>
										{option}
									</button>
								))}
							</div>
						)}
						{errors.projectType && <span className='text-bg text_red text-sm'>{errors.projectType}</span>}
					</div>

					<div className='flex flex-col gap-2'>
						<label className='font-medium text-sm text-bg' htmlFor="message">{t('contactForm.messageLabel')}</label>
						<textarea
							name='message'
							id='message'
							value={formData.message}
							onChange={handleChange}
							className={`py-3 px-4 min-h-[95px] resize-none placeholder:text-primary/50 text-cemen bg-bg border rounded-lg outline-none ${errors.message ? 'border-bg' : 'border-bg'}`}
							placeholder={t('contactForm.messagePlaceholder')}
						/>
						{errors.message && <span className='text-bg text_red text-sm'>{errors.message}</span>}
					</div>

					<div className='flex flex-col gap-2'>
						<label className='font-medium text-sm text-bg'>{t('contactForm.photosLabel')}</label>
						<input
							ref={fileInputRef}
							type='file'
							multiple
							accept='.jpg,.jpeg,.png,.webp,.heic,.heif'
							onChange={handlePhotoChange}
							className='hidden'
						/>
						<button
							type='button'
							onClick={() => fileInputRef.current?.click()}
							disabled={photos.length >= 5}
							className='py-3 px-4 bg-bg border border-bg rounded-lg text-left text-primary hover:bg-primary/10 duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
						>
							{t('contactForm.photosButton')} {photos.length > 0 && `(${photos.length}/5)`}
						</button>
						<p className='text-bg/80 text-xs'>{t('contactForm.photosHint')}</p>
						{photos.length > 0 && (
							<ul className='flex flex-col gap-2'>
								{photos.map((file, index) => (
									<li key={`${file.name}-${index}`} className='bg-bg rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-primary text-sm'>
										<span className='truncate'>{file.name}</span>
										<button type='button' onClick={() => handlePhotoRemove(index)} className='text-cement hover:text-primary duration-300'>
											{t('contactForm.removePhoto')}
										</button>
									</li>
								))}
							</ul>
						)}
						{errors.photos && <span className='text-bg text_red text-sm'>{errors.photos}</span>}


						<label className='flex items-start gap-2 text-sm text-bg'>
							<span className='relative mt-1 h-4 w-4 block shrink-0'>
								<input
									type='checkbox'
									name='agreement'
									checked={formData.agreement}
									onChange={handleChange}
									className={`peer h-4 w-4 flex items-center justify-center appearance-none rounded border bg-bg outline-none cursor-pointer checked:bg-primary checked:border-primary ${errors.agreement ? 'border-bg' : 'border-bg'}`}
								/>
								<svg
									viewBox='0 0 12 10'
									className='pointer-events-none absolute top-[3px] left-[3px] h-2.5 w-2.5 opacity-0 text-bg peer-checked:opacity-100'
									fill='none'
									aria-hidden='true'
								>
									<path d='M1 5.5L4.5 9L11 1.5' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
								</svg>
							</span>
							<span>{t('contactForm.agreement')}</span>
						</label>
						{errors.agreement && <span className='text-bg text_red text-sm'>{errors.agreement}</span>}
					</div>

					<button
						type='submit'
						disabled={isSubmitting}
						className='sm:mt-5 bg-primary duration-300 hover:bg-primary/60 rounded-x p-4 w-full sm:w-fit mx-auto text-bg font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
					>
						{isSubmitting ? t('contactForm.sending') : t('contactForm.submit')}
					</button>
				</form>
			</div>
		</div>
	)
}

export default ContactForm