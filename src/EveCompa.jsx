import { useState } from "react"

function EveCompa(props) {
    const [a, SetA] = useState('');
    const [b, SetB] = useState(['Physics', 'Nuclear Physics', 'Geo Physics', 'Bio Physics', 'Nano Physics']);
    return <>
        <h1>Functional</h1>
          <input type="text" onChange={(e)=>SetA(e.target.value)} />
            <br />
            <div className="alert alert-warning">{a}</div>
            <br />
            <button value="Einstein relativity theory" onClick={(e)=>SetA(e.target.value)}>Click</button>
            <br />
            <select onChange={(e)=>SetA(e.target.value)}>
                {
                    b.map(n => <option key={n}>{ n}</option>)
                }
            </select>
            <br />
            <input type="checkbox" value="Vegan" onChange={(e) => alert(e.target.value)} />Vegan
            <input type="checkbox" value="Vegetarian" onChange={(e)=>alert(e.target.value)} />Vegetarian
            <br />
            <input type="radio" value="Male" name="grp" onChange={(e) => alert(e.target.value)} />Male
            <input type="radio" value="Female" name="grp" onChange={(e) => alert(e.target.value)} />Female
            <br />
            <textarea rows="10" cols="10" onChange={(e)=>SetA(e.target.value)}></textarea>
    </>
}

export default EveCompa;