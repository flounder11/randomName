import React, { useState } from 'react'

const TakeCookies = () => {
	const [accept, setAccept] = useState(false)

	const acceptCookies = () => {
		setAccept(true)
	}

	if (accept) return null

	return (
		<div className='absolute bottom-0 mb-3'>
			<div className='p-3 text-sm opacity-70 shadow-[0px_-13px_16px_7px_rgba(34,60,80,0.2)]'>
				Мы используем cookies для улучшения работы сайта, анализа трафика и
				персонализации. Используя сайт или кликая на Я согласен, вы соглашаетесь
				с нашей политикой использования персональных данных и cookies в
				соответствии с
				<br />
				<a className='text-blue-950 underline' href='https://calcus.ru/privacy'>
					{' '}
					Политикой о персональных данных.
				</a>
			</div>
			<button
				onClick={acceptCookies}
				className='bg-green-700 cursor-pointer w-11/12 p-2 mx-auto block mt-2 text-gray-50 rounded'
			>
				Я согласен
			</button>
		</div>
	)
}

export default TakeCookies
