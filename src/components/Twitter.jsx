import { useState } from "react";
import AddTweet from "./AddTweet";
import TweetList from "./TweetList";

const tweetList = [
  { id: 0, content: "Hello, Twitter!", likesCount: 10, createdAt: new Date() },
  {
    id: 1,
    content: "React is awesome!",
    likesCount: 20,
    createdAt: new Date(),
  },
  {
    id: 2,
    content: "Just another tweet.",
    likesCount: 5,
    createdAt: new Date(),
  },
];

const Twitter = () => {
  const [tweets, setTweets] = useState(tweetList);
  const handleAddTweet = (tweetText) => {
    setTweets([
      ...tweets,
      {
        id: tweets.length,
        content: tweetText,
        likesCount: Math.floor(Math.random() * 11),
        createdAt: new Date(),
      },
    ]);
  };

  const handleEditTweet = (id, tweetContent) => {
    setTweets(
      tweets.map((currentTweet) => {
        if (currentTweet.id === id) {
          currentTweet.content = tweetContent;
          return currentTweet;
        } else {
          return currentTweet;
        }
      }),
    );
    console.log(tweets);
  };

  return (
    <div className="twitter-container">
      <AddTweet onAddTweet={handleAddTweet} />
      <TweetList tweets={tweets} onEditTweet={handleEditTweet} />
    </div>
  );
};

export default Twitter;
