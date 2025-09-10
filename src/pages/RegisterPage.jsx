import axios from "axios";
import toast from "react-hot-toast";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
  const navigate = useNavigate();

  const handleSubmit = function (values) {
    // send data to backend
    let domain = "http://82.112.241.233:2500";
    let endPoint = "/api/auth/local/register";
    let url = domain + endPoint;

    let data = {
      username: values.username,
      email: values.email,
      password: values.password,
    };

    axios
      .post(url, data)
      .then((res) => {
        // then i will token from backend or data wrong
        let user = res.data.user;
        toast.success("Welcome " + user.username);
        navigate("/");
      })
      .catch((err) => {
        let msg = err.response?.data?.error?.message || "Registration failed";
        toast.error(msg);
        console.error(err);
      });
    console.log(values);
  };

  const formValidation = Yup.object({
    email: Yup.string().required("please enter your email first").email(),
    username: Yup.string()
      .required("please enter your username")
      .min(4, "username must be at least 4 characters")
      .max(20, "username must be at most 20 characters"),
    password: Yup.string()
      .required("please enter your password ")
      .min(6, "password must be at least 6 characters")
      .max(20, "password must be at most 20 characters"),
  });

  return (
    <div className="bg-violet-200 w-full h-[100vh] flex justify-center items-center">
      <Formik
        validationSchema={formValidation}
        onSubmit={handleSubmit}
        initialValues={{ email: "", password: "", username: "" }}
      >
        <Form className="w-[400px] bg-gray-300 flex flex-col gap-3 p-4 rounded shadow">
          <h1>Welcome to register page</h1>
          <Field
            name="email"
            className="input w-full bg-white"
            type="email"
            placeholder="Enter your email"
          />
          <ErrorMessage
            name="email"
            component={"div"}
            className="text-red-400"
          />
          <Field
            name="username"
            className="input w-full bg-white "
            type="username"
            placeholder="Enter your username"
          />
          <ErrorMessage
            name="username"
            component={"div"}
            className="text-red-400"
          />
          <Field
            name="password"
            className="input w-full bg-white "
            type="password"
            placeholder="Enter your password"
          />
          <ErrorMessage
            name="password"
            component={"div"}
            className="text-red-400"
          />

          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </Form>
      </Formik>
    </div>
  );
}

export default RegisterPage;
