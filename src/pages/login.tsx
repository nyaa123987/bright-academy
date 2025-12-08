import Link from "next/link";

export default function Login() {
    return (
        <>
            <main className="h-screen bg-[#E8F0F3] text-[#000324] flex justify-center items-center">
                <div className="border border-[#000324] rounded-xl flex flex-col divide-y divide-[#000324] text-3xl">
                    <Link className="py-10 px-30" href="/teachers/dashboard">Admin</Link>
                    <Link className="py-10 px-30" href="/parents/dashboard">Parent</Link>
                    <Link className="py-10 px-30" href="/students/dashboard">Student</Link>
                </div>
            </main>
        </>
    )
}
