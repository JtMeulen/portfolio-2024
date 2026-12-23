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
      }}
    >
      <iframe
        src="/game/index.html"
        title="Frostbound"
        style={{
          height: '80dvh',
          maxWidth: '100%',
          aspectRatio: '16 / 9',
          border: '2px solid lightgrey',
        }}
        allow="fullscreen; autoplay; gamepad"
        allowFullScreen
      />
    </main>
  );
};
