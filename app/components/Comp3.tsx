
const Comp3 = () => {
  return (
    <div className="flex flex-col gap-5 text-center px-5.5 py-[3em] border rounded-2xl mx-5.5 my-[3em]">
      <h3 className="text-[22px]">Your Data, Encrypted</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="border rounded-xl text-left px-4 py-6">
            <div>Collateral Balance</div>
            <div>

                <span>🔒 Hidden</span>
            </div>
        </div>
        {/*  */}
        <div className="border rounded-xl text-left px-4 py-6">
            <div>Credit Score</div>
            <div>

                <span>🔒 Hidden</span>
            </div>
        </div>
        {/*  */}
        <div className="border rounded-xl text-left px-4 py-6">
            <div>Loan Balance</div>
            <div>

                <span>🔒 Hidden</span>
            </div>
        </div>
        {/*  */}
      </div>

      <p>All computations happen on encrypted data. Nobody can see your information.</p>

    </div>
  )
}

export default Comp3
