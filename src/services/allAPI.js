

import commonAPI from "./commonAPI"
import { server_url } from "./server_url"

//addResumeAPI
export const addResumeAPI = async (resumeData) => {
    return await commonAPI('POST', `${server_url}/resumes`, resumeData)
}

//getResumeAPI
export const getResumeAPI = async (id) => {
    return await commonAPI('GET', `${server_url}/resumes/${id}`, {})
}

//ediResumeAPI
export const editResumeAPI = async (id, resumeData) => {
    return await commonAPI('PUT', `${server_url}/resumes/${id}`, resumeData)
}

//addDownloadHistoryAPI
export const addDownloadHistoryAPI = async (resumeData) => {
    return await commonAPI('POST', `${server_url}/downloads`, resumeData)
}

//getDownloadsAPI
export const getDownloadsAPI = async () => {
    return await commonAPI('GET', `${server_url}/downloads`, {})
}

//deleteDownloadsAPI
export const deleteDownloadsAPI = async (id) => {
    return await commonAPI('DELETE', `${server_url}/downloads/${id}`, {})
}
