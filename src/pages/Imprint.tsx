import React from 'react'
import { useTranslation } from 'react-i18next'

const Imprint: React.FC = () => {
	const { t } = useTranslation()

	return (
		<section className='sm:py-14 py-10'>
			<div className='max-w-[1200px] px-5 mx-auto'>
				<h1 className='lg:text-[50px] sm:text-3xl text-2xl font-extrabold sm:mb-10 mb-8 text-center'>{t('imprint.title')}</h1>
				<div className='md:text-2xl sm:text-xl font-medium text-primary flex flex-col gap-5 sm:gap-8'>
					<p className='sm:indent-8 indent-4'>
						{t('imprint.section1Title')}<br />
						{t('imprint.name')}<br />
						{t('imprint.street')}<br />
						{t('imprint.city')}<br />
						{t('imprint.country')}
					</p>
					<p className='sm:indent-8 indent-4'>
						{t('imprint.contactTitle')}<br />
						{t('imprint.phone')}<br />
						{t('imprint.email')}
					</p>
					<p className='sm:indent-8 indent-4'>
						{t('imprint.responsibleTitle')}<br />
						{t('imprint.name')}<br />
						{t('imprint.street')}<br />
						{t('imprint.city')}
					</p>
				</div>
			</div>
		</section>
	)
}

export default Imprint