import React, { useContext } from 'react'
import { assets, songsData } from '../assets/assets'
import { PlayerContext } from '../context/PlayerContext'

const Player = () => {
  const {
    seekBg,
    seekBar,
    play,
    pause,
    isPlaying,
    track,
    time,
    playWithId,
    previous,
    next,
    seekSong
  } = useContext(PlayerContext)

  return (
    <div className="h-[10%] bg-black flex justify-between items-center px-4 text-white">
      <div className="hidden lg:flex items-center gap-4">
        <img className="w-12" src={track.image} alt="Previous" />
        <div className="">
          <p>{track.name}</p>
          <p>{track.desc.slice(0, 30)}...</p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 m-auto">
        <div className="flex gap-4">
          <img
            className="w-4 cursor-pointer hover:scale-110"
            src={assets.shuffle_icon}
            alt="Previous"
          />
          <img
            className="w-4 hover:scale-110
            cursor-pointer"
            onClick={previous}
            src={assets.prev_icon}
            alt="Previous"
          />
          <img
            className="w-4 hover:scale-110
            cursor-pointer"
            src={assets.play_icon}
            alt="Previous"
            hidden={isPlaying}
            onClick={isPlaying ? pause : play}
          />
          <img
            className="w-4 hover:scale-110
            cursor-pointer"
            src={assets.pause_icon}
            alt="Previous"
            hidden={!isPlaying}
            onClick={isPlaying ? pause : play}
          />
          <img
            className="w-4
            cursor-pointer hover:scale-110"
            onClick={next}
            src={assets.next_icon}
            alt="Previous"
          />
          <img
            className="w-4 hover:scale-110
            cursor-pointer"
            src={assets.loop_icon}
            alt="Previous"
          />
        </div>
        <div className="flex items-center gap-5">
          <p>
            {time.currentTime.minute.toString().padStart(2, '0')}:
            {time.currentTime.second.toString().padStart(2, '0')}
          </p>
          <div
            ref={seekBg}
            onClick={seekSong}
            className="w-[60vw] max-w-125 bg-gray-300 rounded-full cursor-pointer"
          >
            <hr
              ref={seekBar}
              className="h-1 border-none w-0 bg-green-800 rounded-full"
            ></hr>
          </div>
          <p>
            {time.totalTime.minute.toString().padStart(2, '0')}:
            {time.totalTime.second.toString().padStart(2, '0')}
          </p>
        </div>
      </div>
      <div className="hidden lg:flex items-center gap-2 opacity-75">
        <img className="w-4 cursor-pointer" src={assets.play_icon} />
        <img className="w-4 cursor-pointer" src={assets.mic_icon} />
        <img className="w-4 cursor-pointer" src={assets.queue_icon} />
        <img className="w-4 cursor-pointer" src={assets.speaker_icon} />
        <img className="w-4 cursor-pointer" src={assets.volume_icon} />
        <div className="w-20 bg-slate-50 h1 rounded "> </div>
        <img className="w-4 cursor-pointer" src={assets.mini_player_icon} />
        <img className="w-4 cursor-pointer" src={assets.zoom_icon} />
      </div>
    </div>
  )
}

export default Player
