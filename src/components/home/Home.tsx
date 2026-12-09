import './Home.css';

export const Home = () => {
  return (
    <div className="columns is-centered">
      <div className="column home-page">
        <img src="http://imageshack.com/a/img922/3783/oyvsRd.png" alt="star wars logo" />
        <h2 className="has-text-white is-size-2">Hi everyone!</h2>
        <p className="has-text-white is-size-5">
          This is small trainee project was made using React. It is web-application for{' '}
          <a href="https://swapi.dev/">The Star Wars API. </a>
          Source code could be found <a href="https://github.com/stalanov/trainee-react-app">here</a>.
        </p>
        <h3 className="has-text-white is-size-3">Disclaimer</h3>
        <p className="has-text-white is-size-5">
          This is an unofficial, non-commercial fan project created for educational and portfolio purposes only.
        </p>
        <p className="has-text-white is-size-5">
          Star Wars and all related names, characters, images, logos, and other intellectual property belong to their
          respective owners, including Lucasfilm Ltd. and The Walt Disney Company.
        </p>
        <p className="has-text-white is-size-5">
          This project is not affiliated with, endorsed by, or sponsored by Lucasfilm or Disney in any way.
        </p>
        <p className="has-text-white is-size-5">
          All rights to the original Star Wars materials remain with their respective copyright and trademark holders.
          No ownership of such materials is claimed.
        </p>
      </div>
    </div>
  );
};
