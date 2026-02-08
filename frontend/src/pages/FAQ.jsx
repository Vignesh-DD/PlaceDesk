import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How do I register as a student?',
      answer: 'Click on "Student Signup" button in the navigation bar. Fill in your details including name, email, registration number, course, and branch. After registration, you can login and complete your profile with academic details and upload your resume.'
    },
    {
      question: 'What is automated eligibility filtering?',
      answer: 'Our system automatically checks if you meet the eligibility criteria for each job posting based on your CGPA, branch, current backlogs, and year of passing. You will only see jobs that you are eligible to apply for, saving you time and effort.'
    },
    {
      question: 'How do I apply for jobs?',
      answer: 'After logging in, go to "Apply for Jobs" section in your dashboard. Browse through the eligible job listings and click "Apply Now" on any job. You can write a cover letter and submit your application. Your resume will be automatically attached.'
    },
    {
      question: 'Can I track my application status?',
      answer: 'Yes! Visit "My Applications" section in your student dashboard to see all your submitted applications and their current status (Pending, Shortlisted, Rejected, or Selected). You will also receive notifications for any status updates.'
    },
    {
      question: 'What happens when I get placed?',
      answer: 'When an admin marks your application as "Selected", your account status will automatically change to "Placed". All your other pending applications will be withdrawn automatically. You will receive a notification about your placement.'
    },
    {
      question: 'What documents do I need to upload?',
      answer: 'You need to upload your resume in PDF format (maximum 5MB). You can also upload a profile picture (JPEG/PNG, maximum 2MB). Make sure your resume is updated with your latest projects and internships.'
    },
    {
      question: 'How long does admin approval take?',
      answer: 'Student registrations are automatically approved. However, if your account is flagged for verification, admin approval typically takes 1-2 business days. You will receive an email notification once approved.'
    },
    {
      question: 'Can I update my profile after registration?',
      answer: 'Yes! You can update your personal information, academic details, add internships, projects, and upload a new resume anytime through your profile section. Keep your profile updated to increase your chances of selection.'
    },
    {
      question: 'How do I receive notifications?',
      answer: 'You will receive in-app notifications for new job postings, application status updates, and important announcements. Check the notifications icon in your dashboard regularly to stay updated.'
    },
    {
      question: 'What if I forget my password?',
      answer: 'Currently, you need to contact the admin at placement@college.edu to reset your password. We are working on implementing a self-service password reset feature soon.'
    },
    {
      question: 'Can I withdraw my application?',
      answer: 'You can only withdraw applications that are in "Pending" status. Once an application is shortlisted or processed by the admin, withdrawal is not possible. If you get placed in one company, all other applications will be automatically withdrawn.'
    },
    {
      question: 'Who can access admin features?',
      answer: 'Only authorized placement officers and administrators can access the admin panel. There is no public registration for admin accounts. Contact your placement department if you need admin access.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-4">Frequently Asked Questions</h1>
        <p className="text-center text-gray-600 mb-12">Find answers to common questions about PlaceDesk</p>
        
        <div className="bg-white rounded-lg shadow-md">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 last:border-b-0">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
              >
                <span className="font-semibold text-lg text-gray-800">{faq.question}</span>
                {openIndex === index ? (
                  <FaChevronUp className="text-blue-600" />
                ) : (
                  <FaChevronDown className="text-gray-400" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Still have questions?</h3>
          <p className="text-gray-700 mb-6">
            Can't find the answer you're looking for? Our support team is here to help.
          </p>
          <a
            href="/contact"
            className="btn-primary inline-block"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;