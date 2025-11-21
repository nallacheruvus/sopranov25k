import React from "react";
import BComp from "./BComp";
import CComp from "./CComp";

class AComp extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            aval: 'Iam coming from parent',
            bval:10034
        }
    }

    render() {
        return (<>
            <h1>This is parent area</h1>
            <br/>
            <BComp aval={this.state.aval} bval={this.state.bval} />
            <br />
            <hr />
            <br />
            <CComp  aval={this.state.aval} bval={this.state.bval}/>
        </>)
    }
}

export default AComp;