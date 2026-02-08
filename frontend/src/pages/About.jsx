const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-8">About PlaceDesk</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
          <p className="text-lg text-gray-700">
            PlaceDesk is a comprehensive placement management system designed to streamline the entire placement process for educational institutions. Built with modern technologies like React, Node.js, Express, and MongoDB, it offers a seamless experience for students, companies, and administrators.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Our Mission</h2>
          <p className="text-gray-700">
            To bridge the gap between talented students and prospective employers by providing an efficient, automated, and user-friendly platform for campus placements.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Key Features</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Automated eligibility filtering based on CGPA, branch, and backlogs</li>
            <li>Real-time notifications for job postings and application updates</li>
            <li>Cloud-based resume storage with Cloudinary</li>
            <li>Comprehensive student profile management</li>
            <li>Admin panel with powerful analytics and reporting</li>
            <li>Excel export functionality for company requirements</li>
            <li>Secure JWT-based authentication</li>
            <li>Mobile-responsive design</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-2">Frontend</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• React 18</li>
                <li>• Vite</li>
                <li>• Tailwind CSS</li>
                <li>• React Router</li>
                <li>• Axios</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-2">Backend</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• Node.js</li>
                <li>• Express.js</li>
                <li>• MongoDB</li>
                <li>• JWT Authentication</li>
                <li>• Cloudinary</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold mt-8 mb-4">Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">For Students</h3>
              <p className="text-gray-700 text-sm">Easy access to job opportunities, automated eligibility checks, and real-time application tracking.</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">For Companies</h3>
              <p className="text-gray-700 text-sm">Access to pre-filtered eligible candidates and streamlined application management.</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">For Administrators</h3>
              <p className="text-gray-700 text-sm">Complete control over the placement process with powerful analytics and reporting tools.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;