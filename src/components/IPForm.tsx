import { useState } from "react";

interface IPFormProps {
  onSubmit: (value: string) => void;
}

const IPForm: React.FC<IPFormProps> = ({ onSubmit }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      onSubmit(inputValue.trim());
      setInputValue("");
    }
  };

  return (
    <form className="input-group justify-content-center mb-3 px-5" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-control w-50"
        placeholder="Search for any IP address or domain"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button className="btn btn-dark" type="submit">
        <img src="/public/images/icon-arrow.svg" alt="search" style={{ width: 10, height: 10 }} />
      </button>
    </form>
  );
};

export default IPForm;