import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Building2, Loader2 } from 'lucide-react';
import { toast } from "sonner";
import axios from 'axios';
import { AppContext } from '../context/AppContext';

function Register() {
    const navigate = useNavigate();
    const { backEndUrl, setIsLoggedIn, setUserData } = useContext(AppContext);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        contactNumber: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false); // Loading state

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!form.firstName || !form.lastName || !form.email || !form.contactNumber || !form.password) {
            return toast.error("All fields are required.");
        }
        if (form.password !== form.confirmPassword) {
            return toast.error("Password do not match.");
        }

        setLoading(true); // Start loading
        try {
            const res = await axios.post(
                `${backEndUrl}/api/auth/register`,
                {
                    firstName: form.firstName,
                    lastName: form.lastName,
                    email: form.email,
                    contactNumber: form.contactNumber,
                    password: form.password,
                },
                { withCredentials: true }
            );

            if (res.data.success) {
                toast.success("Account created successfully");
                setIsLoggedIn(true);
                setUserData(res.data);
                navigate('/login');
            } else {
                toast.error(res.data.message || "Registration failed");
            }
        } catch (error) {
            console.error("Registration error:", error);
            if (error.response) {
                toast.error(error.response.data.message || "Something went wrong with the server.");
            } else if (error.request) {
                toast.error("No response from server. Please check your network or backend.");
            } else {
                toast.error("Error: " + error.message);
            }
        } finally {
            setLoading(false); // Stop loading
        }
    };

    return (
        <main className='py-8 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-md mx-auto'>
                <div className='text-center mb-8'>
                    <Building2 className='h-12 w-12 text-primary mx-auto mb-4' />
                    <h1 className='text-3xl mb-2'>Create Account</h1>
                    <p className="text-muted-foreground">Join Virtual Space today</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Sign up</CardTitle>
                        <CardDescription>Create your account to get started</CardDescription>
                    </CardHeader>
                    <CardContent className='space-y-4'>
                        {/* First and Last Name */}
                        <div className='grid grid-cols-2 gap-3'>
                            <div className='space-y-2'>
                                <Label htmlFor="firstname">First name</Label>
                                <Input id="firstName" name="firstName" value={form.firstName} onChange={handleChange} placeholder="Enter First Name" />
                            </div>
                            <div className='space-y-2'>
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input id="lastName" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Enter Last Name" />
                            </div>
                        </div>

                        {/* Other Fields */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="text" name="email" value={form.email} onChange={handleChange} placeholder="Enter Email" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="contactNumber">Contact number</Label>
                            <Input id="contactNumber" type="number" name="contactNumber" value={form.contactNumber} onChange={handleChange} placeholder="Enter Contact Number" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="Create a password" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm Password</Label>
                            <Input id="confirmPassword" type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm your password" />
                        </div>

                        {/* Terms */}
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="terms" className="rounded" />
                            <Label htmlFor="terms" className="text-sm">
                                I agree to the{' '}
                                <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>{' '}
                                and{' '}
                                <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                            </Label>
                        </div>

                        <Button
                            className="w-full flex justify-center items-center"
                            onClick={handleRegister}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                "Create Account"
                            )}
                        </Button>

                        <Separator />
                        <div className="text-center">
                            <p className="text-sm text-muted-foreground">
                                Already have an account?{' '}
                                <Link to="/login" className="text-primary hover:underline">Sign in</Link>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}

export default Register;
