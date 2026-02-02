import useMyState from "./MyHooks";

function Liner() {

    const {state, forInt, forBtn} = useMyState();

    return (
        <>
        
        <input 
        type="text"
        placeholder="Enter Text"
        value={state.text}
        onChange={forInt}/>

        <button onClick={forBtn}>ADD TEXT</button>

        {state.tasks.map((item, index) => (
            <div key={index}>
                <h3>{item}</h3>
            </div>
        ))}
        
        
        </>
    )
}

export default Liner