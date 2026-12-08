"use client"

import Image from 'next/image'
import { TransitionLink as Link } from '@/feature/components/loading/PageTransition'
import React, { useRef } from 'react'
import TextMarqee from '../textMarqee/TextMarqee'
import { useGSAP } from '@gsap/react'
import gsap from '@/lib/gsap'

const marqueeList = [
    "Software Engineer",
    "Creative Frontend Developer",
    "Product Builder",
    "Ux & ui Desginer",
];

const Footer = () => {
    const textMarqeeRef = useRef<HTMLDivElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!textMarqeeRef.current || !containerRef.current) return

        gsap.set(textMarqeeRef.current, {
            yPercent: 150
        })

        gsap.to(textMarqeeRef.current, {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 1,
            }
        })
    }, { scope: containerRef })

    return (
        <div
            className='relative w-full lg:h-dvh'
            style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
            ref={containerRef}
        >
            <div className='relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-primary py-10 lg:fixed lg:bottom-0 lg:left-0 lg:-z-10 lg:h-dvh lg:min-h-0 lg:overflow-y-auto lg:py-12 xl:py-[83px]'>

                <div className='mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-6 sm:px-10 lg:gap-[30px] lg:px-20 2xl:px-[300px]'>
                    <div className="flex justify-end mb-4 lg:mb-8 xl:mb-[60px]">
                        <h1 className='text-text-black text-right font-advercase text-3xl leading-tight sm:text-4xl lg:text-5xl'>Good things start with a<br /> conversation</h1>
                    </div>

                    <div className='h-px w-full bg-[#8ECF00]' />

                    <div className='grid grid-cols-2 items-start gap-8'>
                        <div className='flex flex-col gap-3 sm:gap-5'>
                            <Link href="/" className='flex min-h-11 items-center text-base sm:text-[20px] text-text-black'>Home</Link>
                            <Link href="/#works" className='flex min-h-11 items-center text-base sm:text-[20px] text-text-black'>Work</Link>
                        </div>
                        <div className='ml-auto flex w-full max-w-[200px] flex-col gap-3 font-medium sm:gap-5'>
                            <Link href="/" className='text-base sm:text-[20px] flex min-h-11 items-center justify-between gap-2 text-text-black'>
                                Instagram <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path></svg>
                                </span>
                            </Link>
                            <Link href="/" className='text-base sm:text-[20px] flex min-h-11 items-center justify-between gap-2 text-text-black'>
                                Linkedin <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path></svg>
                                </span>
                            </Link>
                            <Link href="/" className='text-base sm:text-[20px] flex min-h-11 items-center justify-between gap-2 text-text-black'>
                                Facebook <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path></svg>
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>


                <div className='relative mt-24 w-full sm:mt-28 lg:mt-16 xl:mt-[100px]'>
                    <div ref={textMarqeeRef} className="absolute bottom-[26%] left-0 z-10 w-full">
                        <TextMarqee className="h-auto py-3 sm:py-6">
                            {marqueeList.map((item, i) => (
                                <div key={i} className="flex items-center bg-black gap-5 pr-8">
                                    <span className="font-sans text-base sm:text-[20px] font-bold uppercase text-white">
                                        {item}
                                    </span>
                                    <Image
                                        src="/icon/green-flower.7426aff1.avif"
                                        alt="flower icon"
                                        width={20}
                                        height={20}
                                    />
                                </div>
                            ))}
                        </TextMarqee>
                    </div>
                    <h1
                        style={{ clipPath: "polygon(0 0, 100% 0, 100% 60%, 0 60%)" }} className='text-[18vw] text-black/20 font-advercase text-center leading-none'>POORIJAK</h1>
                </div>
            </div>
        </div>
    )
}

export default Footer
