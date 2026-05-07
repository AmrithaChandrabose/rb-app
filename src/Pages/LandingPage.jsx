import React from 'react'
import './LandingPage.css'
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'



function LandingPage() {
  return (
    <div>
      <section id='bg1'>
        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 box py-5 border rounded mt-5 text-center">
            <h3>Designed to get hired</h3>
            <h4>Your skills,your story, your next job- all in one</h4>
            <Link to={'/resume-generator'}>
              <Button sx={{ backgroundColor: 'rgb(53,4,99)' }} variant="contained">Make your Resume</Button>
            </Link>
          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>

      <section className='p-5'>
        <h3 className='text-center'>Tools</h3>
        <div className="row">
          <div className="col-12 col-md-6 p-5">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div>
          <div className="col-12 col-md-6">
            <img src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png" width={'70%'} alt="" />
          </div>
        </div>
      </section>

      <section id='bg2'></section>
      <div className="row p-5">
        <h3 className='text-center my-3'>Testimony</h3>
        <div className="col-12 col-md-6">
          <h4>Trusted by professionals worldwide.</h4>
          <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
          <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
          <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
        </div>

        <div className="col-12 col-md-6">
          <div className="row">
            <div className="col-3" ><img src="https://www.shutterstock.com/image-photo/young-businesswoman-standing-smiling-modern-600nw-2713047707.jpg" alt="" width={'80%'} /></div>
            <div className="col-3" ><img src="https://www.shutterstock.com/image-photo/young-businesswoman-standing-smiling-modern-600nw-2713047707.jpg" alt="" width={'80%'} /></div>
            <div className="col-3"><img src="https://www.shutterstock.com/image-photo/young-businesswoman-standing-smiling-modern-600nw-2713047707.jpg" alt="" width={'80%'} /></div>
            <div className="col-3"><img src="https://www.shutterstock.com/image-photo/young-businesswoman-standing-smiling-modern-600nw-2713047707.jpg" alt="" width={'80%'} /></div>
          </div>
          
          <div className="row my-3">
             <div className="col-3" ><img src="https://media.istockphoto.com/id/1159212661/photo/portrait-of-successful-young-asian-businesswoman%C3%A2%C2%A0at-office-colleagues-in-background.jpg?s=612x612&w=0&k=20&c=iXO5_SFF7aEj2x7zLqdhW1ZxzEoPpkSYVo-xs6uAh-k=" alt="" width={'80%'} /></div>
            <div className="col-3"><img src="https://media.istockphoto.com/id/1159212661/photo/portrait-of-successful-young-asian-businesswoman%C3%A2%C2%A0at-office-colleagues-in-background.jpg?s=612x612&w=0&k=20&c=iXO5_SFF7aEj2x7zLqdhW1ZxzEoPpkSYVo-xs6uAh-k=" alt="" width={'80%'}/></div>
            <div className="col-3"><img src="https://media.istockphoto.com/id/1159212661/photo/portrait-of-successful-young-asian-businesswoman%C3%A2%C2%A0at-office-colleagues-in-background.jpg?s=612x612&w=0&k=20&c=iXO5_SFF7aEj2x7zLqdhW1ZxzEoPpkSYVo-xs6uAh-k=" alt=""  width={'80%'}  /></div>
            <div className="col-3"><img src="https://media.istockphoto.com/id/1159212661/photo/portrait-of-successful-young-asian-businesswoman%C3%A2%C2%A0at-office-colleagues-in-background.jpg?s=612x612&w=0&k=20&c=iXO5_SFF7aEj2x7zLqdhW1ZxzEoPpkSYVo-xs6uAh-k=" alt=""  width={'80%'}  /></div>
          </div>
          <div className="row">
             <div className="col-3"><img src="https://t3.ftcdn.net/jpg/19/54/17/34/360_F_1954173429_L0cbjgTOxVATvEMUlp9H2B1xErNedvwa.jpg" alt="" width={'80%'} /></div>
            <div className="col-3"><img src="https://t3.ftcdn.net/jpg/19/54/17/34/360_F_1954173429_L0cbjgTOxVATvEMUlp9H2B1xErNedvwa.jpg" alt="" width={'80%'} /></div>
            <div className="col-3"><img src="https://t3.ftcdn.net/jpg/19/54/17/34/360_F_1954173429_L0cbjgTOxVATvEMUlp9H2B1xErNedvwa.jpg" alt="" width={'80%'} /></div>
            <div className="col-3"><img src="https://t3.ftcdn.net/jpg/19/54/17/34/360_F_1954173429_L0cbjgTOxVATvEMUlp9H2B1xErNedvwa.jpg" alt="" width={'80%'} /></div>
          </div>
        </div>
      </div>
      <section>

      </section>
    </div>
  )
}

export default LandingPage