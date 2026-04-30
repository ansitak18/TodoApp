function Home() {
  return (
    <div className="md:text-center mt-10 px-5">
      <h1 className="md:text-3xl font-bold text-violet-900">
        Welcome to iTask 
      </h1>

      <p className="md:mt-4 text-lg text-violet-700">
        Manage your daily tasks easily and stay productive every day.
      </p>

      <p className="md:mt-2 text-violet-600">
        Add, edit, and track your tasks in one place.
      </p>

      <div className="md:mt-6">
        <a href="/" className="bg-violet-500 hover:bg-violet-800 text-white px-5 py-2 rounded-md">
          Get Started
        </a>
      </div>
    </div>
  );
}

export default Home;