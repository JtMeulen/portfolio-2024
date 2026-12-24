import { useOrientation } from '@uidotdev/usehooks';
import { useEffect, useRef } from 'react';

export const FrostboundPage = () => {
  const iframe = useRef<HTMLIFrameElement | null>(null);
  const orientation = useOrientation();

  function handleClick() {
    iframe?.current?.requestFullscreen();
  }

  useEffect(() => {
    const angle = orientation.angle;
    const isPortrait = orientation.type.includes('portrait');

    if (!isPortrait && iframe.current) {
      iframe.current.style.transform = 'rotate(0deg)';
      return;
    }

    // Flip counter to how the phone is held so the element stays landscape-aligned
    const counterRotation = angle === 270 || angle === -90 ? 90 : -90;

    if (iframe.current) {
      iframe.current.style.transform = `rotate(${counterRotation}deg)`;
    }
  }, [orientation]);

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
      <button
        onClick={handleClick}
        style={{
          position: 'absolute',
          top: '2px',
          left: '2px',
        }}
      >
        Fullscreen
      </button>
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
