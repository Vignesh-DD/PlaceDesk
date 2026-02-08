import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { FaBriefcase, FaBuilding, FaMoneyBillWave, FaMapMarkerAlt } from 'react-icons/fa';

const PostJob = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    jobDescription: '',
    jobType: 'Full-time',
    ctc: '',
    stipend: '',
    location: '',
    workMode: 'On-site',
    numberOfOpenings: 1,
    lastDateToApply: '',
    selectionProcess: '',
    otherDetails: '',
    eligibilityCriteria: {
      minimumCGPA: '',
      allowedBranches: [],
      maximumBacklogs: '',
      yearOfPassing: []
    }
  });

  const branches = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical', 'Information Technology', 'BCA', 'MCA'];
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear + 1, currentYear + 2, currentYear + 3, currentYear + 4];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEligibilityChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      eligibilityCriteria: {
        ...formData.eligibilityCriteria,
        [name]: value
      }
    });
  };

  const handleBranchToggle = (branch) => {
    const branches = formData.eligibilityCriteria.allowedBranches;
    if (branches.includes(branch)) {
      setFormData({
        ...formData,
        eligibilityCriteria: {
          ...formData.eligibilityCriteria,
          allowedBranches: branches.filter(b => b !== branch)
        }
      });
    } else {
      setFormData({
        ...formData,
        eligibilityCriteria: {
          ...formData.eligibilityCriteria,
          allowedBranches: [...branches, branch]
        }
      });
    }
  };

  const handleYearToggle = (year) => {
    const yearsList = formData.eligibilityCriteria.yearOfPassing;
    if (yearsList.includes(year)) {
      setFormData({
        ...formData,
        eligibilityCriteria: {
          ...formData.eligibilityCriteria,
          yearOfPassing: yearsList.filter(y => y !== year)
        }
      });
    } else {
      setFormData({
        ...formData,
        eligibilityCriteria: {
          ...formData.eligibilityCriteria,
          yearOfPassing: [...yearsList, year]
        }
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Prepare data
      const jobData = {
        ...formData,
        ctc: parseFloat(formData.ctc),
        stipend: formData.stipend ? parseFloat(formData.stipend) : undefined,
        numberOfOpenings: parseInt(formData.numberOfOpenings),
        eligibilityCriteria: {
          minimumCGPA: formData.eligibilityCriteria.minimumCGPA ? parseFloat(formData.eligibilityCriteria.minimumCGPA) : undefined,
          allowedBranches: formData.eligibilityCriteria.allowedBranches,
          maximumBacklogs: formData.eligibilityCriteria.maximumBacklogs ? parseInt(formData.eligibilityCriteria.maximumBacklogs) : undefined,
          yearOfPassing: formData.eligibilityCriteria.yearOfPassing
        }
      };

      const res = await api.post('/job', jobData);
      toast.success(res.data.message || 'Job posted successfully!');
      navigate('/admin/jobs');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error posting job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="page-title">Post New Job</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
          {/* Company Details */}
          <div className="mb-8">
            <h2 className="section-title flex items-center">
              <FaBuilding className="mr-2 text-purple-600" />
              Company Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., Google, Microsoft"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Job Role *</label>
                <input
                  type="text"
                  name="jobRole"
                  value={formData.jobRole}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., Software Engineer"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-gray-700 font-semibold mb-2">Job Description *</label>
              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                required
                rows="5"
                className="input-field"
                placeholder="Detailed job description..."
              ></textarea>
            </div>
          </div>

          {/* Job Details */}
          <div className="mb-8">
            <h2 className="section-title flex items-center">
              <FaBriefcase className="mr-2 text-blue-600" />
              Job Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Job Type *</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  required
                  className="select-field"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Work Mode *</label>
                <select
                  name="workMode"
                  value={formData.workMode}
                  onChange={handleChange}
                  required
                  className="select-field"
                >
                  <option value="On-site">On-site</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  {formData.jobType === 'Internship' ? 'Stipend (₹/month)' : 'CTC (₹ per annum)'}
                </label>
                {formData.jobType === 'Internship' ? (
                  <input
                    type="number"
                    name="stipend"
                    value={formData.stipend}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., 50000"
                  />
                ) : (
                  <input
                    type="number"
                    name="ctc"
                    value={formData.ctc}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="e.g., 1200000"
                  />
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Location *</label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                    placeholder="e.g., Bangalore, Mumbai"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Number of Openings *</label>
                <input
                  type="number"
                  name="numberOfOpenings"
                  value={formData.numberOfOpenings}
                  onChange={handleChange}
                  required
                  min="1"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Last Date to Apply *</label>
                <input
                  type="date"
                  name="lastDateToApply"
                  value={formData.lastDateToApply}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Eligibility Criteria */}
          <div className="mb-8">
            <h2 className="section-title">Eligibility Criteria</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Minimum CGPA</label>
                <input
                  type="number"
                  name="minimumCGPA"
                  value={formData.eligibilityCriteria.minimumCGPA}
                  onChange={handleEligibilityChange}
                  step="0.01"
                  min="0"
                  max="10"
                  className="input-field"
                  placeholder="e.g., 7.5"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Maximum Backlogs</label>
                <input
                  type="number"
                  name="maximumBacklogs"
                  value={formData.eligibilityCriteria.maximumBacklogs}
                  onChange={handleEligibilityChange}
                  min="0"
                  className="input-field"
                  placeholder="e.g., 0"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-gray-700 font-semibold mb-2">Allowed Branches</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {branches.map((branch) => (
                  <label key={branch} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.eligibilityCriteria.allowedBranches.includes(branch)}
                      onChange={() => handleBranchToggle(branch)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{branch}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-gray-700 font-semibold mb-2">Year of Passing</label>
              <div className="flex flex-wrap gap-3">
                {years.map((year) => (
                  <label key={year} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.eligibilityCriteria.yearOfPassing.includes(year)}
                      onChange={() => handleYearToggle(year)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{year}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="mb-8">
            <h2 className="section-title">Additional Details</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Selection Process</label>
                <textarea
                  name="selectionProcess"
                  value={formData.selectionProcess}
                  onChange={handleChange}
                  rows="3"
                  className="input-field"
                  placeholder="e.g., Online Test → Technical Interview → HR Round"
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Other Details</label>
                <textarea
                  name="otherDetails"
                  value={formData.otherDetails}
                  onChange={handleChange}
                  rows="3"
                  className="input-field"
                  placeholder="Any other important information..."
                ></textarea>
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 disabled:opacity-50"
            >
              {loading ? 'Posting Job...' : 'Post Job'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/jobs')}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;