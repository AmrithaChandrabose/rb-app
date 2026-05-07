import React, { useState } from 'react'

import { Box, Button, Divider, Paper, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { FaFileDownload, FaHistory } from 'react-icons/fa'
import Edit from './Edit'

import { jsPDF } from "jspdf";  //import { jspdf } from "jspdf";
import html2canvas from "html2canvas"
import { addDownloadHistoryAPI } from '../services/allAPI'



function Preview({ resumeData, finish, resumeId, setResumeData }) {
  console.log(resumeId);

  const [downloadStatus, setDownloadStatus] = useState(false)


  const downloadCV = async () => {

    //getElement to take Screenshot
    const input = document.getElementById('result')
    const canvas = await html2canvas(input, { scale: 2 })
    const imgURL = canvas.toDataURL('image/png')

    const pdf = new jsPDF()
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    pdf.addImage(imgURL, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')

    
    //Date & Time
    const localTimeandDate = new Date()
    const timeStamp = `${localTimeandDate.toLocaleDateString()},${localTimeandDate.toLocaleTimeString()}`


    //proceed to API call
    try {

      const result = await addDownloadHistoryAPI({ ...resumeData, imgURL, timeStamp })
      console.log(result);
      setDownloadStatus(true)

    } catch (err) {
      console.log(err);
    }



  }

  return (
    <>

      {/* show only when finish is true */}
      {finish && <div className="d-flex justify-content-end align-items-center">
        {/* Download */}
        <button onClick={downloadCV} className='btn fs-3 text-primary'><FaFileDownload /></button>

        {/* Edit */}
        <div><Edit resumeId={resumeId} setUpdateResume={setResumeData} /></div>

        {/* History */}
        {downloadStatus && <Link to={"/history"} className='btn fs-3 text-primary'><FaHistory /></Link>}

        {/* Back */}
        <Link to={"/resume-generator"} className='btn text-primary'>BACK</Link>


      </div>}


      <Box>
        <Paper elevation={5} id='result'>

          <div className="w-100 p-5">

            <h2 className='text-dark fw-bolder'>Name :{resumeData.fullname}</h2>
            <p className='fs-6 lh-1'>Phone : {resumeData.phone}</p>
            <p className='fs-6 lh-1'>Email : {resumeData.email}</p>
            <p className='fs-6 lh-1'>LinkedIn :<a href={resumeData.linkedin}>{resumeData.linkedin}</a></p>
            <p className='fs-6 lh-1'>GitHub :<a href={resumeData.github}>{resumeData.github}</a></p>
            <p className='fs-6 lh-1'>Location : {resumeData.location}</p>


            <Divider className='bg-dark my-3' />
            <h4>Professional Summary</h4>
            <p>{resumeData.summary}</p>

            <Divider className='bg-dark' />

            <h4 className='mt-3'>Technical Skills</h4>
            {/* duplicate acc to user skill */}

            {resumeData?.skills?.map((item, index) => (
              <span><Button key={index} varient="text" className='text-dark'>{item}</Button>,</span>
            ))}


            <Divider className='bg-dark my-3' />

            <h4>Education</h4>

            <p className='ts-6 lh-1'>Bachelor's Degree in <b>{resumeData.degree}</b></p>
            <p className='ts-6 lh-1'>University /College Name : {resumeData.university}</p>
            <p className='ts-6 lh-1'>Year of Graduation : {resumeData.passOut}</p>
          </div>


        </Paper>
      </Box>

    </>
  )
}

export default Preview