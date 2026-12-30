import { useCallback, useEffect, useState } from "react";
import {
  generateInterviewReport,
  getAllInterviewReports,
  getInterviewReportById,
  generateResumePdf,
} from "../services/interview.api";

export function useInterview() {
  const [report, setReport] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  const getReports = useCallback(async () => {
    try {
      const data = await getAllInterviewReports();
      const reportsData = data?.interviewReports || data?.reports || [];

      setReports(Array.isArray(reportsData) ? reportsData : []);
    } catch (error) {
      console.error("Error fetching interview reports:", error);
      setReports([]);
    }
  }, []);

  useEffect(() => {
    getReports();
  }, [getReports]);

  const generateReport = useCallback(
    async (jobDescription, selfDescription, resumeFile) => {
      try {
        setLoading(true);

        const data = await generateInterviewReport({
          jobDescription,
          selfDescription,
          resumeFile,
        });

        const newReport = data?.interviewReport;

        if (newReport) {
          setReport(newReport);
          setReports((prevReports) => [newReport, ...prevReports]);
        }

        return data;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const getResumePdf = async (interviewId) => {
    setLoading(true);

    try {
      const pdfBlob = await generateResumePdf(interviewId);
      const url = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `resume_${interviewId}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Resume PDF error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getReportById = useCallback(async (interviewId) => {
    try {
      setLoading(true);

      const data = await getInterviewReportById(interviewId);
      const interviewReport = data?.interviewReport || data;

      setReport(interviewReport);
      return interviewReport;
    } catch (error) {
      console.error("Error fetching interview report:", error);
      setReport(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    report,
    reports,
    loading,
    generateReport,
    getReportById,
    getReports,
    getResumePdf,
  };
}
