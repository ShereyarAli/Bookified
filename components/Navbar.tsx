'use client';

import Link from 'next/link'
import Image from 'next/image'
import logo from '@/assets/logo.png'

import { usePathname } from "next/navigation"
import { cn } from '@/lib/utils';
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
import { User } from '@clerk/nextjs/server';

const Navbar = () => {
  const pathName = usePathname()
  const{user} = useUser()
  const navItems = [
    {label:'Library',href:'/'},
    {label:'Add New',href:'/books/new'},
  ]
  return (
    <header className="w-full fixed z-50 bg-[var(--bg-primary)]">
      <div className="wrapper navbar-height py-4 flex justify-between items-center">
      <Link href='/' className='flex gap-0.5 items-center'>
        <Image src={logo} alt = 'Bookfied' width={42} height={26}/>
        <span className = 'logo-text'>
          Bookified
        </span>
      </Link>
      <nav className='w-fit flex gap-7.5 items-center'>
        {navItems.map((Item)=>{
          const {label, href} = Item
          const isActive = pathName === href || (href !== '/' && pathName.startsWith(href))
          return(
            <Link className={cn('nav-link-base',
              isActive ? 'nav-link-active' : 'text-black hover:opacity-70'
            )} href={href} key={label}>
              {label}
            </Link>
          )
})}
      <SignedOut>
      <SignInButton />
      <SignUpButton />
    </SignedOut>
    <SignedIn>
      <div  className='nav-user-link'>
        <UserButton />
        {user?.firstName && <Link className='nav-user-name' href='/subscriptions'>{user.firstName}</Link>}
      </div>
    </SignedIn>
      </nav>
      </div>
    </header>
  )
}

export default Navbar