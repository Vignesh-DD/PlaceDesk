const ExcelJS = require('exceljs');

exports.exportStudentsToExcel = async (students) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Students');

  worksheet.columns = [
    { header: 'Reg. Number', key: 'registrationNumber', width: 15 },
    { header: 'Name', key: 'name', width: 25 },
    { header: 'Email', key: 'email', width: 30 },
    { header: 'Phone', key: 'phone', width: 15 },
    { header: 'Branch', key: 'branch', width: 15 },
    { header: 'CGPA', key: 'cgpa', width: 10 },
    { header: 'Backlogs', key: 'currentBacklogs', width: 10 },
    { header: 'Resume Link', key: 'resume', width: 50 }
  ];

  students.forEach(student => {
    worksheet.addRow({
      registrationNumber: student.registrationNumber,
      name: student.name,
      email: student.email,
      phone: student.phone,
      branch: student.branch,
      cgpa: student.cgpa,
      currentBacklogs: student.currentBacklogs,
      resume: student.resume
    });
  });

  worksheet.getRow(1).font = { bold: true };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF4472C4' }
  };

  return workbook;
};