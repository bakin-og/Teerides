export const getContactFormError = ({ from_name, feedback }) => {
  if (!from_name.trim()) {
    return { field: "from_name", message: "Please enter your name." };
  }

  if (feedback.trim().length < 10) {
    return { field: "feedback", message: "Please enter a message of at least 10 characters, excluding spaces at the beginning and end." };
  }

  return null;
};
