import { useEffect, useRef, useState } from 'react';

function getDriveFileId(link) {
  const idMatch = link.match(/\/d\/([^/]+)/) || link.match(/[?&]id=([^&]+)/);
  return idMatch ? idMatch[1] : null;
}

function getDriveFileSrc(link) {
  const id = getDriveFileId(link);
  return id ? `https://docs.google.com/uc?export=download&id=${id}` : link;
}

function getDrivePreviewSrc(link) {
  const id = getDriveFileId(link);
  return id ? `https://drive.google.com/file/d/${id}/preview` : link;
}

function VideoPlayer({ day, selectedVideoIndex, onNext, onPrevious, onVideoSelect }) {
  const videoRef = useRef(null);
  const [useIframeFallback, setUseIframeFallback] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const selectedVideo = day.videos[selectedVideoIndex];
  const source = getDriveFileSrc(selectedVideo.link);
  const previewSrc = getDrivePreviewSrc(selectedVideo.link);

  useEffect(() => {
    setUseIframeFallback(false);
    setVideoError(false);
  }, [selectedVideo.link]);

  const skipBy = (seconds) => {
    const player = videoRef.current;
    if (!player) return;
    const nextTime = Math.max(0, Math.min(player.duration || Infinity, player.currentTime + seconds));
    player.currentTime = nextTime;
    player.play().catch(() => { });
  };

  return (
    <section className="player-card">
      <div className="video-frame">
        {useIframeFallback ? (
          <iframe
            src={previewSrc}
            title={selectedVideo.title}
            allow="autoplay; fullscreen"
            sandbox="allow-scripts allow-same-origin allow-presentation"
          />
        ) : (
          <>
            <video
              ref={videoRef}
              controls
              playsInline
              controlsList="nofullscreen nodownload noremoteplayback"
              preload="metadata"
              src={source}
              title={selectedVideo.title}
              onError={() => {
                setVideoError(true);
                setUseIframeFallback(true);
              }}
            />
            {videoError && (
              <div className="video-error">
                <p>Unable to load the direct video source.</p>
                <p>Using preview mode instead. If this still fails, the file may require Google Drive access.</p>
              </div>
            )}
          </>
        )}
      </div>

      <div className="video-details">
        <p className="video-title">{selectedVideo.title}</p>
      </div>

      <div className="player-footer">
        <button onClick={onPrevious}>Back</button>
        <span>{selectedVideoIndex + 1} / {day.videos.length}</span>
        <button onClick={onNext}>Next</button>
      </div>
    </section>
  );
}

export default VideoPlayer;
