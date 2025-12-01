import Button from "./buttons";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return(
        <>
            <main className="bg-[#E8F0F3] text-[#000324] h-[85vh] flex justify-center items-center gap-20 px-20">
                <div>
                    <h1 className="text-5xl pb-2 max-w-xl]">Nurturing Bright Minds for a Brighter Tomorrow</h1>
                    <p className="text-2xl pb-5 width-[40%]">Education designed to inspire curiosity, creativity and confidence.</p>
                    <Button>
                        <Link href="/admissions">Enroll Now</Link>
                    </Button>
                </div>
                <div>
                    <Image src="/images/hero.png" alt="Students" width={550} height={250} />
                </div>

                <div className="custom-shape-divider-bottom-1764234624">
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M1200 0L0 0 598.97 114.72 1200 0z" className="shape-fill"></path>
                    </svg>
                </div>

                {/*<div className="custom-shape-divider-bottom-1764235046">
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M649.97 0L550.03 0 599.91 54.12 649.97 0z" className="shape-fill"></path>
                    </svg>
                </div>*/}
            </main>
        </>
    );
}