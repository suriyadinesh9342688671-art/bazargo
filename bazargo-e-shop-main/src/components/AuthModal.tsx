import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { X, Eye, EyeOff } from "lucide-react";

const AuthModal = () => {
  const { showAuthModal, setShowAuthModal, login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (!showAuthModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password || (isSignup && !name)) {
      setError("Please fill in all fields");
      return;
    }

    if (isSignup) {
      const success = signup(name, email, password);
      if (!success) setError("Account with this email already exists");
    } else {
      const success = login(email, password);
      if (!success) setError("Invalid email or password");
    }
  };

  const switchMode = () => {
    setIsSignup(!isSignup);
    setError("");
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl shadow-card-hover w-full max-w-md mx-4 animate-fade-up overflow-hidden">
        {/* Header */}
        <div className="gradient-primary p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-display font-bold text-primary-foreground">
              {isSignup ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-sm text-primary-foreground/70 mt-1">
              {isSignup ? "Join Bazargo today" : "Login to your Bazargo account"}
            </p>
          </div>
          <button
            onClick={() => setShowAuthModal(false)}
            className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
              {error}
            </div>
          )}

          {isSignup && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3 py-2.5 pr-10 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 gradient-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity text-sm"
          >
            {isSignup ? "Create Account" : "Login"}
          </button>

          <p className="text-center text-sm text-muted-foreground">
            {isSignup ? "Already have an account?" : "New to Bazargo?"}{" "}
            <button
              type="button"
              onClick={switchMode}
              className="text-primary font-semibold hover:underline"
            >
              {isSignup ? "Login" : "Create an account"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
