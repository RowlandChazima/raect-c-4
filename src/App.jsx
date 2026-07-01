import { Component } from "react";
import mylogo from "./assets/my logo.webp";

class App extends Component {
  constructor(props) {
    super(props);

    //Define what we want to store in memory
    this.state = {
      person: {
        fullName: "Rowland Chazima",
        bio: "Upcoming Developer who loves being Minimal",
        imgSrc: mylogo,
        profession: "Software Developer",
      },
      shows: true,
    };
  }

  //A button that toogles the show's state to either true to show or false to like hide
  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows } = this.state;
    return (
      <div className="min-h-screen ">
        <h1 className="text-center  tracking-wide text-[32px] font-header border border-b border-gray-700 w-full sm:text-[16px] flex flex-wrap">
          React State Checkpoint-Gomycode
        </h1>
        <p className="text-center font-medium text-[30px] mt-10">
          Building it{" "}
          <span className="bg-amber-400 py-2 px-3 text-4xl font-bold text-shadow-white transition-colors ">
            bit by bit
          </span>
          <span className="text-green-500 text-6xl">.</span>
        </p>

        <div className="flex items-center justify-center mt-10">
          <button
            onClick={this.toggleShow}
            className={`px-6 py-2 rounded-md font-medium text-[#fbfaf7] text-sm tracking-wide font-header transition-colors
              ${shows ? "bg-[#191919] hover:bg-[#2e2e2e]" : "bg-[#e0b896] hover:bg-[#d4aa87] font-semibold tracking-normal text-[#191919]"}
              border border-[#2d2d2d] duration-200 shadow-sm
              `}
          >
            {shows ? "Hide Profile" : "Show  Profile"}
          </button>
        </div>

        {/* Should only show if shows is true */}
        {shows ? (
          <div className="text-center flex justify-center flex-col gap-3 items-center pt-8 mt-[50px] border border-gray-500 px-5 pb-7">
            <h1 className="text-4xl font-bold tracking-wide ">
              {person.fullName}
            </h1>
            <h3 className="text-gray-600 text-[20px] font-medium font-header">
              {person.profession}
            </h3>
            <p className="text-gray-500 text-[23px] my-4 max-w-sm">
              {person.bio}
            </p>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              width={150}
              className="rounded-full shadow-lg"
            />
          </div>
        ) : (
          <p className="text-center mt-10 text-[20px] tracking-wide font-heading font-medium">
            Profile Hidden. Click the <strong>Button </strong>to display it.
          </p>
        )}
      </div>
    );
  }
}

export default App;
