import { useOrientation } from '@uidotdev/usehooks';
import { useEffect, useRef } from 'react';

export const FrostboundPage = () => {
  const iframe = useRef<HTMLIFrameElement | null>(null);
  const orientation = useOrientation();

  async function handleClick() {
    if (!iframe.current) return;

    try {
      await iframe.current.requestFullscreen();
      const screenOrientation = screen.orientation as ScreenOrientation & {
        lock: (orientation: string) => Promise<void>;
        unlock: () => void;
      };

      await screenOrientation.lock('landscape');
    } catch (error) {
      console.warn('Could not lock screen orientation:', error);
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        try {
          screen.orientation?.unlock();
        } catch (error) {
          console.warn('Could not unlock screen orientation:', error);
        }
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (!iframe.current) return;

    const angle = orientation.angle;
    const isPortrait = orientation.type.includes('portrait');

    if (!isPortrait) {
      iframe.current.style.transform = 'rotate(0deg)';
      return;
    }

    // Fallback for devices that don't support orientation locking.
    const counterRotation = angle === 270 || angle === -90 ? 90 : -90;

    iframe.current.style.transform = `rotate(${counterRotation}deg)`;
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
