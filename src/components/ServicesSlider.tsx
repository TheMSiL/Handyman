import { ChevronLeft, ChevronRight } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import type { Swiper as SwiperClass } from 'swiper'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import close_mob from '../assets/close.svg'
import close from '../assets/close_slide.svg'
import img_1 from '../assets/services/1.png'
import img_2 from '../assets/services/2.png'
import img_3 from '../assets/services/3.png'
import img_4 from '../assets/services/4.png'
import img_5 from '../assets/services/5.png'
import img_6 from '../assets/services/6.png'
import img_7 from '../assets/services/7.png'
import img_8 from '../assets/services/8.png'
import SectionTitle from './SectionTitle'


const ServicesSlider: React.FC = () => {
	const { t } = useTranslation()
	const [activeIndex, setActiveIndex] = React.useState(0)
	const swiperRef = React.useRef<SwiperClass | null>(null)
	const [showModal, setShowModal] = React.useState(false)
	const [selectedService, setSelectedService] = React.useState<typeof services[0] | null>(null)

	React.useEffect(() => {
		if (showModal) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [showModal])

	const services = [
		{
			title: t('prices.service1CardTitle', { defaultValue: t('prices.service1') }),
			img: img_1,
			extra: {
				title: t('prices.service1Title'),
				description: t('prices.service1Desc'),
			},
		},
		{
			title: t('prices.service2CardTitle', { defaultValue: t('prices.service2') }),
			img: img_2,
			extra: {
				title: t('prices.service2Title'),
				description: t('prices.service2Desc'),
			},
		},
		{
			title: t('prices.service3CardTitle', { defaultValue: t('prices.service3') }),
			img: img_3,
			extra: {
				title: t('prices.service3Title'),
				description: t('prices.service3Desc'),
			},
		},
		{
			title: t('prices.service4CardTitle', { defaultValue: t('prices.service4') }),
			img: img_4,
			extra: {
				title: t('prices.service4Title'),
				description: t('prices.service4Desc'),
			},
		},
		{
			title: t('prices.service5CardTitle', { defaultValue: t('prices.service5') }),
			img: img_5,
			extra: {
				title: t('prices.service5Title'),
				description: t('prices.service5Desc'),
			},
		},
		{
			title: t('prices.service6CardTitle', { defaultValue: t('prices.service6') }),
			img: img_6,
			extra: {
				title: t('prices.service6Title'),
				description: t('prices.service6Desc'),
			},
		},
		{
			title: t('prices.service7CardTitle', { defaultValue: t('prices.service7') }),
			img: img_7,
			extra: {
				title: t('prices.service7Title'),
				description: t('prices.service7Desc'),
			},
		},
		{
			title: t('prices.service8CardTitle', { defaultValue: t('prices.service8') }),
			img: img_8,
			extra: {
				title: t('prices.service8Title'),
				description: t('prices.service8Desc'),
			},
		},
	]

	return (
		<section id="works" className="sm:py-20 py-12">
			<div className="content_container">
				<SectionTitle title={t('prices.title')} />
				<p className='sm:my-10 my-8 text-cement text-center font-medium sm:text-xl text-lg md:text-2xl md:max-w-[88%] mx-auto'>
					{t('prices.subtitle')}
				</p>
				<div className="relative">
					<Swiper
						modules={[Navigation, Pagination, Autoplay]}
						spaceBetween={24}
						slidesPerView={1}
						loop={true}
						onSwiper={(swiper) => {
							swiperRef.current = swiper
						}}
						onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
						navigation={{
							prevEl: '.services-prev',
							nextEl: '.services-next',
						}}
						autoplay={{
							delay: 3500,
							disableOnInteraction: false,
						}}
						breakpoints={{
							640: {
								slidesPerView: 2,
								spaceBetween: 20,
							},
							768: {
								slidesPerView: 3,
								spaceBetween: 24,
							},
							1200: {
								slidesPerView: 4,
								spaceBetween: 24,
							},
						}}

					>
						{services.map((s, index) => (
							<SwiperSlide key={index}>
								<div
									className='bg-white rounded-[20px] relative rounded-b-[20px] h-full overflow-hidden transition-transform duration-300 group cursor-pointer'
									onClick={() => {
										if (s.extra) {
											setSelectedService(s)
											setShowModal(true)
										}
									}}
								>
									<img className='md:h-[300px] h-[250px] w-full rounded-t-[20px] object-cover' src={s.img} alt={s.title} />
									<div className='md:py-8 py-5 px-5 flex flex-col items-center gap-4'>
										<p className='text-xl font-semibold text-center'>
											{s.title}
										</p>
										<button
											type='button'
											className='bg-primary hover:bg-cement duration-300 text-bg rounded-x px-6 h-10 font-medium'
											onClick={(e) => {
												e.stopPropagation()
												if (s.extra) {
													setSelectedService(s)
													setShowModal(true)
												}
											}}
										>
											{t('prices.readMore', { defaultValue: 'Read more' })}
										</button>
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
					<div className="flex items-center justify-center gap-4 mt-8">
						<button
							className="services-prev bg-cement rounded-full w-10 h-10 flex items-center justify-center  hover:opacity-90 transition-opacity disabled:opacity-50"
							aria-label="Previous"
						>
							<ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-bg" />
						</button>
						<div className="services-pagination">
							{services.map((_, index) => (
								<button
									key={index}
									className={`sm:w-3 w-2 h-2 sm:h-3 rounded-full mx-1 ${activeIndex === index ? 'bg-cement' : 'bg-akaroa/50'}`}
									onClick={() => swiperRef.current?.slideToLoop(index)}
								></button>
							))}
						</div>
						<button
							className="services-next bg-cement rounded-full w-10 h-10 flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
							aria-label="Next"
						>
							<ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-bg" />
						</button>
					</div>
				</div>
			</div>

			{showModal && selectedService?.extra && (
				<div
					className='fixed z-[9999] top-0 left-0 w-full h-full p-5 md:p-14 bg-primary/50 flex justify-center items-center'
					onClick={() => setShowModal(false)}
				>
					<div
						className='bg-bg max-w-[1200px] w-full max-h-[90vh] overflow-y-auto relative'
						onClick={(e) => e.stopPropagation()}
					>
						<button
							onClick={() => setShowModal(false)}
							className='absolute z-10 top-4 right-4'
						>
							<img src={close} className='md:block hidden' alt="close" />
							<img src={close_mob} className='block md:hidden' alt="close" />
						</button>

						<div className='flex md:flex-row flex-col items-stretch'>
							<div className='relative xl:w-[420px] w-full md:w-[250px]'>
								<img
									src={selectedService.img}
									alt={selectedService.title}
									className='w-full md:h-full h-[250px] object-cover'
								/>
								<div className='md:hidden absolute inset-0 bg-black/40'></div>
							</div>

							<div className='flex-1 flex flex-col gap-3 sm:gap-5 lg:gap-8 p-5 sm:p-8'>
								<h2 className='sm:text-2xl text-xl lg:text-3xl font-bold text-primary text-center'>{selectedService.extra.title}</h2>
								<div
									className='font-medium sm:text-base text-sm lg:text-xl flex flex-col gap-3 sm:gap-5 text-primary service-description'
									dangerouslySetInnerHTML={{ __html: selectedService.extra.description }}
								/>

								<div className='flex lg:flex-row flex-col items-center justify-center gap-3 sm:gap-5'>
									<a href='https://t.me/The_Financial_Architect' target='_blank' rel='noopener noreferrer' className='bg-primary duration-300 hover:bg-cement w-full sm:w-[372px] h-12 sm:h-[53px] text-bg sm:text-xl flex items-center justify-center rounded-x font-medium'>{t('prices.whatsapp')}</a>
									<button onClick={() => {
										setShowModal(false)
										setTimeout(() => {
											const element = document.getElementById('contacts')
											if (element) {
												element.scrollIntoView({ behavior: 'smooth' })
											}
										}, 100)
									}} className='border border-primary hover:bg-primary hover:text-bg duration-300 rounded-x w-[292px] h-12 sm:h-[53px] font-medium sm:text-xl flex items-center justify-center'>
										{t('prices.requestButton')}
									</button>

								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</section>
	)
}

export default ServicesSlider