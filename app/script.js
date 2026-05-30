import React from 'react';
import { render } from 'react-dom';

const { useMemo, useRef, useState } = React;

const App = () => {
  const [status, setStatus] = useState('off');
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);
  const statusRef = useRef(status);

  const workTime = 1200;
  const restTime = 20;

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;

    return `${formattedMinutes}:${formattedSeconds}`;
  };

  const formattedTime = useMemo(formatTime, [time]);

  const playBell = () => {
    const bell = new Audio('./sounds/bell.wav');
    bell.play();
  };

  const startTimer = () => {
    if (timer) clearInterval(timer);

    setTime(workTime);
    setStatus('work');
    statusRef.current = 'work';

    setTimer(setInterval(() => {
      setTime((currentTime) => {
        if (currentTime <= 1) {
          playBell();

          if (statusRef.current === 'work') {
            setStatus('rest');
            statusRef.current = 'rest';
            return restTime;
          }

          setStatus('work');
          statusRef.current = 'work';
          return workTime;
        }

        return currentTime - 1;
      });
    }, 1000));
  };

  const stopTimer = () => {
    if (timer) clearInterval(timer);

    setTimer(null);
    setTime(0);
    setStatus('off');
    statusRef.current = 'off';
  };

  const closeApp = () => {
    window.close();
  };

  return (
    <div>
      <h1>Protect your eyes</h1>
      { status === 'off' && (
        <div>
          <p>According to optometrists in order to save your eyes, you should follow the 20/20/20. It means you should to rest your eyes every 20 minutes for 20 seconds by looking more than 20 feet away.</p>
          <p>This app will help you track your time and inform you when it's time to rest.</p>
        </div>
      )}
      { status === 'work' && (<img src="./images/Work.png" />)}
      { status === 'rest' && (<img src="./images/Rest.png" />)}
      { status !== 'off' && (
        <div className="timer">
          {formattedTime}
        </div>
      )}
      { status === 'off' && (<button className="btn" onClick={startTimer}>Start</button>)}
      { status !== 'off' && (<button className="btn" onClick={stopTimer}>Stop</button>)}
      <button className="btn btn-close" onClick={closeApp}>X</button>
    </div>
  )
};

render(<App />, document.querySelector('#app'));
