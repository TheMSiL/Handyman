import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import ContactForm from '../components/ContactForm'
import FAQ from '../components/FAQ'
import Hero from '../components/Hero'
import Reviews from '../components/Reviews'
import ServicesSlider from '../components/ServicesSlider'
import Why from '../components/Why'
import Served from '../components/Served'


const Home: React.FC = () => {
	const location = useLocation()
	const [showModal, setShowModal] = useState(false)

	const handleToggleModal = () => {
		setShowModal(!showModal)
	}

	useEffect(() => {
		if (location.state?.scrollTo) {
			setTimeout(() => {
				const element = document.getElementById(location.state.scrollTo)
				element?.scrollIntoView({ behavior: 'smooth' })
			}, 100)
		}
	}, [location])

	useEffect(() => {
		if (showModal) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [showModal])

	return (
		<>
			<Hero toggleModal={handleToggleModal} />
			<Why />
			<ServicesSlider />
			<Reviews />
			<FAQ />
			<Served handleToggleModal={handleToggleModal} />
			{
				showModal && (
					<div className='fixed z-[9999] top-0 left-0 w-full h-full p-5 lg:p-14 bg-primary/50 flex justify-center sm:items-center' onClick={handleToggleModal}>
						<ContactForm type='modal' onClose={handleToggleModal} />
					</div>
				)
			}
		</>
	)
}

export default Home
