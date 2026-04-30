function About() {
  return (
    <div className="md:p-5">
      <h1 className="text-2xl font-bold">About This Project</h1>
      <p className="text-violet-700 mb-4">
        iTask is a simple and user-friendly Todo application built using React.
        It helps users manage their daily tasks efficiently.
      </p>

      <p className="text-violet-700 mb-4">
        With features like adding, editing, deleting, and marking tasks as completed,
        users can stay organized and productive.
      </p>

      <p className="text-violet-700 mb-4">
        This project uses local storage to save tasks, so your data stays secure and safe 
    even after refreshing the page.
      </p>

      <h2 className="text-lg font-semibold mt-4">Technologies Used:</h2>
      <ul className="list-disc ml-6 text-violet-700">
        <li>React.js</li>
        <li>Tailwind CSS</li>
        <li>UUID (for unique IDs)</li>
        <li>Local Storage</li>
      </ul>

      <p className="mt-5 text-xl text-violet-500 font-extrabold">
        Developed by @Ansita 
      </p>
     
    </div>
  );
}

export default About;