import React, { Component, useState } from "react";
import '../styles/App.css';

class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            renderBall: false,
            posi : 237,
            ballPosition: { left: "0px" },
            ballDesign: {width:"50px",height:"50px",borderRadius:"2rem",backgroundColor:"black"}
        };
        this.renderChoice = this.renderBallOrButton.bind(this)
        this.buttonClickHandler = this.buttonClickHandler.bind(this)
    };

    buttonClickHandler() {
        this.setState({
            renderBall : true
        })
   }
    renderBallOrButton() {
		if (this.state.renderBall) {
		    return <div className="ball" style={{...this.state.ballPosition,left:`${this.state.posi}px`,...this.state.ballDesign,position:"absolute"}}></div>
		} else {
		    return <button className="start" onClick={this.buttonClickHandler} >Start</button>
		}
    }

    // bind ArrowRight keydown event
    componentDidMount() {
      window.addEventListener("keydown",(e)=>{
        if(e.key === "ArrowRight"){
            this.setState({
                posi : this.state.posi + 5
            })
            console.log(this.state.posi);
        }
      })
    }

    render() {
        return (
            <div className="playground">
                {this.renderBallOrButton()}
            </div>
        )
    }
}


export default App;
