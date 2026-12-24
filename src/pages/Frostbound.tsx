import { useRef } from 'react';

export const FrostboundPage = () => {
  const iframe = useRef<HTMLIFrameElement | null>(null);

  function handleClick() {
    iframe?.current?.requestFullscreen();
  }

  return (
    <main
      style={{
        height: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '-1rem 0',
        padding: '1rem',
        touchAction: 'none',
      }}
    >
      <button onClick={handleClick}>Fullscreen</button>
      <iframe
        ref={iframe}
        src="/game/index.html"
        title="Frostbound"
        style={{
          height: 'auto',
          maxWidth: '100%',
          maxHeight: '90dvh',
          aspectRatio: '16 / 9',
          border: '2px solid lightgrey',
        }}
        allow="fullscreen; autoplay; gamepad"
        allowFullScreen
      />
    </main>
  );
};
