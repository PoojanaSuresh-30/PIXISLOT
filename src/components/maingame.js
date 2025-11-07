import React, { Component } from "react";
import * as PIXI from "pixi.js";
import { gsap } from "gsap";
import { connect } from "react-redux";
import { Spinning, stop, respin } from "../app/actions/spinningActions";
import {
  Spinbet,
  Increasebet,
  Decreasebet,
} from "../app/actions/betAmountActions";
// import App from "../App";

class MainGame extends Component {
  constructor(props) {
    super();
    this.MainGameRef = React.createRef();
    // this.symbols = [];
    // this.CardHeight = null;
    // this.reels = [];
  }

  componentDidMount() {
    this.app = new PIXI.Application({ resizeTo: window, backgroundAlpha: 0 });
    window.__PIXI_APP__ = this.app;
    window.__PIXI_DEVTOOLS__ = {
      app: this.app,
    };
    this.MainGameRef.current.appendChild(this.app.view);

    const container = new PIXI.Container();
    container.x = 200;
    this.app.stage.addChild(container);

    const containerBottom = new PIXI.Container();
    containerBottom.x = -300;
    // containerBottom.y = 1500;
    container.addChild(containerBottom);

    const reelStripContainer1 = new PIXI.Container();
    reelStripContainer1.x = 250;
    reelStripContainer1.y = 20;

    const reelStripContainer2 = new PIXI.Container();
    reelStripContainer2.x = reelStripContainer1.x * 2;
    reelStripContainer2.y = 20;

    const reelStripContainer3 = new PIXI.Container();
    reelStripContainer3.x = reelStripContainer1.x * 3;
    reelStripContainer3.y = 20;

    //card 1
    const card1 = new PIXI.Graphics();
    card1.beginFill("#5E1922");
    card1.drawRoundedRect(0, 0, 200, 200);
    card1.endFill();
    const cardTexture1 = this.app.renderer.generateTexture(card1);
    //card 2
    const card2 = new PIXI.Graphics();
    card2.beginFill("#2A166E");
    card2.drawRoundedRect(0, 0, 200, 200);
    card2.endFill();
    const cardTexture2 = this.app.renderer.generateTexture(card2);
    // card 3
    const card3 = new PIXI.Graphics();
    card3.beginFill("#9E9221");
    card3.drawRoundedRect(0, 0, 200, 200);
    card3.endFill();
    const cardTexture3 = this.app.renderer.generateTexture(card3);
    //card 4
    const card4 = new PIXI.Graphics();
    card4.beginFill("#210405");
    card4.drawRoundedRect(0, 0, 200, 200);
    card4.endFill();
    const cardTexture4 = this.app.renderer.generateTexture(card4);

    const card5 = new PIXI.Graphics();
    card5.beginFill("#26524D");
    card5.drawRoundedRect(0, 0, 200, 200);
    card5.endFill();
    const cardTexture5 = this.app.renderer.generateTexture(card5);

    const card6 = new PIXI.Graphics();
    card6.beginFill("#4D5E44");
    card6.drawRoundedRect(0, 0, 200, 200);
    card6.endFill();
    const cardTexture6 = this.app.renderer.generateTexture(card6);

    const symbol = 4;
    const colors = [
      cardTexture1,
      cardTexture2,
      cardTexture3,
      cardTexture4,
      cardTexture5,
      cardTexture6,
    ];
   
    const obj = {
      reel1: [],
      reel2: [],
      reel3: [],
    };

    const CardHeight = 180;
    const gap = 30;

    for (let i = 0; i < symbol; i++) {
      const sprite1 = new PIXI.Sprite(
        colors[Math.floor(Math.random() * symbol)]
      );
      //   sprite.anchor.set(0.5);
      sprite1.y = i * (CardHeight + gap);
      reelStripContainer1.addChild(sprite1);

      const sprite2 = new PIXI.Sprite(
        colors[Math.floor(Math.random() * symbol)]
      );
      //   sprite.anchor.set(0.5);
      sprite2.y = i * (CardHeight + gap);
      reelStripContainer2.addChild(sprite2);

      const sprite3 = new PIXI.Sprite(
        colors[Math.floor(Math.random() * symbol)]
      );
      //   sprite.anchor.set(0.5);
      sprite3.y = i * (CardHeight + gap);
      reelStripContainer3.addChild(sprite3);

      obj.reel1.push(sprite1);
      obj.reel2.push(sprite2);
      obj.reel3.push(sprite3);
      // console.log(reel1);
    }
    container.addChild(reelStripContainer1);
    container.addChild(reelStripContainer2);
    container.addChild(reelStripContainer3);
    this.tween = null;
    const txt = new PIXI.Text("SPIN", {
      fontSize: 40,
      fontStyle: "italic",
      fontFamily: "Times New Roman",
      fill: "#3D194A",
      dropShadow: true,
      dropShadowColor: "#360D28",
      dropShadowBlur: 4,
      dropShadowDistance: 6,
    });

    txt.x = this.app.screen.width / 3.4;
    txt.y = (this.app.screen.height * 2.6 - container.height) / 2;
    containerBottom.addChild(txt);

    txt.interactive = true;
    txt.buttonMode = this.on;
    txt.addEventListener("click", () => {
      spin(5);
      if (this.props.count >= 1) {
        this.props.respin();
        this.props.Spinbet();
        gsap.delayedCall(1.5, () => stop(obj.reel1, this.ticker1));
        gsap.delayedCall(2.2, () => stop(obj.reel2, this.ticker2));
        gsap.delayedCall(2.9, () => stop(obj.reel3, this.ticker3));
        this.props.stop();
      } else {
        this.props.Spinning();
        this.props.Spinbet();
        gsap.delayedCall(1.5, () => stop(obj.reel1, this.ticker1));
        gsap.delayedCall(2.2, () => stop(obj.reel2, this.ticker2));
        gsap.delayedCall(2.9, () => stop(obj.reel3, this.ticker3));
        this.props.stop();
      }
    });
    const plus = new PIXI.Text("+", {
      fontSize: 40,
      fontStyle: "italic",
      fontFamily: "Times New Roman",
      fill: "#3D194A",
      dropShadow: true,
      dropShadowColor: "#360D28",
      dropShadowBlur: 4,
      dropShadowDistance: 6,
    });
    plus.x = this.app.screen.width / 2.5;
    plus.y = (this.app.screen.height * 2.77 - container.height) / 2;
    containerBottom.addChild(plus);
    plus.interactive = true;
    plus.buttonMode = this.on;
    plus.addEventListener("click", () => {
      this.props.Increasebet();
    });

    const betamount = new PIXI.Text(this.props.betamount, {
      fontSize: 40,
      fontStyle: "italic",
      fontFamily: "Times New Roman",
      fill: "#3D194A",
      dropShadow: true,
      dropShadowColor: "#360D28",
      dropShadowBlur: 4,
      dropShadowDistance: 6,
    });
    betamount.x = this.app.screen.width / 2.3;
    betamount.y = (this.app.screen.height * 2.77 - container.height) / 2;
    containerBottom.addChild(betamount);
    this.betText = betamount;

    const decrease = new PIXI.Text("-", {
      fontSize: 40,
      fontStyle: "italic",
      fontFamily: "Times New Roman",
      fill: "#3D194A",
      dropShadow: true,
      dropShadowColor: "#360D28",
      dropShadowBlur: 4,
      dropShadowDistance: 6,
    });
    decrease.x = this.app.screen.width / 2;
    decrease.y = (this.app.screen.height * 2.77 - container.height) / 2;
    containerBottom.addChild(decrease);
    decrease.interactive = true;
    decrease.buttonMode = this.on;
    decrease.addEventListener("click", () => {
      if (this.props.betamount > 0.1) {
        this.props.Decreasebet();
      }
    });

    const balance = new PIXI.Text(this.props.balance, {
      fontSize: 40,
      fontStyle: "italic",
      fontFamily: "Times New Roman",
      fill: "#3D194A",
      dropShadow: true,
      dropShadowColor: "#360D28",
      dropShadowBlur: 4,
      dropShadowDistance: 6,
    });

    balance.x = this.app.screen.width / 1.7;
    balance.y = (this.app.screen.height * 2.77 - container.height) / 2;
    containerBottom.addChild(balance);
    this.balanceText = balance;

    const top = new PIXI.Graphics();
    const margin = (this.app.screen.height - CardHeight * 3.5) / 2;
    top.beginFill(0, 1);
    top.drawRect(-200, 0, this.app.screen.width, margin);
    const style = new PIXI.TextStyle({
      fontFamily: "Times New Roman",
      fontSize: 36,
      fontStyle: "italic",
      fontWeight: "bold",
      fill: "#3f1e55ff", // gradient
      stroke: "#f4eaf5ff",
      strokeThickness: 3,
      dropShadow: true,
      dropShadowColor: "#000000ff",
      dropShadowBlur: 2,
      dropShadowAngle: Math.PI / 6,
      dropShadowDistance: 6,
      wordWrap: true,
      wordWrapWidth: 440,
    });

    const headerText = new PIXI.Text(" Slot Games!", style);
    headerText.x = top.width / 4;
    headerText.y = top.height / 2;
    top.addChild(headerText);
    container.addChild(top);

    const spin = (speed = 10) => {
       gsap.ticker.remove(this.ticker1);
  gsap.ticker.remove(this.ticker2);
  gsap.ticker.remove(this.ticker3);
      this.tween = (reel) => {
        for (let i = 0; i < reel.length; i++) {
          const s = reel[i];
          s.y += speed;
          const totalReelHeight = (CardHeight + gap) * reel.length;
          if (s.y >= totalReelHeight - 80) s.y -= totalReelHeight;
        }
      };
      this.ticker1 = () => this.tween(obj.reel1);
      this.ticker2 = () => this.tween(obj.reel2);
      this.ticker3 = () => this.tween(obj.reel3);

      gsap.ticker.add(this.ticker1);
      gsap.ticker.add(this.ticker2);
      gsap.ticker.add(this.ticker3);
    };

    const stop = (reel, ticker) => {
      let currentSpeed = 10;
      const proxy = { speed: currentSpeed };

      gsap.to(proxy, {
        duration: 2.5,
        speed: 0,
        ease: "back.out(1.7)",
        onUpdate: () => {
          const totalReelHeight = (CardHeight + gap) * reel.length;
          for (let i = 0; i < reel.length; i++) {
            const s = reel[i];
            s.y += proxy.speed;
            if (s.y >= totalReelHeight - 80) s.y -= totalReelHeight;
          }
        },
        onComplete: () => {
          gsap.ticker.remove(ticker);
          const totalReelHeight = (CardHeight + gap) * reel.length;
          const snapDistance = CardHeight + gap;
          for (let i = 0; i < reel.length; i++) {
            const s = reel[i];
            const snapped = Math.round(s.y / snapDistance) * snapDistance;
            s.y = snapped % totalReelHeight;
          }
        },
      });
    };
  }

  componentWillUnmount() {
    if (this.tweenfn) {
      gsap.ticker.remove(this.tweenfn);
      this.tween = null;
    }

    gsap.globalTimeline.clear();
    gsap.ticker.remove(this.ticker1);
    gsap.ticker.remove(this.ticker2);
    gsap.ticker.remove(this.ticker3);
    if (this.app) {
      this.app.destroy(true, true);
    }
  }
  componentDidUpdate() {
    if (this.betText) {
      this.betText.text = this.props.betamount;
    }
    if (this.balanceText) {
      this.balanceText.text = this.props.balance;
    }
  }

  render() {
    return <div ref={this.MainGameRef}></div>;
  }
}

// Redux connection
const mapStateToProps = (state) => ({
  status: state.spin.status,
  count: state.spin.count,
  betamount: state.betamount.betamount.toFixed(2),
  balance: state.betamount.balance.toFixed(2),
  win: state.betamount.win,
});

const mapDispatchToProps = {
  Spinning,
  stop,
  respin,
  Spinbet,
  Increasebet,
  Decreasebet,
};

export default connect(mapStateToProps, mapDispatchToProps)(MainGame);


