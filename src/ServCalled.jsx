import { useEffect, useState } from "react";
import axios from "axios";
import first from './assets/first.jpg'
import sec from './assets/sec.jpg'
import third from './assets/third.jpg'

function ServCalled(props) {
    const [data, SetData] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:3000/data/db")
            .then(a => SetData(a.data)
            )
    }, []);
    return <>
        {/* <pre>{ JSON.stringify(data)}</pre> */}
        <div class="carousel slide" data-ride="carousel">
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src={first} class="d-block w-10" alt="..." />
                </div>
                <div className="carousel-item">
                    <img src={sec} class="d-block w-10" alt="..." />
                </div>
                <div className="carousel-item">
                    <img src={third} class="d-block w-10" alt="..." />
                </div>
            </div>
        </div>
        {
            data.map(n => <><div className="card" style={{ width: '18rem' }}>
                <div className="card-body">
                    <h5 className="card-title">{n.id}</h5>
                    <h6 className="card-subtitle mb-2 text-muted">{n.name}</h6>
                    <p className="card-text">{n.email}&nbsp;|&nbsp;{n.mobile}</p>
                    <a href="#" class="card-link">Contact</a>
                    <a href="#" class="card-link">Mail</a>
                </div>
            </div><br /><hr /><br /></>)
        }
    </>
}

export default ServCalled;