exports.filterEligibleStudents = async (jobCriteria) => {
  const Student = require('../models/Student');
  
  const query = {
    isPlaced: false,
    isApproved: true
  };

  if (jobCriteria.minimumCGPA) {
    query.cgpa = { $gte: jobCriteria.minimumCGPA };
  }

  if (jobCriteria.allowedBranches && jobCriteria.allowedBranches.length > 0) {
    query.branch = { $in: jobCriteria.allowedBranches };
  }

  if (jobCriteria.maximumBacklogs !== undefined) {
    query.currentBacklogs = { $lte: jobCriteria.maximumBacklogs };
  }

  if (jobCriteria.yearOfPassing && jobCriteria.yearOfPassing.length > 0) {
    query.yearOfPassing = { $in: jobCriteria.yearOfPassing };
  }

  const eligibleStudents = await Student.find(query).select('_id name email registrationNumber');
  
  return eligibleStudents;
};