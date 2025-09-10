import axios from "axios";
import toast from "react-hot-toast";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";

function LoginPage() {
  const handleSubmit = function (values) {
    // send data to backend
    let domain = "http://82.112.241.233:2500";
    let endPoint = "/api/auth/local";
    let url = domain + endPoint;

    let data = {
      identifier: values.email,
      password: values.password,
    };

    axios
      .post(url, data)
      .then((res) => {
        // then i will token from backend or data wrong
        let user = res.data.user;
        toast.success("Welcome " + user.username);
        if (values.rememberIndex) {
          localStorage.setItem("token", JSON.stringify(res.data.jwt));
          // console.log("Token is: " + res.data.jwt);
          // console.log(res.data);
        } else {
          sessionStorage.setItem("token", JSON.stringify(res.data.jwt));
        }
      })
      .catch((err) => {
        toast.error("Email or password is wrong");
        console.error(err);
      });
    console.log(values);
  };

  const formValidation = Yup.object({
    email: Yup.string().required("please enter your email first").email(),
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
        initialValues={{ email: "", password: "", rememberIndex: true }}
      >
        <Form className="w-[400px] bg-gray-300 flex flex-col gap-3 p-4 rounded shadow">
          <h1>Welcome to login page</h1>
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
          <label className="flex items-center gap-2">
            <Field type="checkbox" name="rememberIndex" />
            Remember me
          </label>

          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </Form>
      </Formik>
    </div>
  );
}

export default LoginPage;
