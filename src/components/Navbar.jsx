import React from 'react'
import { appleImg, bagImg, searchImg } from '../utils'
import { navLists } from '../constants'

const Navbar = () => {
    return (
        <header className='w-full py-6 sm:px-10 px-5 flex justify-center items-center'>
            <nav className='flex w-full screen-max-width'>
                <img src={appleImg} alt="appleIcon" height={18} width={18}/>

                <div className='flex justify-center max-sm:hidden flex-1'>
                {navLists.map((nav) => (
                    <div key={nav} className='px-5 text-gray text-sm font-medium cursor-pointer hover:text-white transition-all'>
                        {nav}
                    </div>
                ))}
            </div>

            <div className='flex items-baseline gap-7 max-sm:flex-1 max-sm:justify-end'>
                <img src={searchImg} alt="searchIcon" height={18} width={18}/>
                <img src={bagImg} alt="bagIcon" height={18} width={18}/>
            </div>
            </nav>

        </header>
    )
}

export default Navbar