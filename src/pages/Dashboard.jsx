import AiReplies from "../assets/AiReplies.png";
import AiRepliesChart from "../assets/AIRepliesChart.png";
import Conversation from "../assets/Conversation.png";
import ConversationChart from "../assets/ConversationChart.png";
import MainChart from "../assets/MainChart.png";
import ManualReplies from "../assets/ManualReplies.png";
import ManualRepliesChart from "../assets/ManualRepliesChart.png";
import TotalUsers from "../assets/TotalUsers.png";
import TotalUsersChart from "../assets/TotalUsersChart.png";
import TrendingUp from "../assets/TrendingUp.png";
import TrendingDown from "../assets/TrendingDown.png";

import InstagramIcon from "../assets/instagram.png";
import TelegramIcon from "../assets/telegram.png";
import FacebookIcon from "../assets/facebook.png";
import YoutubeIcon from "../assets/youtube.png";

const stats = [
  {
    title: "Total users",
    value: "9 890",
    icon: TotalUsers,
    chart: TotalUsersChart,
    iconBg: "bg-[#E8F6ED]",
    trend: "+12.2%",
    trendIcon: TrendingUp,
    trendBg: "bg-[#16A34A1A]",
    trendColor: "text-green-600",
  },
  {
    title: "AI replies",
    value: "8 205",
    icon: AiReplies,
    chart: AiRepliesChart,
    iconBg: "bg-[#F3E8FF]",
    trend: "+12.2%",
    trendIcon: TrendingUp,
    trendBg: "bg-[#16A34A1A]",
    trendColor: "text-green-600",
  },
  {
    title: "Manual replies",
    value: "1 120",
    icon: ManualReplies,
    chart: ManualRepliesChart,
    iconBg: "bg-[#E5F2FF]",
    trend: "-2.2%",
    trendIcon: TrendingDown,
    trendBg: "bg-[#E034341A]",
    trendColor: "text-red-500",
  },
  {
    title: "Conversion",
    value: "4.8%",
    icon: Conversation,
    chart: ConversationChart,
    iconBg: "bg-[#E5821B1A]",
    trend: "-2.2%",
    trendIcon: TrendingDown,
    trendBg: "bg-[#E034341A]",
    trendColor: "text-red-500",
  },
];

const aiVsHuman = [
  { date: "22.01", ai: 65, human: 35 },
  { date: "23.01", ai: 90, human: 10 },
  { date: "24.01", ai: 40, human: 60 },
  { date: "25.01", ai: 85, human: 15 },
  { date: "26.01", ai: 70, human: 30 },
  { date: "27.01", ai: 85, human: 15 },
  { date: "28.01", ai: 53, human: 47 },
];

const platforms = [
  {
    name: "Instagram",
    subscribers: "12 172",
    icon: InstagramIcon,
    color: "#C800D7",
    progress: 220,
  },
  {
    name: "Telegram",
    subscribers: "12 172",
    icon: TelegramIcon,
    color: "#2AABEE",
    progress: 200,
  },
  {
    name: "Facebook",
    subscribers: "12 172",
    icon: FacebookIcon,
    color: "#0866FF",
    progress: 210,
  },
  {
    name: "YouTube",
    subscribers: "12 172",
    icon: YoutubeIcon,
    color: "#F11210",
    progress: 230,
  },
];

export default function Dashboard() {
  const progressPercent = 85;

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">
      <div className="bg-white rounded-xl px-5 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Bosh sahifa</h1>
        <div className="flex items-center gap-3">
          <input type="date" className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#64748B] outline-none" />
          <input type="date" className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#64748B] outline-none" />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((item) => (
          <div key={item.title} className="bg-white rounded-xl p-4 flex justify-between">
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-sm text-slate-500">{item.title}</p>
                <p className="text-2xl font-semibold mt-1">{item.value}</p>
              </div>
              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs w-fit ${item.trendBg} ${item.trendColor}`}>
                <img src={item.trendIcon} className="w-3 h-3" />
                {item.trend}
              </div>
            </div>

            <div className="flex flex-col items-end gap-3">
              <div className={`w-10 h-10 ${item.iconBg} rounded-lg flex items-center justify-center`}>
                <img src={item.icon} className="w-5 h-5" />
              </div>
              <img src={item.chart} className="w-[110px]" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-xl p-5">
          <div className="flex justify-between items-center">
            <h2 className="text-[20px] font-bold text-[#64748B]">Incoming Conversations</h2>
            <span className="text-sm text-[#64748B] font-medium">January 27, 2026</span>
          </div>
          <div className="mt-6 relative h-[320px]">
            <svg viewBox="0 0 900 300" className="w-full h-full">
              {[...Array(6)].map((_, i) => (
                <line key={i} x1="40" y1={40 + i * 40} x2="860" y2={40 + i * 40} stroke="#E2E8F0" strokeDasharray="4 4" />
              ))}
              {[...Array(21)].map((_, i) => (
                <line key={i} x1={40 + i * 40} y1="40" x2={40 + i * 40} y2="260" stroke="#E2E8F0" strokeDasharray="4 4" />
              ))}
            </svg>
            <img src={MainChart} className="absolute bottom-10 left-10 w-[846px]" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-[20px] font-bold text-[#64748B]">AI vs Human handling</h2>
            <div className="mt-6 flex items-end gap-9 h-52">
              {aiVsHuman.map((item) => (
                <div key={item.date} className="flex flex-col items-center w-8">
                  <div className="flex flex-col justify-end h-44 w-full">
                    <div className="bg-[#FDBA74] rounded-t-md" style={{ height: `${item.human}%` }} />
                    <div className="bg-[#0081FB] rounded-b-md" style={{ height: `${item.ai}%` }} />
                  </div>
                  <span className="mt-2 text-xs text-slate-400">{item.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 bg-slate-50 rounded-xl p-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500">Average First Response Time</p>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-md">-12s</span>
            </div>
            <p className="text-xl font-semibold mt-1">1m 42s</p>
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>Target: 2m</span>
              <span>{progressPercent}% Optimal</span>
            </div>
            <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-5">
        <h2 className="text-lg font-semibold mb-4">Platform activity</h2>
        <div className="grid grid-cols-4 gap-4">
          {platforms.map((item) => (
            <div key={item.name} className="flex items-center justify-between bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center"
                  style={{ background: `conic-gradient(${item.color} ${item.progress}deg, #E5E7EB 0deg)` }}
                >
                  <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
                    <img src={item.icon} className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.subscribers} subscriber</p>
                </div>
              </div>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-md">+12.2%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
