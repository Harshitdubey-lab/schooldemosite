// Utility to manage data in localStorage to simulate a database

const STORAGE_KEYS = {
  ADMISSIONS: 'sdsahss_admissions',
  CONTACTS: 'sdsahss_contacts'
};

// Initialize if empty
if (!localStorage.getItem(STORAGE_KEYS.ADMISSIONS)) {
  localStorage.setItem(STORAGE_KEYS.ADMISSIONS, JSON.stringify([]));
}
if (!localStorage.getItem(STORAGE_KEYS.CONTACTS)) {
  localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify([]));
}

export const saveAdmission = (data) => {
  const admissions = JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMISSIONS));
  const newAdmission = {
    ...data,
    id: Date.now().toString(),
    referenceNo: 'APP' + Math.floor(100000 + Math.random() * 900000),
    status: 'Pending',
    submittedAt: new Date().toISOString()
  };
  admissions.push(newAdmission);
  localStorage.setItem(STORAGE_KEYS.ADMISSIONS, JSON.stringify(admissions));
  return newAdmission.referenceNo;
};

export const getAdmissions = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMISSIONS));
};

export const getAdmissionByRef = (refNo) => {
  const admissions = getAdmissions();
  return admissions.find(a => a.referenceNo === refNo);
};

export const saveContact = (data) => {
  const contacts = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACTS));
  const newContact = {
    ...data,
    id: Date.now().toString(),
    submittedAt: new Date().toISOString()
  };
  contacts.push(newContact);
  localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
  return true;
};

export const getContacts = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACTS));
};
