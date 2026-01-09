import { useState } from "react";

const Counter = () => {

  const [count, setCount] = useState(0)
  
//   history management

  const [undo, setUndoStack] = useState([])
  const [redo, setRedoStack] = useState([])

//   helper to record count before and after change

const commit = (nextVal) => {
    // save cur state, undo history
    // clear redo history
    // update count
    setUndoStack((u)=>[...u, count])
    setRedoStack([])
    setCount(nextVal)

}
//   Normal Handlers
//   const handleAdd = () =>{
//     setCount(prev => prev+1)
//   }
//   const handleSubtract = () =>{
//     if(count<= 0){
//         setCount(0)
//     }
//     else{
//         //  to avoid stale state issues
//         setCount(prev => prev-1)
//     }
//   }
//   const handleReset = () =>{
//     setCount(0)
//   }

const handleAdd = () =>{
    commit(count+1)
}
const handleSubtract = () =>{
    commit(Math.max(0, count-1))
}
const handleReset = () =>{
    commit(0)
}
const handleUndo = () =>{
    if(undo.length === 0) return
    const prev = undo[undo.length-1]
    setUndoStack((u)=> u.slice(0,-1))

    // current goes to redo
    setRedoStack((r)=>[count, ...r])
    setCount(prev)
}

const handleRedo = () =>{
    if(redo.length === 0) return
    const next = redo[0]
    setRedoStack((r)=> r.slice(1))
    
    // current goes to undo
    setUndoStack((u)=>[...u, count])
    setCount(next)
}

  return (
    <div>
      Count is: {count}
      <br />
      <br />
      <div>
        <button onClick={handleAdd}>Add</button>
        <br/>
        <br/>
        <button onClick={handleSubtract}>Subtract</button>
        <br/>
        <br/>
        <button onClick={handleReset}>Reset</button>
        <br/>
        <br/>
        <button onClick={handleUndo} disabled={undo.length === 0}>Undo</button>
        <br/>
        <br/>
        <button onClick={handleRedo} disabled={redo.length ===0}>Redo</button>
      </div>
    </div>
  );
};
export default Counter;
