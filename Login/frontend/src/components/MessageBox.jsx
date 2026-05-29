function MessageBox({ message, type }) {
  if (!message) {
    return null;
  }

  return (
    <div className={`message-box ${type}`}>
      {message}
    </div>
  );
}

export default MessageBox;
