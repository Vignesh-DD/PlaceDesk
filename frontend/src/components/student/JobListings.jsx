import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FaBriefcase, FaMapMarkerAlt, FaMoneyBillWave, FaClock, FaFilter } from 'react-icons/fa';
import { formatCurrency, formatDate } from '../../utils/helpers';

const JobListings = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    jobType: '',
    location: ''
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await api.get('/student/jobs/eligible');
      setJobs(res.data.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.jobRole.toLowerCase().includes(search.toLowerCase()) ||
                         job.companyName.toLowerCase().includes(search.toLowerCase());
    const matchesJobType = !filters.jobType || job.jobType === filters.jobType;
    const matchesLocation = !filters.location || job.location?.toLowerCase().includes(filters.location.toLowerCase());
    
    return matchesSearch && matchesJobType && matchesLocation;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="page-title">Eligible Job Opportunities</h1>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <input
                type="text"
                placeholder="Search by job title or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <select
                value={filters.jobType}
                onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
                className="select-field"
              >
                <option value="">All Job Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div>
              <input
                type="text"
                placeholder="Filter by location..."
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="input-field"
              />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-blue-600">{filteredJobs.length}</span> eligible job{filteredJobs.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Job Listings */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {filteredJobs.map((job) => (
              <div key={job._id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                  <div className="flex-1">
                    <div className="flex items-start space-x-4">
                      {job.companyLogo && (
                        <img
                          src={job.companyLogo}
                          alt={job.companyName}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                      )}
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-1">{job.jobRole}</h3>
                        <p className="text-lg text-gray-600 mb-3">{job.companyName}</p>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <FaMapMarkerAlt className="text-blue-600" />
                            <span>{job.location || 'Not specified'}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaMoneyBillWave className="text-green-600" />
                            <span>
                              {job.jobType === 'Internship' 
                                ? `₹${job.stipend || 'Not specified'}/month`
                                : formatCurrency(job.ctc)}
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaBriefcase className="text-purple-600" />
                            <span>{job.jobType}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaClock className="text-orange-600" />
                            <span>Apply by: {formatDate(job.lastDateToApply)}</span>
                          </div>
                        </div>

                        {/* Eligibility Criteria */}
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm font-semibold text-blue-800 mb-1">Eligibility:</p>
                          <div className="flex flex-wrap gap-3 text-xs text-blue-700">
                            {job.eligibilityCriteria?.minimumCGPA && (
                              <span className="bg-white px-2 py-1 rounded">
                                CGPA ≥ {job.eligibilityCriteria.minimumCGPA}
                              </span>
                            )}
                            {job.eligibilityCriteria?.maximumBacklogs !== undefined && (
                              <span className="bg-white px-2 py-1 rounded">
                                Max Backlogs: {job.eligibilityCriteria.maximumBacklogs}
                              </span>
                            )}
                            {job.eligibilityCriteria?.allowedBranches?.length > 0 && (
                              <span className="bg-white px-2 py-1 rounded">
                                {job.eligibilityCriteria.allowedBranches.join(', ')}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Description Preview */}
                        {job.jobDescription && (
                          <p className="mt-4 text-gray-700 text-sm line-clamp-2">
                            {job.jobDescription}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 md:ml-6 flex flex-col space-y-2">
                    <Link
                      to={`/student/apply/${job._id}`}
                      className="btn-success text-center whitespace-nowrap"
                    >
                      Apply Now
                    </Link>
                    <span className="text-xs text-center text-gray-500">
                      {job.totalApplications || 0} applications
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FaBriefcase className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Jobs Found</h3>
            <p className="text-gray-600 mb-6">
              {search || filters.jobType || filters.location
                ? 'Try adjusting your search filters'
                : 'No eligible jobs available at the moment. Check back later!'}
            </p>
            {(search || filters.jobType || filters.location) && (
              <button
                onClick={() => {
                  setSearch('');
                  setFilters({ jobType: '', location: '' });
                }}
                className="btn-primary"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobListings;
