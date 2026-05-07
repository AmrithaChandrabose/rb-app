import React, { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaEdit } from 'react-icons/fa';
import { TextField } from '@mui/material';
import { editResumeAPI, getResumeAPI } from '../services/allAPI';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import jobType from '../assets/jobRole.json'
import jobSkills from '../assets/jobSkills.json'
import summaries from '../assets/summaries.json'




function Edit({ resumeId, setUpdateResume }) {

  console.log(resumeId)



  const skillRef = useRef()
  const [resumeData, setResumeData] = useState({})

  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxHeight: '80vh',
    overflowY: 'auto',
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  useEffect(() => {
    resumeId && getEditResumeDetails()
  }, [resumeId])


  const removeSkill = (skill) => {
    //remove skill from resumeData.skills
    setResumeData({ ...resumeData, skills: resumeData?.skills.filter(item => item != skill) })

  }

  const addSkill = (skill) => {
    if (skill) {
      if (resumeData?.skills?.map(item => item.toLowerCase())?.includes(skill.toLowerCase())) {
        alert("Skills already exist")
      } else {
        setResumeData({ ...resumeData, skills: [...resumeData?.skills, skill] })
      }
      skillRef.current.value = ""
    }
    else {
      alert("invalid skill")
    }
  }

  const getEditResumeDetails = async () => {
    try {
      const result = await getResumeAPI(resumeId)
      console.log(result)
      setResumeData(result.data)

    } catch (err) {
      console.log(err)
    }
  }


  const handleUpdateResume = async () => {
    // same name as resume data in form.jsx
    const { fullname, location, job, email, phone, github, linkedin, degree, university, passOut, skills, summary } = resumeData

    if (fullname && location && job && email && phone && github && linkedin && degree && university && passOut && skills.length > 0 && summary) {

      const result = await editResumeAPI(resumeData?.id, resumeData)
      console.log(result)

      if (result.status == 200) {
        alert("Resume updated")
        setUpdateResume(result?.data);
        handleClose();
      }
      else {
        console.log(result);
      }
    } else {
      alert("Please fill form completely")
    }
  }



  return (
    <div><Button className='btn text-primary fs-2 ' onClick={handleOpen}><FaEdit /></Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>

            <div>
              <h3>Personal Details</h3>
              <div className="d-flex row p-3">
                <TextField onChange={e => setResumeData({ ...resumeData, fullname: e.target.value })} value={resumeData?.fullname} id="standard-basic" label="Full Name" variant="standard" />
                <TextField onChange={e => setResumeData({ ...resumeData, location: e.target.value })} value={resumeData?.location} id="standard-basic" label="Location" variant="standard" />

                <FormControl variant="standard">
                  <InputLabel id="demo-simple-select-label">Choose Job Title</InputLabel>
                  <Select value={resumeData?.job} onChange={e => setResumeData({ ...resumeData, job: e.target.value })}
                    // value={resumeData.job}
                    labelId="demo-simple-select-label"
                    id="demo-simple-select-standard"
                    label="Job" defaultValue={''}>

                    {
                      jobType.jobRoles.map(role => (
                        <MenuItem key={role} value={role}>{role}</MenuItem>
                      ))

                    }

                  </Select>
                </FormControl>

              </div>
            </div>


            <div>
              <h3>Contact Details</h3>
              <div className="d-flex row p-3">
                <TextField onChange={e => setResumeData({ ...resumeData, email: e.target.value })} value={resumeData?.email} id="standard-basic" label="Email" variant="standard" />
                <TextField onChange={e => setResumeData({ ...resumeData, phone: e.target.value })} value={resumeData?.phone} id="standard-basic" label="Phone Number" variant="standard" />
                <TextField onChange={e => setResumeData({ ...resumeData, github: e.target.value })} value={resumeData?.github} id="standard-basic" label="Github Profile link" variant="standard" />
                <TextField onChange={e => setResumeData({ ...resumeData, linkedin: e.target.value })} value={resumeData?.linkedin} id="standard-basic" label="LinkedIn Profile link" variant="standard" />
              </div>
            </div>
            <div>
              <h3>Education Details</h3>
              <div className="d-flex row p-3">
                <TextField onChange={e => setResumeData({ ...resumeData, degree: e.target.value })} value={resumeData?.degree} id="standard-basic" label="Degree" variant="standard" />
                <TextField onChange={e => setResumeData({ ...resumeData, university: e.target.value })} value={resumeData?.university} id="standard-basic" label="University" variant="standard" />
                <TextField onChange={e => setResumeData({ ...resumeData, passOut: e.target.value })} value={resumeData?.passOut} id="standard-basic" label="Year of Passout" variant="standard" />
              </div>
            </div>


        
             <h3>Skills</h3>
            <div className='d-flex justify-content-between align-items-center m-3' >
              <input ref={skillRef} type="text" className="form-control" placeholder="add skills" />
              <Button onClick={() => addSkill(skillRef.current.value)} className="me-3" variant="text" sx={{ maxWidth: "40px" }} >Add</Button>
            </div>

            {/* added skills */}
            <h5>Added Skills : </h5>
            <div className="d-flex justify-content-between  flex-wrap ">
              {resumeData?.skills?.length > 0 && resumeData?.skills.map(skill => (
                <span key={skill} className="btn  d-flex align-items-center justify-content-center">{skill}
                  <button onClick={() => removeSkill(skill)} className="btn text-dark">X</button>
                </span>))}
            </div>
          



            <div>
              <h3>Professional Summary</h3>
              <div className="d-flex row p-3 flex-wrap">
                <TextField onChange={e => setResumeData({ ...resumeData, summary: e.target.value })} value={resumeData?.summary} id="standard-multiline-static" label="Write a short summary of yourself" multiline rows={4}  variant="standard" />
              </div>
            </div>
          </Typography>
          <Button onClick={handleUpdateResume} className='me-3' variant='text' sx={{ maxWidth: "40px" }}>Update</Button>
        </Box>
      </Modal></div>
  )
}

//  <div>
//               <h3>Skills</h3>
//               <Box sx={{ width: '100%' }}>
//                 <Stack spacing={2}>
//                   <input ref={skillRef} type="text" className="form-control" placeholder="add skills" />
//                   <Button   onClick={()=>addSkill(skillRef.current.value)} className="me-3" variant="text" sx={{ maxWidth: "40px" }} >Add Skill</Button>
//                 </Stack>

//                 <div>
//                   {/* added skills */}
//                   <h5>Added Skills : </h5>
//                   <div className="d-flex flex-wrap justify-content-between flex-wrap"></div>
//                   {resumeData?.skills?.length > 0 && resumeData?.skills.map(skill => (
//                     <span  key={skill} className="btn btn-primary d-flex align-items-center justify-content-center">{skill}
//                       <button  onClick={()=>removeSkill(skill)} className="btn text-light">X</button>
//                     </span>))}
//                 </div>
//               </Box>
//             </div>

export default Edit