
const Comp2 = () => {
  return (
    <div className="grid grid-cols-3 gap-5 text-left px-5.5 py-[3em]">
        <div className="border p-4 rounded-2xl h-[180px] flex flex-col gap-4">
            <div className="border w-10 h-10 rounded-lg text-center py-2">i</div>
            <h3>Fully Encrypted</h3>
            <p>All data encrypted on-chain via Zama FHEVM. Your information stays private, always.</p>
        </div>
        {/*  */}
        <div className="border p-4 rounded-2xl h-[180px] flex flex-col gap-4">
            <div className="border w-10 h-10 rounded-lg text-center py-2">i</div>
            <h3>Trustless Verification</h3>
            <p>Smart contracts verify creditworthiness without exposing sensitive data.</p>
        </div>
        {/*  */}
        <div className="border p-4 rounded-2xl h-[180px] flex flex-col gap-4">
            <div className="border w-10 h-10 rounded-lg text-center py-2">i</div>
            <h3>Zero Knowledge</h3>
            <p>Prove your eligibility without revealing your credit score or financial details.</p>
        </div>
        {/*  */}
    </div>
  )
}
export default Comp2

