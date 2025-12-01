import '../index.css'
import './home.css'
import Header from '../components/header/header'
import Footer from '../components/footer/footer'
import { useState } from 'react'

function Home() {
    const [email, setEmail] = useState('')
    const [error, setError] = useState({})

    const handleSubmit = (e) => {
        e.preventDefault()

        let tempError = {}

        if (!email.trim()) {
            tempError.email = 'email is required'
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            tempError.email = 'Enter a valid email'
        }

        setError(tempError)

        if (Object.keys(tempError).length === 0) {
            alert('Sunmitted Successfully')
            setEmail('')
        }
    }


    return (
        <div className='container'>
            <Header />

            <div className="mx-auto grid grid-cols-2 px-50 py-10  gap-10 text-white text-center max-md:px-4 max-sm:grid-cols-1">
                <div className="">
                    <img src="/assets/images/icon-access-anywhere.svg" alt="" className='mx-auto mb-3' />
                    <h2 className='mb-3 font-bold'>Access your files, anywhere</h2>
                    <p className='opacity-85'> The ability to use a smartphone, tablet, or computer to access your account means you files follow you everywhere.</p>
                </div>

                <div className="card ">
                    <img src="/assets/images/icon-security.svg" alt="" className='mx-auto mb-3' />
                    <h2 className='mb-3 font-bold'>Security you can trust</h2>
                    <p className='opacity-85'> 2-factor authentication and user-controlled encryption are just a couple of the security features we allow to help secure your files.</p>
                </div>

                <div className="card">
                    <img src="/assets/images/icon-collaboration.svg" alt="" className='mx-auto mb-3' />
                    <h2 className='mb-3 font-bold'> Real-time collaboration</h2>
                    <p className='opacity-85'> Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.</p>
                </div>
                <div className="card">
                    <img src="/assets/images/icon-any-file.svg" alt="" className='w-24 mx-auto mb-3 ' />
                    <h2 className='mb-3 font-bold'>Store any type of file</h2>
                    <p className='opacity-85'>Whether you're sharing holidays photos or work documents, Fylo has you covered allowing for all file types to be securely stored and shared.</p>
                </div>
            </div>

            <div className='flex justify-between items-center py-[4%] px-[4%] max-md:px-4 max-md:flex-col'>
                <div>
                    <img src="/assets/images/illustration-stay-productive.png" alt="" />
                </div>

                <div className='text-white w-[500px] max-md:w-full '>
                    <h1 className='text-2xl  font-bold mb-3'>Stay productive,<br /> wherever you are</h1>
                    <p className='mb-3  opacity-85'>Never let location be an issue when accessing your files. Fylo has you covered for all of your file storage needs.</p>
                    <p className='mb-3  opacity-85'> Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.
                    </p>
                </div>
            </div>

            <section className='text-white pt-[4%] px-[4%] flex justify-between items-center gap-4 max-md:flex-col'>
                <div className='bg-[hsl(219,30%,18%)] px-4 py-6 rounded-xl'>
                    <p className='opacity-80'> Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.</p>
                    <div className="flex gap-4  items-start mt-3">
                        <img src="/assets/images/profile-1.jpg" alt="" className='w-10 rounded-[50%] ' />
                        <div className="">
                            <h4>Satish Patel</h4>
                            <p className='opacity-80 text-[12px]'>Founder & CEO, Huddle</p>
                        </div>
                    </div>
                </div>

                <div className='bg-[hsl(219,30%,18%)] px-4 py-6 rounded-xl'>
                    <p className='opacity-80'> Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.</p>

                    <div className="flex gap-4  items-start mt-3">
                        <img src="/assets/images/profile-2.jpg" alt="" className='w-10 rounded-[50%] ' />
                        <div className="">
                            <h4>Bruce McKenzie</h4>
                            <p className='opacity-80 text-[12px]'>Founder & CEO, Huddle</p>
                        </div>
                    </div>
                </div>

                <div className='bg-[hsl(219,30%,18%)] px-4 py-6 rounded-xl'>
                    <p className='opacity-80'> Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.</p>

                    <div className="flex gap-4  items-start mt-3">
                        <img src="/assets/images/profile-3.jpg" alt="" className='w-10 rounded-[50%] ' />
                        <div className="">
                            <h4> Iva Boyd</h4>
                            <p className='opacity-80 text-[12px]'>Founder & CEO, Huddle</p>
                        </div>
                    </div>
                </div>
            </section>


            <div className='max-md:px-4'>

                <section className=' bg-[hsl(217,28%,15%)] w-[650px] mx-auto p-5 px-6 rounded-lg text-white text-center shadow-lg relative top-20 max-md:w-full'>
                    <h2 className='text-2xl font-bold mb-3'> Get early access today</h2>
                    <p className='text-[14px] mb-4'> It only takes a minute to sign up and our free starter tier is extremely generous. If you have any questions, our support team would be happy to help you.</p>
                    <div >
                        <form onSubmit={handleSubmit}
                        className=' flex justify-between items-start gap-4 max-md:flex-col'>
                            <div className='w-[80%] block max-md:w-full'>
                                <input type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder='email@example.com' 
                                    className='w-full bg-white text-[hsl(218,28%,13%)] p-2 rounded-full pl-4 max-md:w-full' />

                                {error.email && <p className='text-red-500 text-[1rem] text-left mt-2'>{error.email}</p> }

                            </div>

                            <button type='submit' 
                            className='w-[30%] bg-linear-to-r from-[hsl(176,68%,64%)] to-[hsl(198,60%,50%)] p-2 text-[14px] rounded-full max-md:w-full'>Get Started For Free</button>
                        </form>
                    </div>
                </section>
            </div>

            <Footer />
        </div>
    )

}

export default Home