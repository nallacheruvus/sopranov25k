import React from "react";

const SixthComp=class  extends React.Component{
    render() {
        return (<>
            <h1 style={{ color: 'chartreuse', backgroundColor: 'blueviolet',border:'2px' }}>
                This is external component!
            </h1>
        </>)
    }
}

export default SixthComp;