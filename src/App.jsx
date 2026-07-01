import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import VideoPlayer from './components/VideoPlayer';
import { daysData } from './data';

function App() {
  const days = useMemo(() => daysData, []);
  const [activeDay, setActiveDay] = useState(1);
  const [openDay, setOpenDay] = useState(1);
  const [openResourcesDay, setOpenResourcesDay] = useState(null);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);

  const activeDayData = days.find((day) => day.id === activeDay) ?? days[0];

  const handleDaySelect = (dayId) => {
    setOpenDay((currentOpen) => (currentOpen === dayId ? null : dayId));
  };

  const handleVideoSelect = (dayId, videoIndex) => {
    setActiveDay(dayId);
    setSelectedVideoIndex(videoIndex);
    setOpenDay(dayId);
  };

  const handleResourceToggle = (dayId) => {
    setOpenResourcesDay((current) => (current === dayId ? null : dayId));
  };

  const handleNextVideo = () => {
    setSelectedVideoIndex((current) => (current + 1) % activeDayData.videos.length);
  };

  const handlePreviousVideo = () => {
    setSelectedVideoIndex((current) =>
      current === 0 ? activeDayData.videos.length - 1 : current - 1
    );
  };

  return (
    <div className="app-shell">
      <Sidebar
        days={days}
        openDay={openDay}
        openResourcesDay={openResourcesDay}
        activeDay={activeDay}
        onDaySelect={handleDaySelect}
        onVideoSelect={handleVideoSelect}
        onResourceToggle={handleResourceToggle}
        selectedVideoIndex={selectedVideoIndex}
      />
      <main className="content-panel">
        <VideoPlayer
          day={activeDayData}
          selectedVideoIndex={selectedVideoIndex}
          onNext={handleNextVideo}
          onPrevious={handlePreviousVideo}
          onVideoSelect={handleVideoSelect}
        />
      </main>
    </div>
  );
}

export default App;
