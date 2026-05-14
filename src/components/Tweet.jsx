import { useState } from "react";

const Tweet = ({ id, content, likesCount, createdAt, onEditTweet }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tweetContent, setTweetContent] = useState(content);
  return (
    <div className="tweet-wrapper">
      <div className="tweet-content-wrapper">
        {!isEditing && <p className="tweet-content">{content}</p>}
        {isEditing && (
          <input
            className="tweet-edit-input"
            onChange={(event) => {
              setTweetContent(event.target.value);
            }}
            value={tweetContent}
          ></input>
        )}
        <button
          className="tweet-edit-btn"
          onClick={(event) => {
            setIsEditing(!isEditing);
            if (isEditing) {
              onEditTweet(id, tweetContent);
            }
          }}
        >
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>

      <div className="tweet-info">
        <p className="tweet-likes">Likes: {likesCount}</p>

        <p className="tweet-time">
          {createdAt.toLocaleTimeString()} : {createdAt.toDateString()}
        </p>
      </div>
    </div>
  );
};

export default Tweet;
