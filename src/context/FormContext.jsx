import { createContext, useState, useEffect } from "react";

export const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [fields, setFields] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("form");
    if (saved) setFields(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("form", JSON.stringify(fields));
  }, [fields]);

  return (
    <FormContext.Provider value={{ fields, setFields }}>
      {children}
    </FormContext.Provider>
  );
};