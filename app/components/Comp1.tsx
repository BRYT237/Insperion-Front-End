
const Comp1 = () => {
  return (
    <div className="flex flex-col gap-4 items-center text-black dark:text-white bg-gray-600 py-[3em]">
      <div className="border rounded-2xl h-8  py-1 px-1.5">

        <span>Powered by Fully Homomorphic Encryption</span>
      </div>
      <h1>Reimagine Credit. Privately.</h1>
      <p>Encrypted lending powered by Fully Homomorphic Encryption. Your credit, your privacy, secured on-chain.</p>
      <div className="flex gap-2">
        <button className="border bg-pink-400 rounded-md px-7 py-3">Launch App</button>
        <button className="border bg-purple-500 rounded-md px-7 py-3">Learn More</button>
      </div>
    </div>
  )
}

export default Comp1
