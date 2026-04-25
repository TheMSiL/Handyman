import { ChevronLeft, ChevronRight } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import type { Swiper as SwiperClass } from 'swiper'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import SectionTitle from './SectionTitle'

import first from '../assets/reviews/1.png'
import second from '../assets/reviews/2.png'
import third from '../assets/reviews/3.png'
import fourth from '../assets/reviews/4.png'
import fifth from '../assets/reviews/5.png'
import six from '../assets/reviews/6.png'
import seven from '../assets/reviews/7.png'
import eight from '../assets/reviews/8.png'

const Reviews: React.FC = () => {
	const { t } = useTranslation()
	const [activeIndex, setActiveIndex] = React.useState(0)
	const swiperRef = React.useRef<SwiperClass | null>(null)

	const reviews = [
		{
			img: first,
			description: t('reviews.review1'),
			title: t('reviews.name1'),
			service: t('reviews.service1'),
			location: t('reviews.location1'),
			time: t('reviews.time1'),
			rating: '5.0',
		},
		{
			img: second,
			description: t('reviews.review2'),
			title: t('reviews.name2'),
			service: t('reviews.service2'),
			location: t('reviews.location2'),
			time: t('reviews.time2'),
			rating: '5.0',
		},
		{
			img: third,
			description: t('reviews.review3'),
			title: t('reviews.name3'),
			service: t('reviews.service3'),
			location: t('reviews.location1'),
			time: t('reviews.time3'),
			rating: '5.0',
		},
		{
			img: fourth,
			description: t('reviews.review4'),
			title: t('reviews.name4'),
			service: t('reviews.service4'),
			location: t('reviews.location1'),
			time: t('reviews.time4'),
			rating: '5.0',
		},
		{
			img: fifth,
			description: t('reviews.review5'),
			title: t('reviews.name5'),
			service: t('reviews.service5'),
			location: t('reviews.location1'),
			time: t('reviews.time5'),
			rating: '5.0',
		},
		{
			img: six,
			description: t('reviews.review6'),
			title: t('reviews.name6'),
			service: t('reviews.service6'),
			location: t('reviews.location1'),
			time: t('reviews.time6'),
			rating: '5.0',
		},
		{
			img: seven,
			description: t('reviews.review7'),
			title: t('reviews.name7'),
			service: t('reviews.service7'),
			location: t('reviews.location1'),
			time: t('reviews.time7'),
			rating: '5.0',
		},
		{
			img: eight,
			description: t('reviews.review8'),
			title: t('reviews.name8'),
			service: t('reviews.service8'),
			location: t('reviews.location1'),
			time: t('reviews.time8'),
			rating: '5.0',
		},
	]

	return (
		<section className='sm:py-20 py-12'>
			<div className="content_container">
				<SectionTitle title={t('reviews.title')} />
				<p className='sm:my-10 my-8 text-cement text-center font-medium sm:text-xl text-lg md:text-2xl md:max-w-[88%] mx-auto'>
					{t('reviews.subtitle')}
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
							prevEl: '.reviews-prev',
							nextEl: '.reviews-next',
						}}
					>
						{reviews.map((r, index) => (
							<SwiperSlide key={index}>
								<div className='flex xl:flex-row flex-col items-stretch gap-5'>
									<img className='xl:max-w-[35vw] mx-auto max-h-[250px] sm:max-h-[580px] object-contain w-full' src={r.img} alt={r.title} />
									<div className='flex flex-col gap-5 sm:gap-8 xl:gap-16 xl:max-w-[45vw]'>
										<div className='bg-cement p-5 sm:p-8 rounded-x text-bg font-medium text-lg sm:text-2xl max-h-[620px]'>
											{r.service && (
												<div className='font-bold mb-3 text-xl sm:text-3xl'>{r.service}</div>
											)}
											{r.description}
										</div>
										<div className='pl-5 space-y-3'>
											<p className='text-cement sm:text-2xl text-lg md:text-[35px] font-medium'>
												— {r.title}
											</p>
											{(r.location || r.time || r.rating) && (
												<div className='flex flex-wrap gap-x-4 gap-y-1 text-cement text-base sm:text-xl'>
													{r.location && <div>📍 {r.location}</div>}
													{r.time && <div>⏱ {r.time}</div>}
													{r.rating && <div>⭐ {r.rating}</div>}
												</div>
											)}
										</div>
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
					<div className="flex items-center justify-center gap-4 mt-8">
						<button
							className="reviews-prev bg-cement rounded-full w-10 h-10 flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
							aria-label="Previous"
						>
							<ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-bg" />
						</button>
						<div className="reviews-pagination">
							{reviews.map((_, index) => (
								<button
									key={index}
									className={`sm:w-3 w-2 h-2 sm:h-3 rounded-full mx-1 ${activeIndex === index ? 'bg-cement' : 'bg-akaroa/50'}`}
									onClick={() => swiperRef.current?.slideToLoop(index)}
								></button>
							))}
						</div>
						<button
							className="reviews-next bg-cement rounded-full w-10 h-10 flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
							aria-label="Next"
						>
							<ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-bg" />
						</button>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Reviews