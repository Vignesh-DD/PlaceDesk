import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { FaBriefcase, FaMapMarkerAlt, FaMoneyBillWave, FaClock, FaCheckCircle } from 'react-icons/fa';

const ApplyJob = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  useEffect(() => {
    fetchJobDetails();
  }, [jobId]);

  const fetchJobDetails = async () => {
    try {
      const res = await api.get(`/job/${jobId}`);
      setJob(res.data.data);
    } catch (error) {
      setJob(null);
      const message = error.response?.data?.error || 'Unable to load job details';
      toast.error(message);
      setLoading(false);
      return;
    }

    try {
      const applicationsRes = await api.get('/student/applications');
      const applied = applicationsRes.data.data.some(app => app.job?._id === jobId);
      setHasApplied(applied);
    } catch (error) {
      // Don't block job details if applications fetch fails
      setHasApplied(false);
      console.error('Error checking applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!coverLetter.trim()) {
      toast.error('Please write a cover letter');
      return;
    }

    setSubmitting(true);

    try {
      await api.post(`/student/apply/${jobId}`, { coverLetter });
      toast.success('Application submitted successfully!');
      navigate('/student/applications');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error submitting application');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Job Not Found</h2>
          <button onClick={() => navigate('/student/jobs')} className="btn-primary">
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <button
          onClick={() => navigate('/student/jobs')}
          className="text-blue-600 hover:underline mb-6 flex items-center space-x-2"
        >
          <span>←</span>
          <span>Back to Jobs</span>
        </button>

        {/* Job Details */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex items-start space-x-6 mb-6">
            {job.companyLogo && (
              <img
                src={job.companyLogo}
                alt={job.companyName}
                className="w-24 h-24 rounded-lg object-cover"
              />
            )}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{job.jobRole}</h1>
              <p className="text-xl text-gray-600 mb-4">{job.companyName}</p>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <FaMapMarkerAlt className="text-blue-600" />
                  <span>{job.location || 'Not specified'}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaMoneyBillWave className="text-green-600" />
                  <span>
                    {job.jobType === 'Internship' 
                      ? `₹${job.stipend || 'Not specified'}/month`
                      : formatCurrency(job.ctc)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaBriefcase className="text-purple-600" />
                  <span>{job.jobType}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaClock className="text-orange-600" />
                  <span>Apply by: {formatDate(job.lastDateToApply)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">Job Description</h2>
            <p className="text-gray-700 whitespace-pre-line">{job.jobDescription}</p>
          </div>

          {/* Requirements */}
          {job.requirements && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-3">Requirements</h2>
              <p className="text-gray-700 whitespace-pre-line">{job.requirements}</p>
            </div>
          )}

          {/* Eligibility Criteria */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">Eligibility Criteria</h2>
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {job.eligibilityCriteria?.minimumCGPA && (
                  <div className="flex items-center space-x-2">
                    <FaCheckCircle className="text-blue-600" />
                    <span>Minimum CGPA: {job.eligibilityCriteria.minimumCGPA}</span>
                  </div>
                )}
                {job.eligibilityCriteria?.maximumBacklogs !== undefined && (
                  <div className="flex items-center space-x-2">
                    <FaCheckCircle className="text-blue-600" />
                    <span>Maximum Backlogs: {job.eligibilityCriteria.maximumBacklogs}</span>
                  </div>
                )}
                {job.eligibilityCriteria?.allowedBranches?.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <FaCheckCircle className="text-blue-600" />
                    <span>Branches: {job.eligibilityCriteria.allowedBranches.join(', ')}</span>
                  </div>
                )}
                {job.eligibilityCriteria?.yearOfPassing?.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <FaCheckCircle className="text-blue-600" />
                    <span>Year: {job.eligibilityCriteria.yearOfPassing.join(', ')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Additional Details */}
          {job.selectionProcess && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-3">Selection Process</h2>
              <p className="text-gray-700 whitespace-pre-line">{job.selectionProcess}</p>
            </div>
          )}

          {job.otherDetails && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-3">Other Details</h2>
              <p className="text-gray-700 whitespace-pre-line">{job.otherDetails}</p>
            </div>
          )}
        </div>

        {/* Application Form or Already Applied Message */}
        {hasApplied ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
            <FaCheckCircle className="mx-auto text-green-600 mb-4" size={48} />
            <h2 className="text-2xl font-bold text-green-800 mb-2">Already Applied</h2>
            <p className="text-green-700 mb-6">You have already submitted an application for this job.</p>
            <button
              onClick={() => navigate('/student/applications')}
              className="btn-primary"
            >
              View My Applications
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Submit Your Application</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Cover Letter *
                </label>
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  required
                  rows="8"
                  className="input-field"
                  placeholder="Explain why you are a good fit for this role..."
                ></textarea>
                <p className="text-sm text-gray-500 mt-1">
                  Tip: Mention your relevant skills, projects, and why you want to work at {job.companyName}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Your resume and profile information will be automatically submitted with this application.
                  Make sure your profile is complete before applying.
                </p>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary flex-1 disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/student/jobs')}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyJob;
