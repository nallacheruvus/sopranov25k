import React from "react";


class EightComp extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            a: 10001,
            b: 'This is a string',
            c: true,
            d: { id: 1001, name: 'Himanshu' },
            e: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
            f:['Physics','Nuclear Physics','Geo Physics','Bio Physics','Nano Physics']
        }
    }
    componentDidMount() {
        //change state values
        //call api
        this.setState({ a: 9000 });
        this.setState({ b: 'This a new string value' });
        this.setState({ c: false });
        this.setState({ d: { id: 1009, name: 'George', email: 'geo@yahoo.com' } });
        this.setState({f:['Physical chemistry','Nuclear chemistry','Geo chemistry','Bio chemistry','Nano chemistry']})
    }
    render() {
        return <>
            <p>{this.state.a}</p>
            <p>{this.state.b}</p>
            <p>{this.state.c ? <b>Iam true</b> : <i>Iam false</i>}</p>
            <p>{JSON.stringify(this.state.d)}</p>
            <p>{this.state.d.id}&nbsp;{this.state.d.name}</p>
            <ul>
                {
                    this.state.e.map(n => <li key={n}>{ n}</li>)
                }
            </ul>
            <select>
                {
                    this.state.f.map(n => <option key={n}>{ n}</option>)
                }
            </select>
        </>
    }
}

export default EightComp;