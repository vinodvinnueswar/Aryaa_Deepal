import React from 'react'
import Intro from '../components/Intro'
import Location from '../components/Location'
import Events from '../components/Event'
import Gallery from  '../components/Gallery'
import RSVP from '../components/Rsvp'

const Home = () => {
  return (
    <div>
      <Intro/>
      <Location/>
      <Events/>
      <Gallery/>
      <RSVP/>
    </div>
  )
}

export default Home