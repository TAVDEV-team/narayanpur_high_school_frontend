export const textFields = [
  { label: "Username", name: "username", type: "text", placeholder: "username" },
  { label: "First Name", name: "first_name", type: "text", placeholder: "first name", required: true },
  { label: "Last Name", name: "last_name", type: "text", placeholder: "last name", required: true },
  { label: "Email", name: "email", type: "email", placeholder: "email", required: true },
  { label: "Phone Number", name: "mobile", type: "text", placeholder: "phone number", required: true },
  { label: "Address", name: "address", type: "text", placeholder: "address", required: true },
  { label: "PassWord", name: "password", type: "password", placeholder: "PassWord", required: true },
  { label: "Confirm PassWord", name: "confirm_password", type: "password", placeholder: "PassWord Again", required: true },
  { label: "Last Educational Institute", name: "last_educational_institute", type: "text", placeholder: "Last Educational Institute", required: true },
];

export const dateFields = [
  { label: "Date of Birth", name: "date_of_birth", required: true },
  { label: "Joining Date", name: "joining_date", required: true },
];

export const dropDownFields = [
  {
    label: "Gender",
    name: "gender",
    options: [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
    ],
    required: true,
  },
  {
    label: "Religion",
    name: "religion",
    options: [
      { label: "Islam", value: "islam" },
      { label: "Hindu", value: "hindu" },
      { label: "Christian", value: "christian" },
      { label: "Buddhist", value: "buddhist" },
    ],
    required: true,
  },
];
