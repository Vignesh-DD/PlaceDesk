import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { FaUser, FaPhone, FaEnvelope, FaLinkedin, FaGithub, FaGlobe, FaUpload, FaTrash } from 'react-icons/fa';

const StudentProfile = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('personal');

  const [personalData, setPersonalData] = useState({
    name: '',
    phone: '',
    socialMedia: {
      linkedin: '',
      github: '',
      portfolio: ''
    }
  });

  const [academicData, setAcademicData] = useState({
    course: '',
    branch: '',
    currentSemester: '',
    cgpa: '',
    tenthMarks: '',
    twelfthMarks: '',
    currentBacklogs: 0,
    totalBacklogs: 0,
    yearOfPassing: ''
  });

  const [resumeFile, setResumeFile] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'resume' || tab === 'personal' || tab === 'academic') {
      setActiveTab(tab);
    }
    fetchProfile();
  }, [location.search]);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/student/profile');
      setProfile(res.data.data);
      
      setPersonalData({
        name: res.data.data.name || '',
        phone: res.data.data.phone || '',
        socialMedia: {
          linkedin: res.data.data.socialMedia?.linkedin || '',
          github: res.data.data.socialMedia?.github || '',
          portfolio: res.data.data.socialMedia?.portfolio || ''
        }
      });

      setAcademicData({
        course: res.data.data.course || '',
        branch: res.data.data.branch || '',
        currentSemester: res.data.data.currentSemester || '',
        cgpa: res.data.data.cgpa || '',
        tenthMarks: res.data.data.tenthMarks || '',
        twelfthMarks: res.data.data.twelfthMarks || '',
        currentBacklogs: res.data.data.currentBacklogs || 0,
        totalBacklogs: res.data.data.totalBacklogs || 0,
        yearOfPassing: res.data.data.yearOfPassing || ''
      });
    } catch (error) {
      toast.error('Error loading profile');
    }
  };

  const handlePersonalSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.put('/student/profile', personalData);
      toast.success('Profile updated successfully!');
      fetchProfile();
    } catch (error) {
      toast.error('Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  const handleAcademicSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.put('/student/academic', academicData);
      toast.success('Academic details updated successfully!');
      fetchProfile();
    } catch (error) {
      toast.error('Error updating academic details');
    } finally {
      setLoading(false);
    }
  };

  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      toast.error('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('resume', resumeFile);

    setLoading(true);

    try {
      await api.post('/student/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Resume uploaded successfully!');
      setResumeFile(null);
      fetchProfile();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error uploading resume');
    } finally {
      setLoading(false);
    }
  };

  const handleResumeDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your resume?')) return;

    try {
      await api.delete('/student/resume');
      toast.success('Resume deleted successfully!');
      fetchProfile();
    } catch (error) {
      toast.error('Error deleting resume');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="page-title">My Profile</h1>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('personal')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'personal'
                  ? 'border-b-4 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Personal Info
            </button>
            <button
              onClick={() => setActiveTab('academic')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'academic'
                  ? 'border-b-4 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Academic Details
            </button>
            <button
              onClick={() => setActiveTab('resume')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'resume'
                  ? 'border-b-4 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Resume
            </button>
          </div>
        </div>

        {/* Personal Info Tab */}
        {activeTab === 'personal' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="section-title">Personal Information</h2>
            <form onSubmit={handlePersonalSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    value={personalData.name}
                    onChange={(e) => setPersonalData({ ...personalData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="email"
                    value={profile?.email}
                    disabled
                    className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <div className="relative">
                  <FaPhone className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="tel"
                    value={personalData.phone}
                    onChange={(e) => setPersonalData({ ...personalData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                    placeholder="+91 1234567890"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">LinkedIn Profile</label>
                <div className="relative">
                  <FaLinkedin className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="url"
                    value={personalData.socialMedia.linkedin}
                    onChange={(e) => setPersonalData({
                      ...personalData,
                      socialMedia: { ...personalData.socialMedia, linkedin: e.target.value }
                    })}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">GitHub Profile</label>
                <div className="relative">
                  <FaGithub className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="url"
                    value={personalData.socialMedia.github}
                    onChange={(e) => setPersonalData({
                      ...personalData,
                      socialMedia: { ...personalData.socialMedia, github: e.target.value }
                    })}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                    placeholder="https://github.com/yourusername"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Portfolio Website</label>
                <div className="relative">
                  <FaGlobe className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="url"
                    value={personalData.socialMedia.portfolio}
                    onChange={(e) => setPersonalData({
                      ...personalData,
                      socialMedia: { ...personalData.socialMedia, portfolio: e.target.value }
                    })}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                    placeholder="https://yourportfolio.com"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        )}

        {/* Academic Details Tab */}
        {activeTab === 'academic' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="section-title">Academic Details</h2>
            <form onSubmit={handleAcademicSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Registration Number</label>
                  <input
                    type="text"
                    value={profile?.registrationNumber}
                    disabled
                    className="input-field bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Course</label>
                  <input
                    type="text"
                    value={academicData.course}
                    onChange={(e) => setAcademicData({ ...academicData, course: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Branch</label>
                  <input
                    type="text"
                    value={academicData.branch}
                    onChange={(e) => setAcademicData({ ...academicData, branch: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Current Semester</label>
                  <input
                    type="number"
                    value={academicData.currentSemester}
                    onChange={(e) => setAcademicData({ ...academicData, currentSemester: e.target.value })}
                    className="input-field"
                    min="1"
                    max="10"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    value={academicData.cgpa}
                    onChange={(e) => setAcademicData({ ...academicData, cgpa: e.target.value })}
                    className="input-field"
                    min="0"
                    max="10"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">10th Marks (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={academicData.tenthMarks}
                    onChange={(e) => setAcademicData({ ...academicData, tenthMarks: e.target.value })}
                    className="input-field"
                    min="0"
                    max="100"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">12th Marks (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={academicData.twelfthMarks}
                    onChange={(e) => setAcademicData({ ...academicData, twelfthMarks: e.target.value })}
                    className="input-field"
                    min="0"
                    max="100"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Current Backlogs</label>
                  <input
                    type="number"
                    value={academicData.currentBacklogs}
                    onChange={(e) => setAcademicData({ ...academicData, currentBacklogs: e.target.value })}
                    className="input-field"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Total Backlogs (History)</label>
                  <input
                    type="number"
                    value={academicData.totalBacklogs}
                    onChange={(e) => setAcademicData({ ...academicData, totalBacklogs: e.target.value })}
                    className="input-field"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Year of Passing</label>
                  <input
                    type="number"
                    value={academicData.yearOfPassing}
                    onChange={(e) => setAcademicData({ ...academicData, yearOfPassing: e.target.value })}
                    className="input-field"
                    min={new Date().getFullYear()}
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary mt-6 disabled:opacity-50">
                {loading ? 'Saving...' : 'Save Academic Details'}
              </button>
            </form>
          </div>
        )}

        {/* Resume Tab */}
        {activeTab === 'resume' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="section-title">Resume Management</h2>

            {profile?.resume ? (
              <div className="mb-8">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-green-800 mb-2">Resume Uploaded</h3>
                      <p className="text-sm text-green-700">
                        Uploaded on: {new Date(profile.resumeUploadedAt).toLocaleDateString()}
                      </p>
                      <a
                        href={profile.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm mt-2 inline-block"
                      >
                        View Resume →
                      </a>
                    </div>
                    <button
                      onClick={handleResumeDelete}
                      className="btn-danger flex items-center space-x-2"
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-8">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <p className="text-yellow-800 font-semibold">No resume uploaded yet</p>
                  <p className="text-yellow-700 text-sm mt-1">
                    Upload your resume to apply for jobs
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleResumeUpload}>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <FaUpload className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 mb-4">Upload your resume (PDF only, max 5MB)</p>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                  className="mb-4"
                  required
                />
                {resumeFile && (
                  <p className="text-sm text-gray-600 mb-4">
                    Selected: {resumeFile.name} ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                )}
                <button type="submit" disabled={loading || !resumeFile} className="btn-primary disabled:opacity-50">
                  {loading ? 'Uploading...' : 'Upload Resume'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;
