

const SinglePost = ({post: {title,content,author}}) => {
  return (
    <>
      <h4>{title}</h4>
      <p>{content}</p>
      <small>{author}</small>
    </>
  )
}

export default SinglePost;