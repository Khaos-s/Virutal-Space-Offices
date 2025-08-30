import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Building2, Loader2 } from 'lucide-react';
import axios from "axios";
import { AppContext } from '../context/AppContext';
import { toast } from 'sonner';

function Login() {
    const navigate = useNavigate();
    const { backEndUrl, setIsLoggedIn, setUserData } = useContext(AppContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);



    {/* Handle Login Logic */ }
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post(
                `${backEndUrl}/api/auth/login`,
                { email, password },
                { withCredentials: true }
            );

            if (res.data.success) {
                setIsLoggedIn(true);
                setUserData(res.data.user);
                req.session.user = {
                    id: user.id,
                    role: user.role,
                    email: user.email
                };

                toast.success(`Welcome back, ${res.data.user.lastName || "User"} 👋`, {
                    description: "You are now logged in."
                });


                switch (res.data.user.role) {
                    case "admin":
                        navigate("/admin/dashboard");
                        break;
                    case "OfficeOwner":
                        navigate("/owner/dashboard");
                        break;
                    default: // normal user
                        navigate("/");
                        break;
                }
            } else {
                toast.error(res.data.message || "Login failed");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong while logging in");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md mx-auto">
                <div className="text-center mb-8">
                    <Building2 className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h1 className="text-3xl mb-2">Welcome Back</h1>
                    <p className="text-muted-foreground">Sign in to your VirtualOffice Pro account</p>
                </div>

                <form onSubmit={handleLogin}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Sign In</CardTitle>
                            <CardDescription>
                                Enter your credentials to access your account
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <input type="checkbox" id="remember" className="rounded" />
                                    <Label htmlFor="remember" className="text-sm">Remember me</Label>
                                </div>
                                <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                                    Forgot password?
                                </Link>
                            </div>

                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    "Sign In"
                                )}
                            </Button>

                            <Separator />

                            <div className="text-center space-y-2">
                                <p className="text-sm text-muted-foreground">Don't have an account?</p>
                                <Link to="/register">
                                    <Button variant="outline" className="w-full">Create Account</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </main>
    )
}

export default Login;
