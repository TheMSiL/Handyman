import React from 'react'
import { useTranslation } from 'react-i18next'

import SectionTitle from './SectionTitle'

interface ServedProps {
	handleToggleModal: () => void
}

const Served: React.FC<ServedProps> = ({ handleToggleModal }) => {
	const { t } = useTranslation()
	const areasLocations = t('areas.locations', { returnObjects: true }) as string[]
	return (
		<section className='sm:py-20 py-12'>
			<div className='content_container'>
				<SectionTitle title={t('areas.title')} />
				<div className='mt-8 grid xl:grid-cols-2 gap-8 items-start'>
					<div className='overflow-hidden rounded-x border border-primary/10'>
						<iframe
							title='Calgary service map'
							src='https://www.google.com/maps?q=80+Mahogany+Rd+SE,+Calgary&z=12&output=embed'
							className='w-full min-h-[320px] sm:min-h-[420px]'
							loading='lazy'
							referrerPolicy='no-referrer-when-downgrade'
							allowFullScreen
						/>
					</div>
					<div className='flex flex-col gap-6'>
						<p className='sm:text-xl leading-relaxed'>{t('areas.description')}</p>
						<ul className='grid sm:grid-cols-2 gap-x-10 gap-y-3 pl-5 list-disc marker:text-primary'>
							{areasLocations.map((locationName) => (
								<li key={locationName} className='font-semibold text-primary/90'>
									{locationName}
								</li>
							))}
						</ul>
						<div className='bg-bg/80 rounded-x p-5 sm:p-7 max-w-[420px] mx-auto w-full flex flex-col items-center gap-4'>
							<button onClick={handleToggleModal} className='bg-primary duration-300 hover:bg-cement w-full sm:w-[372px] h-12 sm:h-[53px] text-bg sm:text-xl flex items-center justify-center rounded-x font-medium'>{t('hero.whatsapp')}</button>
							<button onClick={handleToggleModal} className='border border-primary hover:bg-primary hover:text-bg duration-300 rounded-x w-[292px] h-9 sm:h-[43px] font-medium sm:text-xl flex items-center justify-center'>
								{t('hero.requestButton')}
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Served