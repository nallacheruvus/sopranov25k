function CComp(props) {
    return <>
        <h1 className="alert alert-danger">CComp component</h1>
        <br />
        <p>{props.aval}</p>
        <p>{ props.bval}</p>
    </>
}

export default CComp;