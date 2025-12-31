import React, { useRef, useState } from 'react'

const GenerateWord = ({ names, setNames }) => {
	const [text, setText] = useState('')
	const [randName, setRandName] = useState('')
	const countRef = useRef(0)

	const saveText = () => {
		if (text.length !== 0) {
			// добавление в массив новые элементы
			setNames(prev => [...prev, text])
			setText('')
			console.log(names)
		}
	}

	const generate = () => {
		let nextName

		if (countRef.current === 3) {
			let randIndex = Math.floor(Math.random() * names.length)
			if (randIndex === 3) {
				randIndex--
			}
			nextName = names[randIndex]
			console.log(randIndex)

			countRef.current = 0
		} else {
			nextName = names[names.length - 1]

			countRef.current += 1
		}

		setRandName(nextName)
	}

	return (
		<div className='flex flex-col gap-3'>
			<textarea
				className='border rounded-2xl p-2 w-9/12 h-25'
				value={text}
				onChange={e => setText(e.target.value)}
			></textarea>

			<button className='bg-green-600 rounded cursor-pointer px-3 h-12 w-36 flex gap-1 items-center  text-gray-50 mb-2'>
				<img className='w-7' src='/tap.png' alt='' />
				<span onClick={saveText}>Сохранить</span>
			</button>

			{randName && (
				<div className='bg-green-300/35 p-3 pl-4 text-lg rounded font-medium'>
					{randName}
				</div>
			)}

			<button
				onClick={generate}
				className='bg-green-600 p-3 cursor-pointer font-medium rounded text-gray-50'
			>
				Сгенерировать
			</button>
		</div>
	)
}

export default GenerateWord
