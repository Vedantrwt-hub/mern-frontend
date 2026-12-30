import api from "../../../lib/api";

export const generateInterviewReport = async ({
  jobDescription,
  resumeFile,
  selfDescription,
}) => {
  const formData = new FormData();

  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resume", resumeFile);

  const response = await api.post("/api/interview", formData);

  return response.data;
};

export const getInterviewReportById = async (interviewID) => {
  const response = await api.get(`/api/interview/reports/${interviewID}`);

  return response.data;
};

export const getAllInterviewReports = async () => {
  const response = await api.get("/api/interview/reports");

  return response.data;
};

export const generateResumePdf = async (interviewId) => {
  const response = await api.post(
    `/api/interview/resume/pdf/${interviewId}`,
    {},
    { responseType: "blob" }
  );

  return response.data;
};
