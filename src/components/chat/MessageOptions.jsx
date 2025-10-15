import React from "react";
// Lightweight icon replacement to avoid react-icons dependency
function EllipsisIcon(props) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx="2" cy="8" r="1.5" />
      <circle cx="8" cy="8" r="1.5" />
      <circle cx="14" cy="8" r="1.5" />
    </svg>
  );
}
import store from "../../redux/store";
import { DeleteMessage } from "../../redux/chat/actions";

export default function MessageOptions(props) {
  const [open, setOpen] = React.useState(false);

  const toggle = () => setOpen((v) => !v);

  return (
    <div className="options">
      <EllipsisIcon onClick={toggle} style={{ cursor: "pointer" }} />
      {open && (
        <div className="options-menu" onMouseLeave={() => setOpen(false)}>
          <button
            className="options-item"
            onClick={(event) => {
              event.preventDefault();
              store.dispatch(DeleteMessage(props.id));
              setOpen(false);
            }}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
