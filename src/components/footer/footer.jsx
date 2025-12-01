import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
    return (
        <>
            <footer className="bg-[hsl(216,53%,9%)] pt-25 pb-15 px-[4%] text-white">
                <img src="/assets/images/logo.svg" alt="" className="mb-8"/>

                <section className="flex justify-between items-start max-md:flex-col gap-4">
                    <div className="w-[350px] flex items-start gap-3 max-md:w-full">
                        <img src="/assets/images/icon-location.svg" alt="" />
                        <p className="opacity-85">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                    </div>

                    <div>
                        <div className="flex items-center gap-3 mb-1.5">
                            <img src="/assets/images/icon-phone.svg" alt="" />
                            <p className="opac-85">+1-543-123-4567</p>
                        </div>
                        <div  className="flex items-center gap-3 ">
                            <img src="/assets/images/icon-email.svg" alt="" />
                            <p className="opacity-85">example@fylo.com</p>
                        </div>
                    </div>

                    <div>
                        <p className="mb-1.5 opacity-85">About us</p>
                        <p className="mb-1.5 opacity-85">Jobs</p>
                        <p className="mb-1.5 opacity-85">Press</p>
                        <p className="opacity-85">Blog</p>
                    </div>

                    <div className="opacity-85">
                        <p className="mb-1.5">Contact us</p>
                        <p className="mb-1.5">Terms</p>
                        <p>Policy</p>
                    </div>

                    <div className="gap-3 flex max-md:mx-auto">
                        <button className="border p-1 rounded-[50%] cursor-pointer"> <FaFacebookF/> </button>
                        <button className="border p-1 rounded-[50%] cursor-pointer"> <FaTwitter/> </button>
                        <button className="border p-1 rounded-[50%] cursor-pointer"> <FaInstagram/> </button>
                    </div>
                </section>
            </footer>
        </>
    )
}
export default Footer