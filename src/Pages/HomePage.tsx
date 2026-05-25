
const HomePage = () => {
 // const navigate = useNavigate();
  const handleLogin = async () => {
    // This is a placeholder for your actual Supabase auth logic
   // const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'github' });
   // if (!error) navigate('/dashboard');
  };

  return (
    <div>
      <h1>Login to Foodloop</h1>
      <button onClick={handleLogin}>Sign in with GitHub</button>
    </div>
  );
};

export default HomePage