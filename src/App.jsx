import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (detls) => {
    detls.preventDefault();

    let copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="h-screen lg:flex  bg-black text-white">
      <form
        onSubmit={(detls) => {
          submitHandler(detls);
        }}
        className="flex gap-4 items-start lg:w-1/2 flex-col p-10"
      >
        {/* First Heading */}
        <h1 className="text-4xl font-bold">Add Notes</h1>

        {/* First Input */}
        <input
          type="text"
          className="p-5 w-full py-2 font-medium border-2 rounded outline-none"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        {/* Message Input */}
        <textarea
          type="text"
          className="p-5 w-full h-32 py-2 font-medium border-2 rounded flex items-start flex-row outline-none"
          placeholder="Write Details here...."
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        {/* Submit Form */}
        <button className="bg-white active:scale-95 w-full text-black font-medium py-5 px-2 rounded outline-none">
          Add Note
        </button>
      </form>

      {/* Recent Notes */}
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 h-[90%] overflow-auto mt-5">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="h-52 flex flex-col justify-between items-start relative w-40 bg-cover rounded-2xl bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] text-black pt-9 pb-4 px-4"
              >
                <div>
                  <h3 className="leading-tight text-lg font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-4 leading-tight text-xl font-semibold text-gray-600">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="w-full bg-red-500 py-1 text-xs font-bold text-white rounded-full cursor-pointer active:scale-95"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
