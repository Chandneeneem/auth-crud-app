
import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { loginSchema, signupSchema } from '../../utils/validations/auth.validation';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { AppDispatch } from '../../store/store';
import { login, signup } from '../../store/authSlice';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(false);
    // const handleSubmit = (values: Record<string, string>) => {
    //     console.log(values);
    // };
    const handleSubmit = (values: Record<string, string>) => {
    if (!isLogin) {
        dispatch(
            signup({
                name: values.name,
                email: values.email,
                password: values.password,
            }),
        );

        setIsLogin(true);

        return;
    }

    if (
        user?.email === values.email &&
        user?.password === values.password
    ) {
        dispatch(
            login({
                email: values.email,
                password: values.password,
            }),
        );

        navigate('/dashboard');
    } else {
        alert('Invalid email or password');
    }
};


    const dispatch = useDispatch<AppDispatch>();
const navigate = useNavigate();

const user = useSelector((state: any) => state.auth.user);

    return (
        <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
            <div className="card shadow border-0" style={{ width: '420px' }}>
                <div className="card-body p-4">
                    <h3 className="text-center mb-4">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h3>

                    <div className="d-flex mb-4">
                        <button
                            type="button"
                            className={`btn w-50 ${
                                isLogin ? 'btn-primary' : 'btn-outline-primary'
                            }`}
                            onClick={() => setIsLogin(true)}
                        >
                            Login
                        </button>

                        <button
                            type="button"
                            className={`btn w-50 ms-2 ${
                                !isLogin ? 'btn-primary' : 'btn-outline-primary'
                            }`}
                            onClick={() => setIsLogin(false)}
                        >
                            Sign Up
                        </button>
                    </div>

                    <Formik
                        initialValues={
                            isLogin
                                ? {
                                      email: '',
                                      password: '',
                                  }
                                : {
                                      name: '',
                                      email: '',
                                      password: '',
                                      confirmPassword: '',
                                  }
                        }
                        validationSchema={
                            isLogin ? loginSchema : signupSchema
                        }
                        onSubmit={handleSubmit}
                    >
                        {({ isSubmitting }) => (
                            <Form>
                                {!isLogin && (
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Name
                                        </label>

                                        <Field
                                            name="name"
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter your name"
                                        />

                                        <ErrorMessage
                                            name="name"
                                            component="div"
                                            className="text-danger small mt-1"
                                        />
                                    </div>
                                )}

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email
                                    </label>

                                    <Field
                                        name="email"
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                    />

                                    <ErrorMessage
                                        name="email"
                                        component="div"
                                        className="text-danger small mt-1"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Password
                                    </label>

                                    <Field
                                        name="password"
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                    />

                                    <ErrorMessage
                                        name="password"
                                        component="div"
                                        className="text-danger small mt-1"
                                    />
                                </div>

                                {!isLogin && (
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Confirm Password
                                        </label>

                                        <Field
                                            name="confirmPassword"
                                            type="password"
                                            className="form-control"
                                            placeholder="Confirm your password"
                                        />

                                        <ErrorMessage
                                            name="confirmPassword"
                                            component="div"
                                            className="text-danger small mt-1"
                                        />
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    // disabled={isSubmitting}
                                >
                                    {isLogin ? 'Login' : 'Create Account'}
                                </button>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </div>
    );
};

export default Auth;

