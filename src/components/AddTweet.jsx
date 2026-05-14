import { useState } from "react";

const AddTweet = ({ onAddTweet }) => {
  const [text, setText] = useState("");
  return (
    <div className="addtweet-wrapper">
      <input
        className="tweet-input"
        value={text}
        placeholder="Add Tweet"
        onChange={(event) => setText(event.target.value)}
      ></input>
      <button
        className="tweet-btn"
        onClick={() => {
          onAddTweet(text);
          setText("");
        }}
      >
        Tweet
      </button>
    </div>
  );
};

export default AddTweet;
