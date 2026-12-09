import type { ErrorMessage } from '../../../types/error-message.interface';
import './AlertMessage.css';

interface AlertMessageProps {
  error: ErrorMessage;
  close: () => void;
}

export const AlertMessage = ({ error }: AlertMessageProps) => {
  return (
    <div className="columns is-centered">
      <article className="message is-danger alert-message">
        <div className="message-header">
          <p>{error.title}</p>
          <button className="delete" aria-label="delete" onClick={close}></button>
        </div>
        <div className="message-body content">
          <p>{error.text}</p>
          <p>
            Error message: <br />
            {error.message}
          </p>
        </div>
      </article>
    </div>
  );
};
