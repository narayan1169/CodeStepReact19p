import { forwardRef } from "react";

const User = forwardRef(function MyInput(props, ref) {
    return (
      <label>
        {props.label}
        <input ref={ref} />
      </label>
    );
  });

export default User

// function User(props) {
//     return (
//       <label>
     
//         <input ref={props.ref} />
//       </label>
//     );
//   }

// export default User