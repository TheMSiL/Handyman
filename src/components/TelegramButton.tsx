import React, { useEffect, useState } from 'react'

import messageIcon from '../assets/Message.svg'
import ContactForm from './ContactForm'

const TelegramButton: React.FC = () => {
	const [isVisible, setIsVisible] = useState(false)
	const [showModal, setShowModal] = useState(false)

	const handleToggleModal = () => {
		setShowModal((prev) => !prev)
	}

	useEffect(() => {
		const handleScroll = () => {
			const heroSection = document.getElementById('hero-section')

			if (!heroSection) {
				setIsVisible(false)
				return
			}

			const heroBottom = heroSection.getBoundingClientRect().bottom
			setIsVisible(heroBottom <= 0)
		}

		handleScroll()
		window.addEventListener('scroll', handleScroll, { passive: true })
		window.addEventListener('resize', handleScroll)

		return () => {
			window.removeEventListener('scroll', handleScroll)
			window.removeEventListener('resize', handleScroll)
		}
	}, [])

	if (!isVisible) {
		return null
	}

	return (
		<>
			<button
				type='button'
				onClick={handleToggleModal}
				className='fixed bottom-6 right-6 z-50 w-14 h-14 bg-cement rounded-full flex items-center justify-center shadow-lg opacity-70 hover:opacity-100 hover:scale-110 transition-transform duration-300 group'
				aria-label='Send Request'
			>
				<img src={messageIcon} alt='message' className='w-7 h-7' />
				<span className='absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping'></span>
				<span className='absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full'></span>
			</button>

			{showModal && (
				<div className='fixed z-[9999] top-0 left-0 w-full h-full p-5 lg:p-14 bg-primary/50 flex justify-center sm:items-center' onClick={handleToggleModal}>
					<ContactForm type='modal' onClose={handleToggleModal} />
				</div>
			)}
		</>
	)
}

export default TelegramButton
