import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'

import arrowRight from '../assets/arrow-right.svg'
import fr from '../assets/france.png'
import phoneIcon from '../assets/phone_btn.svg'
import uk from '../assets/uk.png'

const navItems = [
	{ key: 'nav.home', path: '/', section: null },
	{ key: 'nav.services', path: '/#services', section: 'services' },
	{ key: 'nav.works', path: '/', section: 'works' },
	{ key: 'nav.faq', path: '/#faq', section: 'faq' },
	{ key: 'nav.contact', path: '/#contacts', section: 'contacts' }
]

const Header: React.FC = () => {
	const { t, i18n } = useTranslation()
	const navigate = useNavigate()
	const location = useLocation()
	const [showLangDropdown, setShowLangDropdown] = useState(false)
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false)
	const phoneNumber = '+1(403)6076658'

	const currentLang = i18n.language === 'fr' ? { flag: fr, label: 'Français', code: 'fr' } : { flag: uk, label: 'English', code: 'en' }
	const otherLang = i18n.language === 'fr' ? { flag: uk, label: 'English', code: 'en' } : { flag: fr, label: 'Français', code: 'fr' }

	const handleNavClick = (e: React.MouseEvent, section: string | null) => {
		e.preventDefault()
		setIsMenuOpen(false)

		if (!section) {
			navigate('/')
			return
		}

		if (location.pathname !== '/') {
			navigate('/', { state: { scrollTo: section } })
		} else {
			const element = document.getElementById(section)
			element?.scrollIntoView({ behavior: 'smooth' })
		}
	}

	const handleToggleLangDropdown = () => {
		setShowLangDropdown(!showLangDropdown)
	}

	const handleToggleMenu = () => {
		setIsMenuOpen(!isMenuOpen)
	}

	const handleChangeLanguage = (langCode: string) => {
		i18n.changeLanguage(langCode)
		setShowLangDropdown(false)
	}

	const handlePhoneModalOpen = () => {
		setIsPhoneModalOpen(true)
	}

	const handlePhoneModalClose = () => {
		setIsPhoneModalOpen(false)
	}

	const handleOutsideClick = (e: MouseEvent) => {
		const target = e.target as HTMLElement
		if (!target.closest('.language-dropdown')) {
			setShowLangDropdown(false)
		}
	}

	useEffect(() => {
		if (showLangDropdown) {
			document.addEventListener('click', handleOutsideClick)
		} else {
			document.removeEventListener('click', handleOutsideClick)
		}
		return () => {
			document.removeEventListener('click', handleOutsideClick)
		}
	}, [showLangDropdown])

	useEffect(() => {
		if (isMenuOpen || isPhoneModalOpen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [isMenuOpen, isPhoneModalOpen])

	return (
		<header className='p-5 h-[120px] fixed top-0 left-0 w-full z-50 bg-cement flex items-center justify-between sm:justify-center gap-4 md:gap-8 lg:gap-12'>
			<button
				className='sm:hidden flex flex-col items-center justify-center w-10 h-10 rounded-md text-bg gap-1'
				onClick={handleToggleMenu}
				aria-label="Open menu"
				aria-expanded={isMenuOpen}
			>
				<span className='block w-6 h-[2px] bg-bg rounded-full'></span>
				<span className='block w-6 h-[2px] bg-bg rounded-full'></span>
				<span className='block w-6 h-[2px] bg-bg rounded-full'></span>
			</button>
			<nav className="sm:flex hidden items-center justify-center gap-4 md:gap-8 text-sm 2xl:text-base font-medium text-bg">
				{navItems.map((item) => (
					<a
						key={item.key}
						href={item.section ? `#${item.section}` : '/'}
						onClick={(e) => handleNavClick(e, item.section)}
						className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
					>
						{t(item.key)}
					</a>
				))}
			</nav>
			<div className='flex items-center gap-2 sm:gap-3'>
				<button
					onClick={handlePhoneModalOpen}
					className='h-[37px] w-[37px] rounded-[5px] bg-bg flex items-center justify-center hover:opacity-80 duration-300'
					aria-label={t('header.callButton')}
				>
					<img src={phoneIcon} alt='phone' className='w-[18px] h-[18px]' />
				</button>
				<div className='relative w-[135px] min-h-[37px] sm:min-h-[37px] z-[9999] language-dropdown'>
					<div className='absolute top-0 bg-bg px-[10px] py-[6.5px] rounded-[5px] min-h-[37px] flex flex-col items-center justify-center '>
						<button
							onClick={handleToggleLangDropdown}
							className="flex items-center gap-[5px] w-full"
						>
							<img
								src={arrowRight}
								alt="arrow"
								className={`transition-transform duration-300 ${showLangDropdown ? 'rotate-90' : ''}`}
							/>
							<img src={currentLang.flag} alt="flag" />
							<p className='text-primary 2xl:text-base text-sm'>
								{currentLang.label}
							</p>
						</button>
						{showLangDropdown && (
							<>
								<span className='block w-full h-[1px] bg-primary my-1'></span>
								<button
									onClick={(e) => {
										e.stopPropagation()
										handleChangeLanguage(otherLang.code)
									}}
									className="flex items-center gap-[5px] w-full hover:opacity-80 transition-opacity"
								>
									<img className='opacity-0' src={arrowRight} alt="arrow" />
									<img src={otherLang.flag} alt="flag" />
									<p className='text-primary 2xl:text-base text-sm'>
										{otherLang.label}
									</p>
								</button>
							</>
						)}
					</div>
				</div>
			</div>

			{createPortal(
				<>
					{isPhoneModalOpen && (
						<div className='fixed inset-0 bg-black/40 z-[9998] flex items-center justify-center p-4' onClick={handlePhoneModalClose}>
							<div className='bg-bg rounded-x p-5 w-full max-w-[320px] shadow-2xl' onClick={(e) => e.stopPropagation()}>
								<p className='text-primary font-semibold text-center mb-2'>{t('header.callTitle')}</p>
								<p className='text-primary text-center text-xl font-extrabold mb-5'>{phoneNumber}</p>
								<div className='flex flex-col gap-3'>
									<a href={`tel:${phoneNumber}`} className='bg-primary hover:bg-cement duration-300 text-bg rounded-x h-11 flex items-center justify-center font-medium' onClick={handlePhoneModalClose}>
										{t('header.callNow')}
									</a>
									<button type='button' className='border border-primary hover:bg-primary hover:text-bg duration-300 text-primary rounded-x h-11 font-medium' onClick={handlePhoneModalClose}>
										{t('header.cancel')}
									</button>
								</div>
							</div>
						</div>
					)}
					{isMenuOpen && (
						<div
							className='fixed inset-0 bg-black/40 z-[9998] sm:hidden'
							onClick={() => setIsMenuOpen(false)}
						/>
					)}
					<aside
						className={`fixed top-0 left-0 h-full w-[260px] bg-cement z-[9999] sm:hidden transform transition-transform duration-300 shadow-2xl ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
					>
						<div className='p-5 flex items-center h-[120px] justify-between border-b border-bg/20'>
							<button
								className='w-8 h-8 flex items-center justify-center text-bg text-3xl leading-none hover:opacity-70 transition-opacity'
								onClick={() => setIsMenuOpen(false)}
								aria-label="Close menu"
							>
								×
							</button>
						</div>
						<nav className='flex flex-col p-5 text-base font-medium text-bg'>
							{navItems.map((item) => (
								<a
									key={item.key}
									href={item.section ? `#${item.section}` : '/'}
									onClick={(e) => handleNavClick(e, item.section)}
									className='py-3 border-b border-bg/10 hover:opacity-70 transition-opacity'
								>
									{t(item.key)}
								</a>
							))}
						</nav>
					</aside>
				</>,
				document.body
			)}
		</header>
	)
}

export default Header