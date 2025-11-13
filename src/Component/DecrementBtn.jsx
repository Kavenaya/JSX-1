import { useState } from 'react';
function DecrementBtn() {
  const [count, setCount] = useState(10);
  function handleClick() {
    setCount(count - 1);
  }
  return (
    <button onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}
export default DecrementBtn;