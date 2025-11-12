
const Header = () => {
  return (
    <div className="bg-[#000]max-w-7xl, mx-auto, px-6, py-4 border text-[16px]">
      <header>
        <nav>
            <div className="flex justify-between px-5.5">
                <div className="flex gap-2 items-center">
                    <div>Logo</div>
                    <span className="text-2xl text-linear-30 from-purple-500 to-pink-500">Insperion</span>
                </div>
                {/*  */}
                <div className="flex gap-7 items-center">
                    <a href="" className="">Docs</a>
                    <a href="" className="">About</a>
                    <button className="rounded-md border p-2">Connect Wallet</button>
                </div>
                {/*  */}
            </div>
        </nav>
      </header>
    </div>
  )
}

export default Header
