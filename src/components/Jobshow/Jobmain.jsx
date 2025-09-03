import React from 'react'
import Jobtext from './Jobtext'
import Jobslide from './jobslide'


const Jobmain = () => {
  return (
    <div id='workshow'>
        <div className='mt-20 ' >
            <Jobtext/>
            <Jobslide/>
        </div>
    </div>
  )
}

export default Jobmain