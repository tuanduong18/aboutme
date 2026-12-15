// Facts about Duong used across the site. Every claim here traces to docs/content-inventory.md.
// The site is an add-on to the résumé, so résumé content (internship details, TA role, coursework
// projects, skills, GPA) deliberately stays off the page beyond a one-line pointer.
import fs from 'node:fs';
import path from 'node:path';

export const profile = {
  name: 'Nguyen Tuan Duong',
  nameVi: 'Nguyễn Tuấn Dương',
  preferredName: 'Duong',
  email: 'tuanduong18001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tuan-duong-nguyen-5b6b5929b/',
  github: 'https://github.com/tuanduong18',
  vov: 'https://vov.vn/xa-hoi/nguyen-tuan-duong-chang-trai-cua-nhung-tam-huy-chuong-post1034395.vov',
  school: 'National University of Singapore',
  degree: 'Computer Science, NUS',
  graduation: 'May 2028',
  lookingFor: 'Summer 2027 internship',
  focus: 'Backend or data infrastructure',
  available: '10\u00A0May\u00A0– 1\u00A0Aug 2027', // \u00A0 = non-breaking space: "10 May –" and "1 Aug" stay together, so no line starts with the dash
  updated: 'December 2026',
};

// The résumé buttons appear only while the PDF exists. The file name is what a recruiter's
// download folder shows, so it carries the full name rather than a generic "resume.pdf".
const resumeFile = 'Nguyen-Tuan-Duong-Resume.pdf';
export const resume = {
  href: `/${resumeFile}`,
  exists: fs.existsSync(path.join(process.cwd(), 'public', resumeFile)),
};
