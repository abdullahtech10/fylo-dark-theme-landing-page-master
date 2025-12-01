// import logo from '../assets/images/logo.svg'
import "./header.css"
import { Link } from "react-router-dom"
import { useState } from "react"
import { IoMdMenu } from "react-icons/io"
import { RxCross1 } from "react-icons/rx"


function Header() {
    const [open, setOpen] = useState(false)
    return (
        <>
            <div className="hero-section ">

                <nav className="flex justify-between items-center px-[4%] py-4">
                    <div className="logo">
                        <img src="/assets/images/logo.svg" alt="" />
                    </div>
                     <div className={` flex gap-4 text-white max-md:fixed max-md:top-0 max-md:flex-col max-md:w-[70%] max-md:bg-[#222] max-md:min-h-screen max-md:pt-16 max-md:pl-4 max-md:gap-8  max-md:text-[20px] max-md:z-50 max-md:transition-all max-md:duration-1000 max-md:ease-in-out 
                     ${open ? 'max-md:left-0' : 'max-md:-left-full' }
                     `}
                      
                        
                    > 
                        
                        <Link onClick={() => setOpen(false)} >Features</Link>
                        <Link onClick={() => setOpen(false)}>Team</Link>
                        <Link onClick={() => setOpen(false)}>Sign In</Link>
                    </div>

                    <button className="hidden max-md:block" onClick={
                    ()=> setOpen((prev) => !prev)
                    }>
                        {open ? <RxCross1 className="text-white text-3xl"/>:  <IoMdMenu  className="text-white text-3xl"/> }
                        
                    </button>
                </nav>

                


                <div className="hero text-center text-white w-[450px] max-md:w-full max-md:p-4 ">
                    <img src="/assets/images/illustration-intro.png" alt="" />
                    <h1 className="text-2xl "> All your files in one secure location, accessible anywhere.</h1>
                    <p> Fylo stores all your most important files in one secure location. Access them wherever you need, share and collaborate with friends family, and co-workers.</p>
                    <button className="bg-linear-to-r from-[hsl(176,68%,64%)] to-[hsl(198,60%,50%)]"> Get Started</button>
                </div>



            </div>
        </>
    )
}
export default Header