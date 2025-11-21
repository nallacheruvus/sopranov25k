import React from "react";
// import './App.css'

class FormCompA extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            id: '',
            name: '',
            email: '',
            mobile: ''

        }
    }
    render() {
        return <>
            <form onSubmit={(e) => {
                e.preventDefault();
                const obj = { id: this.state.id, name: this.state.name, email: this.state.email, mobile: this.state.mobile };
                alert(JSON.stringify(obj));
                const a = this.state.id;
                const b = this.state.name;
                const c = this.state.email;
                const d = this.state.mobile;
                var str = "http://localhost:3000/data/db/ins/" + a + "/" + b + "/" + c + "/" + d;
                fetch(str).then(a => a.json()).then(b => alert(b));
            }}>
                <table className="form-group">
                    <tr><td>Id</td><td><input className="form-control" required="true" type="text" onChange={(e)=>this.setState({id:e.target.value})} /></td></tr>
                    <tr><td>Name</td><td><input className="form-control" required="true" type="text" onChange={(e)=>this.setState({name:e.target.value})} /></td></tr>
                    <tr><td>Email</td><td><input className="form-control" required="true" type="text"  onChange={(e)=>this.setState({email:e.target.value})}/></td></tr>
                    <tr><td>Mobile</td><td><input className="form-control" required="true" type="text"  onChange={(e)=>this.setState({mobile:e.target.value})}/></td></tr>
                    <tr><td><input type="submit" className="btn btn-primary" value="Save" /></td>
                        <td><input type="reset" value="Cancel" className="btn btn-danger" /></td></tr>
                </table>
            </form>
        </>
    }
}

export default FormCompA;
