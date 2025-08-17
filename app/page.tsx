"use client"
import { useState, useEffect } from "react"
import { MessageCircle, Camera, Phone, X } from "lucide-react"

const networkingLinks = [
  {
    name: "Telegram",
    icon: MessageCircle,
    url: "https://t.me/AB_portfol1o",
    color: "bg-blue-500",
    preview: "Yangi xabar",
  },
  {
    name: "Instagram",
    icon: Camera,
    url: "https://instagram.com/abd4lboriy",
    color: "bg-gradient-to-br from-purple-500 to-pink-500",
    preview: "Yangi story",
  },
  {
    name: "Phone",
    icon: Phone,
    url: "tel:+998979905006",
    color: "bg-green-500",
    preview: "Qo'ng'iroq",
  },
    {
    name: "X",
    icon: X, 
    url: "https://x.com/abd4lboriy", 
    color: "bg-black",
    preview: "X (Twitter)",
  },
]

export default function NetworkingPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState("")
  const [currentDate, setCurrentDate] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleTimeString("uz-UZ", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      )
      setCurrentDate(
        now.toLocaleDateString("uz-UZ", {
          weekday: "long",
          month: "long",
          day: "numeric",
        }),
      )
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleSwipeUp = () => {
    setIsOpen(true)
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Status bar */}
        <div className="flex justify-between items-center px-6 pt-4 text-white text-sm font-medium">
          <span>{currentTime}</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-2 border border-white rounded-sm">
              <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
            </div>
            <span className="text-xs">100%</span>
          </div>
        </div>

        {/* Lock screen time display */}
        <div className="flex-1 flex flex-col justify-center items-center px-6">
          <div className="text-center mb-12">
            <div className="text-7xl font-thin text-white mb-2 tracking-tight">{currentTime}</div>
            <div className="text-lg text-white/80 font-medium">{currentDate}</div>
          </div>

          <div className="w-full max-w-sm space-y-3 mb-8">
            {networkingLinks.slice(0, 3).map((link, index) => {
              const IconComponent = link.icon
              return (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20"
                  onClick={() => window.open(link.url, "_blank")}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${link.color} flex items-center justify-center`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-medium text-sm">{link.name}</div>
                      <div className="text-white/70 text-xs">{link.preview}</div>
                    </div>
                    <div className="text-white/50 text-xs">hozir</div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col items-center cursor-pointer" onClick={handleSwipeUp}>
            <div className="text-white/60 text-sm mb-2">Yuqoriga surish</div>
            <div className="w-32 h-1 bg-white/40 rounded-full"></div>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 bottom-0 transition-transform duration-500 ease-out z-50 ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-black/80 backdrop-blur-3xl rounded-t-3xl border-t border-white/10">
          {/* Handle */}
          <div className="flex justify-center pt-2 pb-4">
            <div className="w-10 h-1 bg-white/40 rounded-full cursor-pointer" onClick={() => setIsOpen(false)} />
          </div>

          {/* Content */}
          <div className="px-6 pb-8">
            <h2 className="text-xl font-semibold text-white mb-6 text-center">Networking</h2>

            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
              {networkingLinks.map((link, index) => {
                const IconComponent = link.icon
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-200 active:scale-95"
                  >
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-xl ${link.color} flex items-center justify-center mb-2`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-white text-sm font-medium">{link.name}</span>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsOpen(false)} />}
    </div>
  )
}
