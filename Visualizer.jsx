import React, { useCallback, useState } from 'react'
import ReactFlow, { Background, Controls } from 'react-flow-renderer'

function parseJSONtoFlow(json){
  const nodes = []
  const edges = []
  let id = 1
  function walk(obj, parentId=null, depth=0, x=0){
    const myId = 'n' + (id++)
    const label = (typeof obj === 'object' && obj !== null) ? (Array.isArray(obj) ? 'Array' : 'Object') : String(obj)
    nodes.push({ id: myId, data: { label }, position: { x: depth*220 + x, y: nodes.length*70 }, style: { padding:10, minWidth:120 } })
    if(parentId){
      edges.push({ id: 'e' + parentId + '-' + myId, source: parentId, target: myId })
    }
    if(typeof obj === 'object' && obj !== null){
      if(Array.isArray(obj)){
        for(const item of obj){
          walk(item, myId, depth+1, x)
        }
      } else {
        for(const key in obj){
          const value = obj[key]
          const keyId = 'n' + (id++)
          nodes.push({ id: keyId, data: { label: key }, position: { x: (depth+1)*220 + x, y: nodes.length*70 }, style:{ padding:8 } })
          edges.push({ id: 'e' + myId + '-' + keyId, source: myId, target: keyId })
          walk(value, keyId, depth+2, x)
        }
      }
    }
    return
  }
  walk(json, null, 0, 0)
  return { nodes, edges }
}

export default function Visualizer(){
  const [text, setText] = useState('{\n  "name": "Bonny",\n  "skills": ["React","JavaScript"]\n}')
  const [elements, setElements] = useState({ nodes: [], edges: [] })
  const [error, setError] = useState(null)

  const onVisualize = useCallback(()=>{
    try{
      setError(null)
      const parsed = JSON.parse(text)
      const flow = parseJSONtoFlow(parsed)
      setElements(flow)
    }catch(e){
      setError(e.message)
    }
  }, [text])

  return (
    <div style={{display:'flex', gap:16, width:'100%'}}>
      <div className="panel left">
        <h3>Paste JSON</h3>
        <textarea value={text} onChange={e=>setText(e.target.value)} />
        <div className="controls">
          <button className="btn" onClick={onVisualize}>Visualize</button>
          <button className="btn" onClick={()=>{ setText('{\n  "name": "Bonny",\n  "skills": ["React","JavaScript"]\n}') }}>Reset</button>
        </div>
        {error && <div style={{color:'crimson', marginTop:8}}>Error: {error}</div>}
      </div>
      <div className="panel right">
        <h3>Tree Preview</h3>
        <div style={{height:600, borderRadius:10, overflow:'hidden'}}>
          <ReactFlow nodes={elements.nodes} edges={elements.edges} fitView>
            <Background />
            <Controls />
          </ReactFlow>
        </div>
      </div>
    </div>
  )
}
