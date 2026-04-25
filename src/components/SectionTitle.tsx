import React from 'react'

interface SectionTitleProps {
	title: string
	extra?: string
	align?: 'left' | 'center' | 'right'
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, extra, align = 'center' }) => {
	return (
		<h2 className={`md:text-5xl sm:text-4xl text-3xl font-extrabold text-primary ${extra} text-${align}`}>{title}</h2>
	)
}

export default SectionTitle