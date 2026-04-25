import React from 'react'
import { Outlet } from 'react-router-dom'

import Footer from './Footer'
import Header from './Header'
import Seo from './Seo'
import TelegramButton from './TelegramButton'

const Layout: React.FC = () => {
	return (
		<div className='wrapper text-base'>
			<Seo />
			<Header />
			<main className='pt-[120px]'>
				<Outlet />
			</main>
			<Footer />
			<TelegramButton />
		</div>
	)
}

export default Layout
