'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Play, Pause, Volume2 } from 'lucide-react'

interface TTSButtonProps {
  content: string
}

export function TTSButton({ content }: TTSButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [currentIndex, setCurrentIndex] = useState(0)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const synthRef = useRef<typeof window.speechSynthesis | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis
    }
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel()
      }
    }
  }, [])

  const stripHtml = (html: string) => {
    const tmp = document.createElement('DIV')
    tmp.innerHTML = html
    return tmp.textContent || tmp.innerText || ''
  }

  const handlePlayPause = () => {
    if (!synthRef.current) return

    if (isPlaying) {
      synthRef.current.pause()
      setIsPlaying(false)
    } else {
      if (synthRef.current.paused) {
        synthRef.current.resume()
      } else {
        const text = stripHtml(content)
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.rate = speed
        utterance.onend = () => {
          setIsPlaying(false)
          setCurrentIndex(0)
        }
        utterance.onerror = () => {
          setIsPlaying(false)
        }
        utteranceRef.current = utterance
        synthRef.current.speak(utterance)
      }
      setIsPlaying(true)
    }
  }

  const handleStop = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsPlaying(false)
      setCurrentIndex(0)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={handlePlayPause}
        disabled={!synthRef.current}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 mr-2" />
        ) : (
          <Play className="h-4 w-4 mr-2" />
        )}
        {isPlaying ? 'Pause' : 'Listen'}
      </Button>
      {isPlaying && (
        <>
          <Button variant="ghost" size="sm" onClick={handleStop}>
            Stop
          </Button>
          <div className="flex items-center gap-2">
            <Volume2 className="h-4 w-4" />
            <select
              className="rounded-md border border-input bg-background px-2 py-1 text-xs"
              value={speed}
              onChange={(e) => {
                const newSpeed = parseFloat(e.target.value)
                setSpeed(newSpeed)
                if (utteranceRef.current && synthRef.current) {
                  synthRef.current.cancel()
                  const text = stripHtml(content)
                  const utterance = new SpeechSynthesisUtterance(text)
                  utterance.rate = newSpeed
                  utteranceRef.current = utterance
                  synthRef.current.speak(utterance)
                }
              }}
            >
              <option value="0.5">0.5x</option>
              <option value="0.75">0.75x</option>
              <option value="1">1x</option>
              <option value="1.25">1.25x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2x</option>
            </select>
          </div>
        </>
      )}
    </div>
  )
}
