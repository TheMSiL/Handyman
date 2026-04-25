import React from 'react'
import { useTranslation } from 'react-i18next'

const DataProtection: React.FC = () => {
	const { t } = useTranslation()

	return (
		<section className='sm:py-14 py-10'>
			<div className='max-w-[1200px] px-5 mx-auto'>
				<h1 className='lg:text-[50px] sm:text-3xl text-2xl font-extrabold sm:mb-10 mb-8 text-center'>{t('dataProtection.title')}</h1>
				<div className='md:text-2xl sm:text-xl font-medium text-primary flex flex-col gap-5 sm:gap-8'>
					{/* Section 1: Responsible Party */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('dataProtection.section1Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section1Intro')}</p>
						<p>
							{t('imprint.name')}<br />
							{t('imprint.street')}<br />
							{t('imprint.city')}<br />
							{t('imprint.country')}<br />
							{t('imprint.email')}
						</p>
					</div>

					{/* Section 2: Access Data / Server Log Files */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('dataProtection.section2Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section2Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section2Text2')}</p>
						<ul className='sm:ml-16 ml-8 list-disc flex flex-col gap-2'>
							<li>{t('dataProtection.section2Item1')}</li>
							<li>{t('dataProtection.section2Item2')}</li>
							<li>{t('dataProtection.section2Item3')}</li>
							<li>{t('dataProtection.section2Item4')}</li>
							<li>{t('dataProtection.section2Item5')}</li>
						</ul>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section2Text3')}</p>
					</div>

					{/* Section 3: Contact via Email or Form */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('dataProtection.section3Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section3Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section3Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section3Text3')}</p>
					</div>

					{/* Section 4: Contact via Telegram */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('dataProtection.section4Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section4Text1')}</p>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section4Text2')}</p>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section4Text3')}</p>
					</div>

					{/* Section 5: Cookies */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('dataProtection.section5Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section5Text1')}</p>
					</div>

					{/* Section 6: Rights of Data Subjects */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('dataProtection.section6Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section6Text1')}</p>
						<ul className='sm:ml-16 ml-8 list-disc flex flex-col gap-2'>
							<li>{t('dataProtection.section6Item1')}</li>
							<li>{t('dataProtection.section6Item2')}</li>
							<li>{t('dataProtection.section6Item3')}</li>
							<li>{t('dataProtection.section6Item4')}</li>
							<li>{t('dataProtection.section6Item5')}</li>
						</ul>
					</div>

					{/* Section 7: Privacy Contact */}
					<div className='flex flex-col gap-5 sm:gap-10'>
						<h4 className='sm:pl-8 pl-4 sm:text-3xl text-xl font-bold'>{t('dataProtection.section7Title')}</h4>
						<p className='sm:indent-8 indent-4'>{t('dataProtection.section7Text1')}</p>
					</div>
				</div>
			</div>
		</section>
	)
}


export default DataProtection