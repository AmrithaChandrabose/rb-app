Steps

import React from 'react'

import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Stack, TextField } from '@mui/material';

import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

import jobType from '../assets/jobRole.json'
import jobSkills from '../assets/jobSkills.json'
import summaries from '../assets/summaries.json'

import { addResumeAPI } from '../services/allAPI'

// impoet sweetalert
import Swal from 'sweetalert2'




//pass args from from.jsx
function Steps({ resumeData, setResumeData, setFinish, setResumeId }) {

  console.log(resumeData);


  const steps = ['Basic Information', 'Contact Details', 'Educational Details', 'Review & Submit'];

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  // const isStepSkipped = (step) => {
  //   return skipped.has(step);
  // };

  const handleNext = () => {
    // let newSkipped = skipped;
    // if (isStepSkipped(activeStep)) {
    //   newSkipped = new Set(newSkipped.values());
    //   newSkipped.delete(activeStep);
    // }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    // setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  // const handleSkip = () => {
  //   if (!isStepOptional(activeStep)) {
  //     // You probably want to guard against something like this,
  //     // it should never occur unless someone's actively trying to break something.
  //     throw new Error("You can't skip a step that isn't optional.");
  //   }

  //   setActiveStep((prevActiveStep) => prevActiveStep + 1);
  //   setSkipped((prevSkipped) => {
  //     const newSkipped = new Set(prevSkipped.values());
  //     newSkipped.add(activeStep);
  //     return newSkipped;
  //   });
  // };

  // const handleReset = () => {
  //   setActiveStep(0);
  // };


  const renderStep = (step) => {
    switch (step) {
      case 0: return (
        <div>
          <h3>Personal Details</h3>
          <div className="d-flex row p-3">
            <TextField onChange={e => setResumeData({ ...resumeData, fullname: e.target.value })} value={resumeData.fullname} id="standard-basic" label="Full Name" variant="standard" />
            <TextField onChange={e => setResumeData({ ...resumeData, location: e.target.value })} value={resumeData.location} id="standard-basic" label="Location" variant="standard" />

            <FormControl varient="standard">
              <InputLabel id="demo-simple-select-label">Choose Job Title</InputLabel>
              <Select onChange={e => setResumeData({ ...resumeData, job: e.target.value })}
                // value={resumeData.job}
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Job">

                {
                  jobType.jobRoles.map(role => (
                    <MenuItem key={role} value={role}>{role}</MenuItem>
                  ))

                }

              </Select>
            </FormControl>

          </div>
        </div>
      )
      case 1: return (
        <div>
          <h3>Contact Details</h3>
          <div className="d-flex row p-3">
            <TextField onChange={e => setResumeData({ ...resumeData, email: e.target.value })} value={resumeData.email} id="standard-basic" label="Email" variant="standard" />
            <TextField onChange={e => setResumeData({ ...resumeData, phone: e.target.value })} value={resumeData.phone} id="standard-basic" label="Phone Number" variant="standard" />
            <TextField onChange={e => setResumeData({ ...resumeData, github: e.target.value })} value={resumeData.github} id="standard-basic" label="GitHub Profile Link" variant="standard" />
            <TextField onChange={e => setResumeData({ ...resumeData, linkedin: e.target.value })} value={resumeData.linkedin} id="standard-basic" label="LinkedIn Profile Link" variant="standard" />
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h3>Education Details</h3>
          <div className="d-flex row p-3">

            <TextField onChange={e => setResumeData({ ...resumeData, degree: e.target.value })} value={resumeData.degree} id="standard-basic" label="Degree" variant="standard" />
            <TextField onChange={e => setResumeData({ ...resumeData, university: e.target.value })} value={resumeData.university} id="standard-basic" label="University" variant="standard" />
            <TextField onChange={e => setResumeData({ ...resumeData, passOut: e.target.value })} value={resumeData.passOut} id="standard-basic" label="Year of Passout" variant="standard" />

          </div>
        </div>
      )
      case 3: return (
        <div>
          <div>
            <p>Our AI will generate Skills & Summary according to your job role. Click the <b>Generate AI Skills & Summary</b> button to Proceed.</p>
          </div>

        </div>
      )
      default: return null;


    }
  }


  // Generate Summary and Skills
  const generateAI = () => {
    setResumeData({
      ...resumeData, skills: jobSkills[resumeData.job],
      summary: summaries[resumeData.job]
    })

    handleNext()
  }

  //addResume
  const handleAddResume = async () => {

    // same name as resume data in form.jsx
    const { fullname, location, job, email, phone, github, linkedin, degree, university, passOut, skills, summary } = resumeData

    if (fullname && location && job && email && phone && github && linkedin && degree && university && passOut && skills.length > 0 && summary) {

      const result = await addResumeAPI(resumeData)
      console.log(result)

      if (result.status == 201) {
        // alert("Resume Created Successfully")

        //using sweetalert2 website
        Swal.fire({
          title: "Resume Created Successfully",
          icon: "success",
          draggable: true
        });

        setFinish(true)

        setResumeId(result.data.id)


      }
      else {
        console.log(result);
      }
    } else {
      alert("Please fill form completely")
    }
  }



  return (
    <div>

      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            // if (isStepOptional(index)) {
            //   labelProps.optional = (
            //     <Typography variant="caption">Optional</Typography>
            //   );
            // }
            // if (isStepSkipped(index)) {
            //   stepProps.completed = false;
            // }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you
              {/* &apos;re finished */}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleAddResume}>Finish</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            <Box>
              {
                renderStep(activeStep)                   //call renderStep Fn
              }
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {/* {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )} */}

              {activeStep === steps.length - 1 ? <Button onClick={generateAI}>Generate AI Skills & Summary</Button> : <Button onClick={handleNext}>Next</Button>}

            </Box>
          </React.Fragment>
        )}
      </Box>

    </div>
  )
}

export default Steps