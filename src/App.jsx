import React, { useState } from 'react'
import './App.css'
import SelectText from './SelectText'
import TakeCookies from './TakeCookies'
import GenerateWord from './GenerateWord'

function App() {
	const [names, setNames] = useState([])
	return (
		<>
			<section>
				<h1
					className='w-full h-25 bg-green-700 text-gray-50 text-3xl items-center mx-auto
          flex pl-6 shadow-2xl font-semibold'
				>
					RandomWord
				</h1>
			</section>

			<div>
				<div className='flex items-center gap-3 my-4 ml-3'>
					<img className='w-7' src='/visualization.png' alt='rand' />
					<p className='text-gray-700'>Выбор случайного слова из списка</p>
				</div>
				<hr />
			</div>

			<section className='my-4 mx-3'>
				<p className='bg-gray-300 rounded p-3 my-2 text-xs font-light w-10/12'>
					Одно слово, после нажимать сохранить
				</p>

				<div className='flex items-center gap-1 mb-2 ml-3'>
					{names.map((name, index) => (
						<SelectText
							key={index}
							name={name}
							onRemote={() => {
								setNames(prev => prev.filter((_, i) => i !== index))
							}}
						/>
					))}
				</div>

				<GenerateWord names={names} setNames={setNames} />
			</section>

			<TakeCookies />
		</>
	)
}

export default App
