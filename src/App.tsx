import { useState } from "react";
import { Button } from "./components/ui/button";
import { X } from "lucide-react";




type AuthFormData = {
  login: {
    value: string;
    error: boolean;
    validate: RegExp;
  },
  password: {
    value: string;
    error: boolean;
    validate: RegExp;
  },
  email: {
    value: string;
    error: boolean;
    validate: RegExp;
  },
  surname: {
    value: string;
    error: boolean;
    validate: RegExp;
  }
}


function App() {
  const [formData, setFormData] = useState<AuthFormData>({
    login: {
    value: "",
    error: false,
    validate: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
  },
  password: {
    value: "",
    error: false,
    validate: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  },
  email: {
    value: "",
    error: false,
    validate: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
  },
  surname: {
    value: "",
    error: false,
    validate: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
  }
  })


  const submit = (e: any) => {
    e.preventDefault();

    const logData = formData;

    console.log(logData);
  }



  function handChangeFormData<K extends keyof AuthFormData>(
    key: K,
    value: any
  ) {
    setFormData((prev) => ({
      ...prev,
      [key]: {...prev[key], value: value },
    }));
  
    if (formData[key].value.length > 0) {
      setFormData((prev) => ({
        ...prev,
        [key]: {
          ...prev[key],
          error: !prev[key].validate.test(prev[key].value)
        }
      }));
    }
  }



  return (
    <div className="max-w-[600px] mx-auto my-12 px-6">
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
        <main className="flex justify-center items-center flex-col gap-4 p-4">
          <h1 className="text-3xl font-semibold text-gray-800 pt-3">Auth Form</h1>
          <p className="text-gray-500 text-center pb-5">Please fill in the form below:</p>
          <form onSubmit={submit}>
            {Object.entries(formData).map((item, idx) => (
              <Input
                key={idx}
                item={item}
                onInput={handChangeFormData}
              />
            ))}
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors duration-200 mb-4">Login</Button>
          </form>
        </main>

      </div>

    </div>
  )


}


function Input({ item, onInput }: { item: any; onInput: any}) {
  const [key, formData] = item;

  return (
    <label className="flex items-center gap-2 justify-start">
      <span className="absolute pb-30">{key}</span>
      <input
        type="text"
        className="border-2 rounded-md p-2 w-100 mb-10"
        name={key}
        placeholder={key}
        value={formData.value}
        onChange={(e) => onInput(key, e.target.value)}
       />
       {formData.error && <X color="red" />}
    </label>
  )
}




export default App;
