import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Howl } from 'howler'

// 歌曲接口定义
export interface Song {
  id: string
  title: string
  artist: string
  album: string
  cover: string
  src: string
  duration: number
  tags?: string[]
}

// 播放模式枚举
export enum PlayMode {
  SEQUENCE = 'sequence', // 顺序播放
  RANDOM = 'random',     // 随机播放
  REPEAT = 'repeat',     // 单曲循环
  REPEAT_ALL = 'repeat-all' // 列表循环
}

export const useMusicStore = defineStore('music', () => {
  // 状态变量
  const currentSong = ref<Song | null>(null)
  const playlist = ref<Song[]>([])
  const isPlaying = ref(false)
  const volume = ref(0.8)
  const currentTime = ref(0)
  const duration = ref(0)
  const playMode = ref(PlayMode.SEQUENCE)
  const currentIndex = ref(0)
  
  // 音频实例
  let howl: Howl | null = null
  let updateTimer: ReturnType<typeof setInterval> | null = null

  // 计算属性
  const hasPlaylist = computed(() => playlist.value.length > 0)
  const canPlayPrevious = computed(() => currentIndex.value > 0 || playMode.value === PlayMode.REPEAT_ALL)
  const canPlayNext = computed(() => currentIndex.value < playlist.value.length - 1 || playMode.value === PlayMode.REPEAT_ALL)
  const progress = computed(() => duration.value > 0 ? (currentTime.value / duration.value) * 100 : 0)

  // 初始化华晨宇演示歌曲列表
  const initPlaylist = () => {
    playlist.value = [
      {
        id: '1',
        title: '永不熄灭的火焰',
        artist: '华晨宇',
        album: '量变临界点',
        cover: 'http://p2.music.126.net/l3nW2v_OJAr_V-qp1WLcMA==/109951170359887518.jpg?param=300x300',
        src: 'http://music.163.com/song/media/outer/url?id=2149854703.mp3',
        duration: 246,
        tags: ['摇滚', '流行']
      },
      {
        id: '2', 
        title: '不重逢',
        artist: '华晨宇',
        album: '量变临界点',
        cover: 'http://p1.music.126.net/Dz-vO_8bpeb-58AUtQON0Q==/109951170340533586.jpg?param=300x300',
        src: 'http://music.163.com/song/media/outer/url?id=2662183062.mp3',
        duration: 223,
        tags: ['摇滚', '流行']
      },
      {
        id: '3',
        title: '忒修斯的船',
        artist: '华晨宇',
        album: '量变临界点',
        cover: 'http://p2.music.126.net/Dz-vO_8bpeb-58AUtQON0Q==/109951170340533586.jpg?param=300x300',
        src: 'http://music.163.com/song/media/outer/url?id=2662185583.mp3',
        duration: 289,
        tags: ['流行', '原创']  
      },
      {
        id: '4',
        title: '新世界',
        artist: '华晨宇',
        album: '新世界',
        cover: 'http://p2.music.126.net/zzmIyNZouayOK6jJwYoiBg==/109951169832199759.jpg?param=300x300',
        src: 'http://music.163.com/song/media/outer/url?id=1434057772.mp3',
        duration: 246,
        tags: ['流行', '原创']
      }
    ]
    
    if (playlist.value.length > 0) {
      currentSong.value = playlist.value[0]
      currentIndex.value = 0
    }
  }

  // 播放歌曲
  const playSong = (song?: Song, index?: number) => {
    if (song) {
      currentSong.value = song
      currentIndex.value = index ?? playlist.value.findIndex(s => s.id === song.id)
    }
    
    if (!currentSong.value) return

    // 停止当前播放
    if (howl) {
      howl.unload()
    }

    // 创建新的音频实例
    howl = new Howl({
      src: [currentSong.value.src],
      html5: true,
      volume: volume.value,
      onload: () => {
        duration.value = howl?.duration() || 0
      },
      onplay: () => {
        isPlaying.value = true
        startUpdateTimer()
      },
      onpause: () => {
        isPlaying.value = false
        stopUpdateTimer()
      },
      onend: () => {
        isPlaying.value = false
        stopUpdateTimer()
        handleSongEnd()
      },
      onloaderror: (id: number, error: any) => {
        console.error('音频播放错误:', error)
        isPlaying.value = false
      }
    })

    howl.play()
  }

  // 暂停/继续播放
  const togglePlay = () => {
    if (!howl) return

    if (isPlaying.value) {
      howl.pause()
    } else {
      howl.play()
    }
  }

  // 停止播放
  const stop = () => {
    if (howl) {
      howl.stop()
      isPlaying.value = false
      currentTime.value = 0
      stopUpdateTimer()
    }
  }

  // 跳转到指定位置
  const seekTo = (time: number) => {
    if (howl && duration.value > 0) {
      const seekTime = Math.max(0, Math.min(time, duration.value))
      howl.seek(seekTime)
      currentTime.value = seekTime
    }
  }

  // 设置音量
  const setVolume = (vol: number | null) => {
    if (vol === null) return
    volume.value = Math.max(0, Math.min(1, vol))
    if (howl) {
      howl.volume(volume.value)
    }
  }

  // 上一首
  const previousSong = () => {
    if (!hasPlaylist.value) return

    let newIndex: number
    
    if (playMode.value === PlayMode.RANDOM) {
      newIndex = Math.floor(Math.random() * playlist.value.length)
    } else if (playMode.value === PlayMode.REPEAT) {
      // 单曲循环时，重新播放当前歌曲
      seekTo(0)
      if (!isPlaying.value) togglePlay()
      return
    } else {
      newIndex = currentIndex.value - 1
      if (newIndex < 0) {
        newIndex = playMode.value === PlayMode.REPEAT_ALL ? playlist.value.length - 1 : 0
      }
    }

    playSong(playlist.value[newIndex], newIndex)
  }

  // 下一首
  const nextSong = () => {
    if (!hasPlaylist.value) return

    let newIndex: number
    
    if (playMode.value === PlayMode.RANDOM) {
      newIndex = Math.floor(Math.random() * playlist.value.length)
    } else if (playMode.value === PlayMode.REPEAT) {
      // 单曲循环时，重新播放当前歌曲
      seekTo(0)
      if (!isPlaying.value) togglePlay()
      return
    } else {
      newIndex = currentIndex.value + 1
      if (newIndex >= playlist.value.length) {
        newIndex = playMode.value === PlayMode.REPEAT_ALL ? 0 : playlist.value.length - 1
      }
    }

    playSong(playlist.value[newIndex], newIndex)
  }

  // 处理歌曲结束
  const handleSongEnd = () => {
    if (playMode.value === PlayMode.REPEAT) {
      // 单曲循环
      seekTo(0)
      togglePlay()
    } else {
      // 自动播放下一首
      nextSong()
    }
  }

  // 切换播放模式
  const togglePlayMode = () => {
    const modes = Object.values(PlayMode)
    const currentModeIndex = modes.indexOf(playMode.value)
    const nextModeIndex = (currentModeIndex + 1) % modes.length
    playMode.value = modes[nextModeIndex]
  }

  // 更新播放时间
  const startUpdateTimer = () => {
    stopUpdateTimer()
    updateTimer = setInterval(() => {
      if (howl && isPlaying.value) {
        currentTime.value = howl.seek() as number
      }
    }, 1000)
  }

  const stopUpdateTimer = () => {
    if (updateTimer) {
      clearInterval(updateTimer)
      updateTimer = null
    }
  }

  // 格式化时间
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // 添加歌曲到播放列表
  const addToPlaylist = (song: Song) => {
    if (!playlist.value.find(s => s.id === song.id)) {
      playlist.value.push(song)
    }
  }

  // 从播放列表移除歌曲
  const removeFromPlaylist = (songId: string) => {
    const index = playlist.value.findIndex(s => s.id === songId)
    if (index > -1) {
      playlist.value.splice(index, 1)
      if (currentIndex.value >= index && currentIndex.value > 0) {
        currentIndex.value--
      }
    }
  }

  return {
    // 状态
    currentSong,
    playlist,
    isPlaying,
    volume,
    currentTime,
    duration,
    playMode,
    currentIndex,
    
    // 计算属性
    hasPlaylist,
    canPlayPrevious,
    canPlayNext,
    progress,
    
    // 方法
    initPlaylist,
    playSong,
    togglePlay,
    stop,
    seekTo,
    setVolume,
    previousSong,
    nextSong,
    togglePlayMode,
    formatTime,
    addToPlaylist,
    removeFromPlaylist
  }
})