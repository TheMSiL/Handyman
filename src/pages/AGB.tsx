import React from 'react'
import { useTranslation } from 'react-i18next'

const AGB: React.FC = () => {
	const { t } = useTranslation()

	return (
		<section className='sm:py-14 py-10'>
			<div className='max-w-[1200px] px-5 mx-auto'>
				<h1 className='lg:text-[50px] sm:text-3xl text-2xl font-extrabold sm:mb-10 mb-8 text-center'>{t('agb.title')}</h1>
				<p className='text-center md:text-2xl sm:text-xl text-lg font-semibold text-primary mb-8'>{t('agb.subtitle')}</p>
				<div className='md:text-2xl sm:text-xl font-medium text-primary flex flex-col gap-5 sm:gap-8'>

					{/* Section 1: Scope of Application */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section1Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section1Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section1Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section1Text3')}</p>
					</div>

					{/* Section 2: Conclusion of Contract */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section2Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section2Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section2Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section2Text3')}</p>
					</div>

					{/* Section 3: Scope of Services */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section3Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section3Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section3Text2')}</p>
						<ul className='sm:ml-16 ml-8 list-disc flex flex-col gap-2'>
							<li>{t('agb.section3Item1')}</li>
							<li>{t('agb.section3Item2')}</li>
						</ul>
						<p className='sm:indent-8 indent-4'>{t('agb.section3Text3')}</p>
					</div>

					{/* Section 4: Service Contract */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section4Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section4Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section4Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section4Text3')}</p>
					</div>

					{/* Section 5: Client's Obligations */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section5Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section5Text1')}</p>
						<ul className='sm:ml-16 ml-8 list-disc flex flex-col gap-2'>
							<li>{t('agb.section5Item1')}</li>
							<li>{t('agb.section5Item2')}</li>
							<li>{t('agb.section5Item3')}</li>
						</ul>
						<p className='sm:indent-8 indent-4'>{t('agb.section5Text2')}</p>
					</div>

					{/* Section 6: Prices and Payment */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section6Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section6Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section6Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section6Text3')}</p>
					</div>

					{/* Section 7: Liability */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section7Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section7Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section7Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section7Text3')}</p>
						<ul className='sm:ml-16 ml-8 list-disc flex flex-col gap-2'>
							<li>{t('agb.section7Item1')}</li>
							<li>{t('agb.section7Item2')}</li>
							<li>{t('agb.section7Item3')}</li>
						</ul>
						<p className='sm:indent-8 indent-4'>{t('agb.section7Text4')}</p>
					</div>

					{/* Section 8: Appointment Cancellations */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section8Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section8Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section8Text2')}</p>
					</div>

					{/* Section 9: Right of Withdrawal */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section9Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section9Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section9Text2')}</p>
					</div>

					{/* Section 10: Data Protection */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section10Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section10Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section10Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section10Text3')}</p>
					</div>

					{/* Section 11: Photo and Documentation Rights */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section11Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section11Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section11Text2')}</p>
					</div>

					{/* Section 12: Final Provisions */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('agb.section12Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('agb.section12Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section12Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('agb.section12Text3')}</p>
					</div>

				</div>
			</div>
		</section>
	)
}

export default AGB