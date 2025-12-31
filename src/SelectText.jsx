import React from 'react'

const SelectText = ({ name, onRemote }) => {
	return (
		<div
			onClick={onRemote}
			className='bg-gray-300 items-center py-0.5 pl-2 pr-1 cursor-pointer rounded gap-1 flex 
          hover:py-1 hover:px-2 transition-discrete ease duration-200'
		>
			<span>{name}</span>
			<span>x</span>
		</div>
	)
}

export default SelectText
