import React from "react";

class BComp extends React.Component{
    render() {
        return <>
            <h1>B Comp</h1>
            <br />
            <h2 className="alert alert-info">{this.props.aval}&nbsp;|&nbsp;{ this.props.bval}</h2>
        </>
    }
}

export default BComp;