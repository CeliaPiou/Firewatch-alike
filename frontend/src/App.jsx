import {Parallax, ParallaxLayer} from '@react-spring/parallax'
import './App.css'
import TextBlock from './TextBlock'

function App() {

  return (
    <>
    <Parallax pages={3} style={{ top: '0', left: '0'}} className="animation">
      <ParallaxLayer offset={0} speed={-0.1}>
        <div className='animation_layer parallax' id="artback"></div>
      </ParallaxLayer>
      <ParallaxLayer offset={0} speed={0.1}>
        <div className='animation_layer parallax' id="layer1"></div>
      </ParallaxLayer>
      <ParallaxLayer offset={0} speed={0.2}>
        <div className='animation_layer parallax' id="layer2"></div>
      </ParallaxLayer>
      <ParallaxLayer offset={0} speed={0.2}>
        <div className='animation_layer parallax' id="layer3"></div>
      </ParallaxLayer>
      <ParallaxLayer offset={0} speed={0.1}>
        <div className='animation_layer parallax' id="layer4"></div>
      </ParallaxLayer>

      <ParallaxLayer offset={1} speed={0.2} sticky={{ start: 1, end: 1}}>
        <TextBlock/>
      </ParallaxLayer>

      {/* Conteneur global centré */}
      <div className="img-parallax-center">

        {/* Image gauche */}
        <ParallaxLayer offset={2} speed={0.5} className="centered-layer">
          <img className="img-left" src="https://i.ibb.co/XrDMWS62/pngegg.png" />
        </ParallaxLayer>

        {/* Image droite */}
        <ParallaxLayer offset={2} speed={-0.5} className="centered-layer">
          <img className="img-right" src="https://i.ibb.co/XrDMWS62/pngegg.png" />
        </ParallaxLayer>

      </div>




    </Parallax>

    </>
  )
}

export default App
