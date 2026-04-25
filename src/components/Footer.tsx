import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import ContactForm from './ContactForm'

const Footer: React.FC = () => {
	const { t } = useTranslation()

	return (
		<footer id='contacts' className='bg-primary py-10 sm:py-14 lg:px-5'>
			<div className="content_container">
				<div className='mb-5 flex xl:flex-row flex-col items-center justify-center gap-9'>
					<div className='xl:max-w-[395px] text-bg text-center'>
						<h3 className='lg:text-4xl text-3xl font-extrabold mb-4'>{t('footer.title')}</h3>
					</div>
					<ContactForm />
				</div>
				<div className='pt-8 border-t border-t-bg/50 text-center sm:text-base text-sm text-bg/50'>
					{t('footer.copyright')} — <Link className='duration-300 hover:text-bg' to='/imprint'>{t('footer.imprint')} </Link> • <Link className='duration-300 hover:text-bg' to='/data-protection'>{t('footer.dataProtection')} </Link> • <Link className='duration-300 hover:text-bg' to='/agb'>{t('footer.agb')}</Link>
				</div>
			</div>
		</footer>
	)
}

export default Footer