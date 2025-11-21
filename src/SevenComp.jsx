import './App.css'

function SevenComp(props) {
    const myStyle = {
        color: 'red',
        backgroundColor: 'yellow',
        borderRadius:'10px'
    }
    return <>
        <h1 style={myStyle}>This is yet another function component</h1>
        <h1 className='mystylea'>Hai there from external style sheet</h1>
        <div className='jumbotron'>
           <p className='alert alert-primary'>Hai Iam a jumbotron</p> 
        </div>
        <button className='btn btn-primary'>Click</button>
    </>
}

export default SevenComp;