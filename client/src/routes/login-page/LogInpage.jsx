import { SignIn } from '@clerk/clerk-react'
import './logInPage.css'

const LogInPage = () => {
  return (
  
    <div className="logInPage">
      <SignIn path="/sign-in" signUpUrl="/sign-up" forceRedirectUrl="/dashboard" />
    </div>
  );
};

export default LogInPage;