export const FrostboundPage = () => {
  return (
    <main
      style={{
        height: '100dvh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '-1rem 0',
        padding: '1rem',
        touchAction: 'none',
      }}
    >
      <iframe
        src="/game/index.html"
        title="Frostbound"
        style={{
          height: 'auto',
          maxWidth: '100%',
          maxHeight: '90dvh',
          aspectRatio: '16 / 9',
          border: '2px solid lightgrey',
          touchAction: 'none',
        }}
        allow="fullscreen; autoplay; gamepad"
        allowFullScreen
      />
    </main>
  );
};
