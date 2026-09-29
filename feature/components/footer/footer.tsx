"use client"

import Image from 'next/image'
import Link from 'next/link'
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
            className='relative h-dvh w-full'
            style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
            ref={containerRef}
        >
            <div className='fixed bottom-0 h-dvh left-0 w-full bg-primary py-[83px] flex flex-col justify-between -z-10'>
                {/* Content ข้างบนที่มี px-[300px] */}
                <div className='px-[300px] flex flex-col gap-[30px]'>
                    <div className="flex justify-between items-center mb-[60px]">
                        <div className="">
                        </div>
                        <h1 className='text-text-black text-right font-advercase text-5xl'>Good things start with a<br /> conversation</h1>
                    </div>

                    <div className='h-px w-full bg-[#8ECF00]' />

                    <div className='flex justify-between items-start'>
                        <div className='flex flex-col gap-5'>
                            <Link href="/" className='text-[20px] text-text-black'>Home</Link>
                            <Link href="/work" className='text-[20px] text-text-black'>Work</Link>
                        </div>
                        <div className='flex font-medium w-[200px] flex-col gap-5'>
                            <Link href="/" className='text-[20px] flex justify-between text-text-black'>
                                Instagram <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path></svg>
                                </span>
                            </Link>
                            <Link href="/" className='text-[20px] flex justify-between text-text-black'>
                                Linkedin <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path></svg>
                                </span>
                            </Link>
                            <Link href="/" className='text-[20px] flex justify-between text-text-black'>
                                Facebook <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path></svg>
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* ส่วนล่าง (POORIJAK & TextMarqee) เต็มความกว้าง 100% ปลด overflow-hidden เพื่อให้เห็นแอนิเมชันเลื่อนขึ้น */}
                <div className='relative w-full mt-[100px]'>
                    <div ref={textMarqeeRef} className="absolute bottom-25 left-0 w-full z-10">
                        <TextMarqee className="h-auto py-6">
                            {marqueeList.map((item, i) => (
                                <div key={i} className="flex items-center bg-black gap-5 pr-8">
                                    <span className="font-sans text-[20px] font-bold uppercase text-white">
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
                        style={{ clipPath: "polygon(0 0, 100% 0, 100% 60%, 0 60%)" }} className='text-[380px] text-black/20 font-advercase text-center leading-none'>POORIJAK</h1>
                </div>
            </div>
        </div>
    )
}

export default Footer