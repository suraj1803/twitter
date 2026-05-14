import Tweet from "./Tweet";

const TweetList = ({ tweets, onEditTweet }) => {
  return (
    <ul className="tweet-list">
      {tweets.map((tweet, index) => (
        <li key={index}>
          <Tweet
            id={tweet.id}
            content={tweet.content}
            likesCount={tweet.likesCount}
            createdAt={tweet.createdAt}
            onEditTweet={onEditTweet}
          />
        </li>
      ))}
    </ul>
  );
};

export default TweetList;
