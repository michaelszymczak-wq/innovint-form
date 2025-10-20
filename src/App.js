import { useEffect, useState } from 'react';

// Access the InnoVint iFrame API
const innovint = window['innovint-api'].default;

function App() {
  const [location, setLocation] = useState({
    href: '',
    state: '',
    stateParams: {},
  });

  useEffect(() => {
    // Subscribe to iframe open events
    const sub = innovint.onOpen$.subscribe((data) => setLocation(data));

    // Control button visibility in InnoVint
    innovint.setShouldShowButton((data) => {
      if (data.state === 'home.winery.lot') {
        return { show: true, buttonText: 'Open Form' };
      }
      return { show: false, buttonText: '' };
    });

    return () => sub.unsubscribe();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Embedded Google Form</h1>

      {/* Only show the form when on a Lot Details page */}
      {location.state === 'home.winery.lot' && (
        <div
          style={{
            width: '100%',
            maxWidth: '800px',
            margin: '20px auto',
            position: 'relative',
            paddingBottom: '70%',
            height: 0,
          }}
        >
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSeX-dcUhWSfQIRudZdFAvkTNlsvsBozpYhnFVlrEaZLzlqkoQ/viewform?embedded=true"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
            title="Google Form"
          />
        </div>
      )}

      <pre style={{ background: '#eee', padding: '10px', marginTop: '20px' }}>
        {JSON.stringify(location, null, 2)}
      </pre>
    </div>
  );
}

export default App;
