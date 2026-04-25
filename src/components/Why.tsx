import React from 'react'
import { useTranslation } from 'react-i18next'

import first from '../assets/why/1.png'
import second from '../assets/why/2.png'
import third from '../assets/why/3.png'
import fourth from '../assets/why/4.png'
import SectionTitle from './SectionTitle'

const Why: React.FC = () => {
	const { t } = useTranslation()
	const [activeId, setActiveId] = React.useState<string>('01')

	const items = [
		{
			id: '01',
			title: t('why.step1Title'),
			subtitle: t('why.step1Subtitle'),
			description: t('why.step1Desc'),
			img: first
		},
		{
			id: '02',
			title: t('why.step2Title'),
			description: t('why.step2Desc'),
			img: second
		},
		{
			id: '03',
			title: t('why.step3Title'),
			description: t('why.step3Desc'),
			img: third
		},
		{
			id: '04',
			title: t('why.step4Title'),
			description: t('why.step4Desc'),
			img: fourth
		}
	]

	return (
		<section id='services' className="py-12 sm:py-20">
			<div className="content_container">
				<SectionTitle title={t('why.title')} />
				<p className='sm:mt-10 mt-8 text-cement text-center font-medium sm:text-xl text-lg md:text-3xl'>
					{t('why.subtitle')}
				</p>
				<p className='sm:mb-8 mb-5 mt-5 text-center font-medium sm:text-xl text-lg md:text-2xl'>We deliver certified, insured and structured handyman services for homeowners, landlords and property managers. Every project is handled with professional standards and attention to detail.</p>
				<div className='flex sm:flex-row flex-col gap-5 items-stretch sm:h-[565px]'>
					{items.map((item) => (
						<div
							className={`relative rounded-x overflow-hidden cursor-pointer transition-all duration-500 ${activeId === item.id ? 'w-full' : 'sm:w-[200px]'
								}`}
							key={item.id}
							onClick={() => setActiveId(item.id)}
						>
							<img className='absolute top-0 left-0 w-full h-full object-cover' src={item.img} alt={item.id} />
							<div className='w-full absolute top-0 left-0 h-full bg-black/20'></div>
							<div className='py-5 px-5 xl:px-9 flex flex-col sm:gap-0 gap-8 justify-between h-full relative z-[3]'>
								<div className='why_item-id flex-shrink-0'>
									{item.id}
								</div>
								{activeId === item.id && (
									<div className='mt-auto text-white'>
										<h3 className='sm:mb-5 mb-3 sm:text-2xl text-xl md:text-[35px] font-semibold transition-opacity duration-700 opacity-0 animate-[fadeIn_0.7s_0.2s_forwards]'>{item.title}</h3>
										{item.subtitle && <span className='sm:text-xl lg:text-2xl font-semibold transition-opacity duration-700 opacity-0 animate-[fadeIn_0.7s_0.3s_forwards]'>{item.subtitle}</span>}
										<p className='sm:text-xl lg:text-2xl font-semibold transition-opacity duration-700 opacity-0 animate-[fadeIn_0.7s_0.3s_forwards]'>{item.description}</p>
									</div>
								)}
							</div>
						</div>
					))
					}
				</div>
			</div>
		</section>
	)
}

export default Why