import { useEffect, useState } from "react";

function NineComp(props) {
    //want to imitate state in functional components
    const [deba, SetDeba] = useState(12345);
    const [rajeev, SetRajeev] = useState('satish string');
    const [sweta, SetSweta] = useState(true);
    const [arr, SetArr] = useState(['Physics', 'Nuclear Physics', 'Geo Physics', 'Bio Physics', 'Nano Physics'])
    const [obj, SetObj] = useState({ id: 2222, name: 'satish', email: 'sat@yahoo.com' })
   
    useEffect(() => {
        SetDeba(54321);
        SetRajeev("Rajeev String Value");
        SetSweta(false);
        SetArr(['Physical chemistry', 'Nuclear chemistry', 'Geo chemistry', 'Bio chemistry', 'Nano chemistry']);
        SetObj({ id: 222222, name: 'Mrinal' });
    }, []);
    
    return <>
        <h1 className="alert alert-info">Ninth Component</h1>
        <br />
        <h1 className="alert alert-warning">{deba}</h1>
        <br />
        <h1 className="alert alert-info">{rajeev}</h1>
        <br />
        <h1 className="alert alert-warning">{sweta ? <p>True</p> : <p>False</p>}</h1>
        <br />
        <ol>
            {
                arr.map(n => <li key={n}>{n}</li>)
            }
        </ol>
        <ul>
            {
                arr.map(n => <li key={n}>{n}</li>)
            }
        </ul>
        <h1 className="alert alert-primary">{JSON.stringify(obj)}</h1>
    </>
}

export default NineComp;