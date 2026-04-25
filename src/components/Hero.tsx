import React from 'react'
import { useTranslation } from 'react-i18next'

import heroImg from '../assets/hero.png'
import SectionTitle from './SectionTitle'

interface HeroProps {
	toggleModal: () => void
}

const Hero: React.FC<HeroProps> = ({ toggleModal }) => {
	const { t } = useTranslation()

	return (
		<section id='hero-section' className='sm:py-20 py-12'>
			<div className="content_container flex xl:flex-row flex-col items-center gap-6">
				<div className='flex flex-col gap-5 sm:gap-7'>
					<SectionTitle title={t('hero.title')} extra='text-center xl:text-left' />
					<p className='font-medium text-xl sm:text-3xl text-center xl:text-left'>{t('hero.subtitle')}</p>
					<div className='flex flex-col items-center  justify-center gap-5'>
						<button onClick={toggleModal} className='bg-primary duration-300 hover:bg-cement w-full sm:w-[392px] h-12 sm:h-[53px] text-bg sm:text-xl flex items-center justify-center rounded-x font-medium'>{t('hero.whatsapp')}</button>
						<button onClick={toggleModal} className='border border-primary hover:bg-primary hover:text-bg duration-300 rounded-x w-[302px] h-9 sm:h-[43px] font-medium sm:text-xl flex items-center justify-center'>
							{t('hero.requestButton')}
						</button>
						<p className='text-primary/80 sm:text-base text-sm text-center'>{t('hero.availability')}</p>
					</div>
				</div>
				<img src={heroImg} alt="hero" className='rounded-x xl:max-w-[650px] 2xl:max-w-[750px]' />
			</div>
		</section>
	)
}

export default Hero