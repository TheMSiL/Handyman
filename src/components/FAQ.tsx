import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'


export default function FAQ() {
	const { t } = useTranslation()
	const [openIndex, setOpenIndex] = useState<number | null>(null)

	const faq = [
		{
			q: t('faq.q1'),
			a: t('faq.a1')
		},
		{
			q: t('faq.q2'),
			a: t('faq.a2')
		},
		{
			q: t('faq.q3'),
			a: t('faq.a3')
		},
		{
			q: t('faq.q4'),
			a: t('faq.a4')
		},
		{
			q: t('faq.q5'),
			a: t('faq.a5')
		},
		{
			q: t('faq.q6'),
			a: t('faq.a6')
		},
		{
			q: t('faq.q7'),
			a: t('faq.a7')
		},
		{
			q: t('faq.q8'),
			a: t('faq.a8')
		},
	]

	const toggleItem = (index: number) => {
		setOpenIndex(openIndex === index ? null : index)
	}

	return (
		<section id="faq" className="sm:py-20 py-12">
			<div className="content_container flex lg:flex-row flex-col items-center gap-10 xl:gap-20">
				<h3 className='md:text-5xl sm:text-4xl text-3xl font-extrabold text-primary flex-shrink-0'>
					{t('faq.title')} <br className='lg:block hidden' />
					<span className='text-cement'>
						{t('faq.titleHighlight')}
					</span>
				</h3>
				<div className="space-y-4">
					{faq.map((item, index) => (
						<div
							key={item.q}
							className="rounded-x border border-akaroa overflow-hidden"
						>
							<button
								onClick={() => toggleItem(index)}
								className="w-full p-5 flex items-center gap-5 justify-between text-left"
							>
								<h3 className="font-semibold sm:text-xl lg:text-2xl text-primary">{item.q}</h3>
								<div className='bg-cement rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0'>
									<ChevronRight
										className={`w-6 h-6 text-bg flex-shrink-0 transition-transform duration-300 ${openIndex === index ? '-rotate-90' : ''
											}`}
									/>
								</div>
							</button>
							<div
								className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'
									}`}
							>
								<p className="px-5 pb-5 leading-relaxed sm:text-base text-sm lg:text-xl text-cement">{item.a}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
