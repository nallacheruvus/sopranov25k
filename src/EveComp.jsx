import React from "react";

class EveComp extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            a: '',
            b: ['Physics', 'Nuclear Physics', 'Geo Physics', 'Bio Physics', 'Nano Physics']
        }
    }
    render() {
        return <>
            <input type="text" onChange={(e)=>this.setState({a:e.target.value})} />
            <br />
            <div className="alert alert-warning">{this.state.a}</div>
            <br />
            <button value="Einstein relativity theory" onClick={(e) => this.setState({ a: e.target.value })}>Click</button>
            <br />
            <select onChange={(e)=>this.setState({a:e.target.value})}>
                {
                    this.state.b.map(n => <option key={n}>{ n}</option>)
                }
            </select>
            <br />
            <input type="checkbox" value="Vegan" onChange={(e) => alert(e.target.value)} />Vegan
            <input type="checkbox" value="Vegetarian" onChange={(e)=>alert(e.target.value)} />Vegetarian
            <br />
            <input type="radio" value="Male" name="grp" onChange={(e) => alert(e.target.value)} />Male
            <input type="radio" value="Female" name="grp" onChange={(e) => alert(e.target.value)} />Female
            <br />
            <textarea rows="10" cols="10" onChange={(e)=>this.setState({a:e.target.value})}></textarea>
        </>
    }
}

export default EveComp;