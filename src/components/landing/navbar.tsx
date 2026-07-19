'use client'
import Link from 'next/link'
import { Logo } from '@/components/Logo'
import { Menu, X } from 'lucide-react'
import React from 'react'
import { ThemeToggler } from '@/components/ui/theme-toggler'
import { cn } from '@/lib/utils'

export const Navbar = () => {
    const [menuState, setMenuState] = React.useState(false)
    const [isScrolled, setIsScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className="fixed z-20 w-full px-3 md:px-4">
                <div className={cn(
                    'mx-auto mt-3 max-w-6xl px-4 transition-all duration-300 ease-out lg:px-6',
                    'rounded-2xl border border-white/10 bg-background/60 backdrop-blur-xl',
                    'shadow-lg shadow-blue-950/10',
                    isScrolled && 'mt-2 max-w-4xl bg-background/75 shadow-xl shadow-blue-950/15 border-white/15'
                )}>
                    <div className="relative flex flex-wrap items-center justify-between gap-6 py-4 lg:gap-0 lg:py-4">
                        <div className="flex w-full justify-between lg:w-auto">
                            <Link
                                href="/"
                                aria-label="home"
                                className="group flex items-center space-x-2.5 transition-opacity duration-300 hover:opacity-90">
                                <Logo />
                            </Link>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer rounded-lg p-2.5 transition-colors duration-200 hover:bg-white/5 lg:hidden">
                                <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-300 ease-out" />
                                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-300 ease-out" />
                            </button>
                        </div>

                        <div className="bg-background/80 in-data-[state=active]:block lg:in-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-2xl border border-white/10 p-6 shadow-2xl shadow-blue-950/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-4 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent z-10">
                            <div className="flex w-full items-center gap-3 md:w-fit">
                                <ThemeToggler />
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
