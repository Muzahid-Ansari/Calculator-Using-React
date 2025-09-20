function Buttons(){
    // const btnArray = []
    const btnArray = ['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','%','0','.']
    return(
        <div className="ml-4 mt-4 pb-5 grid grid-cols-3">
            {
                btnArray.map((item, index)=>(
                    <button 
                    key = {index}
                    className="text-2xl h-14 w-14 rounded-full m-2 bg-white shadow-2xl shadow-blue-950"
                    >{item}</button>
                ))
            }
        </div>
    )
}

export default Buttons;