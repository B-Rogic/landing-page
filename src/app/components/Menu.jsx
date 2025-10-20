'use client'
import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import '../menu.css'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const Menu = () => {
    const containerRef = useRef();
    const [isOpen, setIsOpen] = useState(false);
    const tl = useRef();

     useGSAP(() => {
        gsap.set('.clip-link', { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' });
        gsap.set('.animation-nav-link', { y: 100 });

        tl.current = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
            .to('.clip-path', { // Main menu animation
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                duration: 0.5,
            },)
            .to('.clip-link', { // Individual link wrappers reveal
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                stagger: 0.1,
                duration: 0.6,
                ease: 'power2.out'
            }, "<+0.1") 
            .to('.animation-nav-link', { // Links slide up
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power2.out'
            }, "<"); 

    }, { scope: containerRef });

    useEffect(() => {
        if(isOpen) {
            tl.current.play()
        } else{
            tl.current.reverse()
        }
    }, [isOpen])

    const handleClick = () => {
        setIsOpen(false)
    }

  return (
    <div ref={containerRef} className="flex z-10 justify-between items-center p-5 fixed top-0 left-0 w-full">
        <h1 onClick={() => setIsOpen(!isOpen)} className="text-2xl font-bold text-white cursor-pointer font-oswald">MTA-DEV</h1>
        <p className="text-white">Close</p>
        <div className="flex flex-col p-5 absolute clip-path w-full left-0 top-0 bg-[#171717] h-screen text-white">
          <div className="flex justify-between items-center">
            <h1 onClick={() => setIsOpen(!isOpen)} className="text-2xl font-bold text-white cursor-pointer">MTA-DEV</h1>
            <p onClick={() => setIsOpen(false)} className="text-white cursor-pointer font-montserrat font-bold">Close</p>
          </div>
          <div className="flex flex-col gap-3 w-1/2 mx-auto">
            <div className='clip-link'>
                <Link href={`/`} className="text-6xl animation-nav-link block font-oswald" onClick={handleClick}>HOME</Link>
            </div>
            <div className='clip-link'>
                <Link href={`/about`} className="text-6xl animation-nav-link block font-oswald" onClick={handleClick}>ABOUT</Link>
            </div>
            <div className='clip-link'>
                <Link href={`/contact`} className="text-6xl animation-nav-link block font-oswald" onClick={handleClick}>CONTACT</Link>
            </div>
            <div className='clip-link'>
                <Link href={`/gallery`} className="text-6xl animation-nav-link block font-oswald" onClick={handleClick}>GALLERY</Link>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Menu
