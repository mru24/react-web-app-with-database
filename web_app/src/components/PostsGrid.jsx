import SinglePost from "./SinglePost";

const PostsGrid = ({posts}) => {
  return (
    <>
      {posts.map((post) => (
        <SinglePost key={post} post={post} />
      ))}
    </>
  )
}

export default PostsGrid;