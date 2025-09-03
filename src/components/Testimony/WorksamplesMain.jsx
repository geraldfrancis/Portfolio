import React from 'react'
import WorksamplesText from './WorksamplesText'
import { CardDefault } from './WorksampleCard'
// import { ProfileCard } from './WorksampleCard'


const WorksamplesMain = () => {
  return (
    <div>
      <WorksamplesText/>
      {/* <ProfileCard/> */}
      <CardDefault/>
    </div>
  )
}

export default WorksamplesMain