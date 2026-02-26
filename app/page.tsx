'use client'

import React, { useState } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table'
import {
  Loader2, ChevronRight, Menu, X, User, Lock, Mail, Shield, Hash,
  ArrowLeft, Search
} from 'lucide-react'
import { FiUserPlus, FiSearch, FiTarget, FiBarChart2, FiActivity, FiShield, FiAlertTriangle } from 'react-icons/fi'
import { GiCrossedSwords, GiCricketBat } from 'react-icons/gi'

// ---- AGENT IDS ----
const AGENT_PLAYER_COMPARISON = '69a0816fc9337a58e0536715'
const AGENT_PLAYING_XI = '69a0816f3d02513103740066'
const AGENT_TOSS_DECISION = '69a0816f5fbdce87bf6e7354'
const AGENT_MATCH_INTELLIGENCE = '69a081703d02513103740068'
const AGENT_SCENARIO_SIMULATION = '69a081709bccfa077df996f3'
const AGENT_OPPOSITION_BLUEPRINT = '69a081709bccfa077df996f5'
const AGENT_RISK_WORKLOAD = '69a0817020f2d8662ce27ae4'

// ---- THEME VARS ----
const THEME_VARS: React.CSSProperties & Record<string, string> = {
  '--background': '20 30% 4%',
  '--foreground': '35 20% 90%',
  '--card': '20 25% 7%',
  '--card-foreground': '35 20% 90%',
  '--popover': '20 25% 10%',
  '--popover-foreground': '35 20% 90%',
  '--primary': '35 20% 90%',
  '--primary-foreground': '20 30% 8%',
  '--secondary': '20 20% 12%',
  '--secondary-foreground': '35 20% 90%',
  '--accent': '36 60% 31%',
  '--accent-foreground': '35 20% 95%',
  '--destructive': '0 63% 31%',
  '--destructive-foreground': '0 0% 98%',
  '--muted': '20 18% 15%',
  '--muted-foreground': '35 15% 55%',
  '--border': '20 18% 16%',
  '--input': '20 20% 20%',
  '--ring': '36 60% 31%',
  '--radius': '0.5rem',
} as React.CSSProperties & Record<string, string>

// ---- TYPES ----
type ScreenType =
  | 'home' | 'playerLogin' | 'coachLogin'
  | 'playerDashboard' | 'coachDashboard'
  | 'addPlayer' | 'findPlayer'
  | 'playerComparison' | 'playingXI' | 'tossDecision'
  | 'matchIntelligence' | 'scenarioSimulation'
  | 'oppositionBlueprint' | 'riskWorkload'

interface PlayerData {
  id: string
  name: string
  age: number
  nationality: string
  state: string
  league: string
  team: string
  teamsPlayedFor: string
  role: 'Batsman' | 'Bowler' | 'All-Rounder'
  formats: string[]
  runs?: number
  average?: number
  strikeRate?: number
  centuries?: number
  fifties?: number
  highScore?: number
  wickets?: number
  bowlingAverage?: number
  economy?: number
  bestBowling?: string
  catches?: number
  matches: number
  isCaptain: boolean
  matchesCaptained?: number
  matchesWon?: number
  riskFactor: number
  last5Scores: string
  impactPercentage: number
}

// ---- DUMMY PLAYERS ----
const DEFAULT_PLAYERS: PlayerData[] = [
  { id: '1', name: 'Virat Kohli', age: 35, nationality: 'India', state: 'Delhi', league: 'IPL', team: 'India', teamsPlayedFor: 'RCB, Delhi', role: 'Batsman', formats: ['ODI', 'Test', 'T20'], runs: 13906, average: 57.32, strikeRate: 93.25, centuries: 50, fifties: 72, highScore: 254, catches: 120, matches: 274, isCaptain: true, matchesCaptained: 95, matchesWon: 65, riskFactor: 3, last5Scores: '82, 45, 12, 117, 56', impactPercentage: 92 },
  { id: '2', name: 'Steve Smith', age: 34, nationality: 'Australia', state: 'NSW', league: 'BBL', team: 'Australia', teamsPlayedFor: 'RR, DC', role: 'Batsman', formats: ['ODI', 'Test', 'T20'], runs: 9138, average: 58.61, strikeRate: 86.50, centuries: 32, fifties: 40, highScore: 239, catches: 140, matches: 180, isCaptain: true, matchesCaptained: 34, matchesWon: 22, riskFactor: 2, last5Scores: '71, 130, 44, 28, 95', impactPercentage: 88 },
  { id: '3', name: 'Joe Root', age: 33, nationality: 'England', state: 'Yorkshire', league: 'County', team: 'England', teamsPlayedFor: 'Yorkshire', role: 'Batsman', formats: ['ODI', 'Test', 'T20'], runs: 11416, average: 50.07, strikeRate: 87.10, centuries: 30, fifties: 63, highScore: 228, catches: 170, matches: 220, isCaptain: true, matchesCaptained: 64, matchesWon: 27, riskFactor: 2, last5Scores: '55, 0, 122, 84, 37', impactPercentage: 85 },
  { id: '4', name: 'Jasprit Bumrah', age: 30, nationality: 'India', state: 'Gujarat', league: 'IPL', team: 'India', teamsPlayedFor: 'MI', role: 'Bowler', formats: ['ODI', 'Test', 'T20'], wickets: 352, bowlingAverage: 21.33, economy: 4.52, bestBowling: '6/27', catches: 15, matches: 150, isCaptain: false, riskFactor: 6, last5Scores: '3/42, 2/18, 4/33, 1/55, 5/21', impactPercentage: 90 },
  { id: '5', name: 'Pat Cummins', age: 31, nationality: 'Australia', state: 'NSW', league: 'BBL', team: 'Australia', teamsPlayedFor: 'KKR, DC', role: 'Bowler', formats: ['ODI', 'Test', 'T20'], wickets: 310, bowlingAverage: 22.05, economy: 4.88, bestBowling: '5/28', catches: 25, matches: 145, isCaptain: true, matchesCaptained: 25, matchesWon: 18, riskFactor: 5, last5Scores: '2/35, 3/40, 1/22, 4/31, 2/48', impactPercentage: 86 },
  { id: '6', name: 'Ben Stokes', age: 33, nationality: 'England', state: 'Durham', league: 'IPL', team: 'England', teamsPlayedFor: 'RR, CSK', role: 'All-Rounder', formats: ['ODI', 'Test', 'T20'], runs: 6120, average: 36.78, strikeRate: 95.40, centuries: 12, fifties: 28, highScore: 182, wickets: 195, bowlingAverage: 32.55, economy: 5.68, bestBowling: '6/22', catches: 85, matches: 195, isCaptain: true, matchesCaptained: 40, matchesWon: 28, riskFactor: 7, last5Scores: '45*, 2/30, 78, 1/44, 22', impactPercentage: 89 },
  { id: '7', name: 'Rashid Khan', age: 26, nationality: 'Afghanistan', state: 'Nangarhar', league: 'IPL', team: 'Afghanistan', teamsPlayedFor: 'SRH, GT', role: 'Bowler', formats: ['ODI', 'Test', 'T20'], wickets: 480, bowlingAverage: 18.90, economy: 6.25, bestBowling: '7/18', catches: 30, matches: 260, isCaptain: true, matchesCaptained: 45, matchesWon: 25, riskFactor: 3, last5Scores: '3/18, 2/24, 4/12, 1/30, 3/22', impactPercentage: 91 },
  { id: '8', name: 'Shakib Al Hasan', age: 37, nationality: 'Bangladesh', state: 'Khulna', league: 'BPL', team: 'Bangladesh', teamsPlayedFor: 'KKR, SRH', role: 'All-Rounder', formats: ['ODI', 'Test', 'T20'], runs: 7540, average: 37.00, strikeRate: 80.50, centuries: 9, fifties: 55, highScore: 217, wickets: 440, bowlingAverage: 29.50, economy: 4.30, bestBowling: '5/29', catches: 60, matches: 240, isCaptain: true, matchesCaptained: 50, matchesWon: 20, riskFactor: 5, last5Scores: '35, 2/40, 68, 3/25, 12', impactPercentage: 82 },
  { id: '9', name: 'Kane Williamson', age: 34, nationality: 'New Zealand', state: 'Tauranga', league: 'IPL', team: 'New Zealand', teamsPlayedFor: 'SRH, GT', role: 'Batsman', formats: ['ODI', 'Test', 'T20'], runs: 8010, average: 54.31, strikeRate: 81.20, centuries: 25, fifties: 38, highScore: 251, catches: 65, matches: 165, isCaptain: true, matchesCaptained: 55, matchesWon: 33, riskFactor: 2, last5Scores: '90, 42, 8, 132, 51', impactPercentage: 84 },
  { id: '10', name: 'Kagiso Rabada', age: 29, nationality: 'South Africa', state: 'Johannesburg', league: 'IPL', team: 'South Africa', teamsPlayedFor: 'DC, PBKS, GT', role: 'Bowler', formats: ['ODI', 'Test', 'T20'], wickets: 295, bowlingAverage: 23.15, economy: 5.20, bestBowling: '5/25', catches: 10, matches: 130, isCaptain: false, riskFactor: 5, last5Scores: '3/38, 1/52, 4/22, 2/35, 3/41', impactPercentage: 87 },
]

// ---- AGENT INFO ----
const AGENTS_INFO = [
  { id: AGENT_PLAYER_COMPARISON, name: 'AI Player Comparison', purpose: 'Side-by-side player analysis with tactical recommendations' },
  { id: AGENT_PLAYING_XI, name: 'AI Playing XI', purpose: 'Generate optimal Playing XI based on conditions' },
  { id: AGENT_TOSS_DECISION, name: 'Toss Decision', purpose: 'Win probability analysis for bat/bowl first' },
  { id: AGENT_MATCH_INTELLIGENCE, name: 'Match Intelligence', purpose: 'Pitch and venue intelligence with scoring trends' },
  { id: AGENT_SCENARIO_SIMULATION, name: 'Scenario Simulation', purpose: 'In-match scenario modeling and strategy' },
  { id: AGENT_OPPOSITION_BLUEPRINT, name: 'Opposition Blueprint', purpose: 'Opponent weakness analysis and tactical plans' },
  { id: AGENT_RISK_WORKLOAD, name: 'Risk & Workload', purpose: 'Player injury risk and workload management' },
]

// ---- PARSE AGENT RESPONSE ----
const parseAgentResponse = (rawResponse: any) => {
  try {
    const responseData = rawResponse?.response
    if (!responseData) return null
    let result = responseData.result
    if (typeof result === 'string') {
      try { result = JSON.parse(result) } catch { /* keep as string */ }
    }
    if (typeof result === 'object' && result !== null) {
      for (const key of Object.keys(result)) {
        if (typeof result[key] === 'string') {
          try {
            const parsed = JSON.parse(result[key])
            if (typeof parsed === 'object') result[key] = parsed
          } catch { /* keep as string */ }
        }
      }
    }
    return result
  } catch { return null }
}

// ---- MARKDOWN RENDERER ----
function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">{part}</strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  )
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### ')) return <h4 key={i} className="font-serif font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## ')) return <h3 key={i} className="font-serif font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# ')) return <h2 key={i} className="font-serif font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm leading-relaxed">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line)) return <li key={i} className="ml-4 list-decimal text-sm leading-relaxed">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm leading-relaxed">{formatInline(line)}</p>
      })}
    </div>
  )
}

// ---- ERROR BOUNDARY ----
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button onClick={() => this.setState({ hasError: false, error: '' })} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// ---- SKELETON LOADER ----
function SkeletonLoader() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-24 w-full" />
    </div>
  )
}

// ---- BACK BUTTON ----
function BackButton({ onClick, label }: { onClick: () => void; label?: string }) {
  return (
    <Button variant="ghost" onClick={onClick} className="mb-4 text-muted-foreground hover:text-foreground">
      <ArrowLeft className="h-4 w-4 mr-2" />
      {label ?? 'Back'}
    </Button>
  )
}

// ---- SECTION CARD ----
function SectionPanel({ title, children, className }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <Card className={className}>
      {title && (
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg tracking-wide">{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent className={title ? '' : 'pt-6'}>{children}</CardContent>
    </Card>
  )
}

// ---- AGENT STATUS FOOTER ----
function AgentStatusFooter({ activeAgentId }: { activeAgentId: string | null }) {
  return (
    <Card className="mt-8">
      <CardHeader className="pb-2">
        <CardTitle className="font-serif text-sm tracking-wide">AI Agents Powering Criclytics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          {AGENTS_INFO.map((agent) => (
            <div key={agent.id} className="flex items-center gap-2 text-xs py-1">
              <div className={`h-2 w-2 rounded-full shrink-0 ${activeAgentId === agent.id ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground/40'}`} />
              <div className="min-w-0">
                <span className="font-medium truncate block">{agent.name}</span>
                <span className="text-muted-foreground truncate block">{agent.purpose}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// ---- HOME SCREEN ----
function HomeScreen({ onNavigate }: { onNavigate: (s: ScreenType) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-4">
      <div className="absolute top-6 right-6 z-10">
        <Button variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} className="text-foreground">
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        {menuOpen && (
          <Card className="absolute right-0 top-12 w-48 z-20">
            <CardContent className="p-2">
              {['Blog', 'Live Matches', 'About Us'].map((item) => (
                <button key={item} onClick={() => { alert(`${item} - Coming Soon`); setMenuOpen(false) }} className="w-full text-left px-3 py-2 text-sm rounded hover:bg-secondary transition-colors">
                  {item}
                </button>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      <div className="text-center max-w-2xl">
        <h1 className="font-serif text-6xl md:text-8xl tracking-widest font-bold mb-4" style={{ color: 'hsl(36 60% 31%)' }}>
          CRICLYTICS
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl mb-12 tracking-wider font-sans" style={{ letterSpacing: '0.15em' }}>
          AI-Powered Cricket Intelligence
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Card className="w-64 cursor-pointer hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-amber-900/10" onClick={() => onNavigate('playerLogin')}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: 'hsl(36 60% 31% / 0.15)' }}>
                <User className="h-8 w-8" style={{ color: 'hsl(36 60% 31%)' }} />
              </div>
              <h3 className="font-serif text-xl tracking-wide mb-1">Player</h3>
              <p className="text-muted-foreground text-sm">View your profile & stats</p>
            </CardContent>
          </Card>
          <Card className="w-64 cursor-pointer hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-amber-900/10" onClick={() => onNavigate('coachLogin')}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: 'hsl(36 60% 31% / 0.15)' }}>
                <Shield className="h-8 w-8" style={{ color: 'hsl(36 60% 31%)' }} />
              </div>
              <h3 className="font-serif text-xl tracking-wide mb-1">Coach</h3>
              <p className="text-muted-foreground text-sm">Access analytics tools</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ---- PLAYER LOGIN ----
function PlayerLoginScreen({ onNavigate }: { onNavigate: (s: ScreenType) => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
    if (username === 'player1' && password === 'cricket123') {
      onNavigate('playerDashboard')
    } else {
      setError('Invalid credentials. Use player1 / cricket123')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <BackButton onClick={() => onNavigate('home')} label="Home" />
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-serif text-2xl tracking-wide">Player Sign In</CardTitle>
            <CardDescription>Access your performance dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="p-user">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="p-user" className="pl-10" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-pass">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="p-pass" className="pl-10" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
          </CardContent>
          <CardFooter>
            <Button className="w-full" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleLogin}>
              Sign In
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

// ---- COACH LOGIN ----
function CoachLoginScreen({ onNavigate }: { onNavigate: (s: ScreenType) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
    if (email === 'coach@criclytics.com' && password === 'coach123' && code === '9999') {
      onNavigate('coachDashboard')
    } else {
      setError('Invalid credentials. Use coach@criclytics.com / coach123 / 9999')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <BackButton onClick={() => onNavigate('home')} label="Home" />
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-serif text-2xl tracking-wide">Coach Sign In</CardTitle>
            <CardDescription>Access the analytics platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="c-email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="c-email" className="pl-10" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-pass">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="c-pass" className="pl-10" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-code">Verification Code</Label>
              <div className="relative">
                <Hash className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="c-code" className="pl-10" placeholder="4-digit code" value={code} onChange={(e) => setCode(e.target.value)} />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
          </CardContent>
          <CardFooter>
            <Button className="w-full" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleLogin}>
              Verify & Sign In
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

// ---- PLAYER DASHBOARD ----
function PlayerDashboardScreen({ onNavigate }: { onNavigate: (s: ScreenType) => void }) {
  const player = DEFAULT_PLAYERS[0]
  const odiStats = { matches: 274, runs: 13906, avg: 57.32, sr: 93.25, centuries: 50, fifties: 72, hs: 254 }
  const testStats = { matches: 113, runs: 8848, avg: 48.03, sr: 55.46, centuries: 29, fifties: 30, hs: 254 }
  const t20Stats = { matches: 125, runs: 4008, avg: 52.73, sr: 137.96, centuries: 1, fifties: 37, hs: 122 }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('home')} label="Home" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className="md:col-span-1">
            <CardContent className="p-6 text-center">
              <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-serif font-bold" style={{ backgroundColor: 'hsl(36 60% 31% / 0.2)', color: 'hsl(36 60% 31%)' }}>
                VK
              </div>
              <h2 className="font-serif text-2xl tracking-wide mb-2">{player.name}</h2>
              <Badge style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}>{player.role}</Badge>
              <div className="mt-4 space-y-2 text-sm text-left">
                <div className="flex justify-between"><span className="text-muted-foreground">Team</span><span>{player.team}</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">Nationality</span><span>{player.nationality}</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">State</span><span>{player.state}</span></div>
              </div>
            </CardContent>
          </Card>

          <div className="md:col-span-2 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Matches', value: '274' },
                { label: 'Runs', value: '13,906' },
                { label: 'Impact', value: '92%' },
                { label: 'Form', value: 'Peak', isBadge: true },
              ].map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="p-4 text-center">
                    <p className="text-muted-foreground text-xs mb-1">{stat.label}</p>
                    {stat.isBadge ? (
                      <Badge className="text-sm" style={{ backgroundColor: 'hsl(120 40% 30%)', color: 'hsl(120 40% 90%)' }}>{stat.value}</Badge>
                    ) : (
                      <p className="font-serif text-2xl tracking-wide">{stat.value}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <Tabs defaultValue="odi">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="odi">ODI</TabsTrigger>
                <TabsTrigger value="test">Test</TabsTrigger>
                <TabsTrigger value="t20">T20</TabsTrigger>
              </TabsList>
              {[
                { key: 'odi', stats: odiStats },
                { key: 'test', stats: testStats },
                { key: 't20', stats: t20Stats },
              ].map(({ key, stats }) => (
                <TabsContent key={key} value={key}>
                  <Card>
                    <CardContent className="p-4">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Mat</TableHead><TableHead>Runs</TableHead><TableHead>Avg</TableHead><TableHead>SR</TableHead><TableHead>100s</TableHead><TableHead>50s</TableHead><TableHead>HS</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>{stats.matches}</TableCell><TableCell>{stats.runs}</TableCell><TableCell>{stats.avg}</TableCell><TableCell>{stats.sr}</TableCell><TableCell>{stats.centuries}</TableCell><TableCell>{stats.fifties}</TableCell><TableCell>{stats.hs}</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SectionPanel title="Phase Breakdown">
            <div className="grid grid-cols-3 gap-4">
              {[
                { phase: 'Powerplay', sr: '88.5', avg: '42.1', dots: '32%' },
                { phase: 'Middle', sr: '82.3', avg: '61.5', dots: '38%' },
                { phase: 'Death', sr: '142.8', avg: '35.7', dots: '18%' },
              ].map((p) => (
                <div key={p.phase} className="text-center space-y-2">
                  <p className="text-sm font-semibold" style={{ color: 'hsl(36 60% 31%)' }}>{p.phase}</p>
                  <div className="text-xs space-y-1">
                    <div className="flex justify-between"><span className="text-muted-foreground">SR</span><span>{p.sr}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Avg</span><span>{p.avg}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Dots</span><span>{p.dots}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </SectionPanel>

          <SectionPanel title="Conditions">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Home</span><span>62.4 avg</span></div>
                <Progress value={78} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Away</span><span>48.2 avg</span></div>
                <Progress value={60} className="h-2" />
              </div>
              <Separator />
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Chasing</span><span>64.1 avg</span></div>
                <Progress value={82} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Defending</span><span>50.5 avg</span></div>
                <Progress value={63} className="h-2" />
              </div>
            </div>
          </SectionPanel>
        </div>
      </div>
    </ScrollArea>
  )
}

// ---- COACH DASHBOARD ----
function CoachDashboardScreen({ onNavigate }: { onNavigate: (s: ScreenType) => void }) {
  const tools = [
    { screen: 'addPlayer' as ScreenType, icon: <FiUserPlus className="h-6 w-6" />, name: 'Add Player', desc: 'Register a new player to the roster' },
    { screen: 'findPlayer' as ScreenType, icon: <FiSearch className="h-6 w-6" />, name: 'Find / View Player', desc: 'Search and view player profiles' },
    { screen: 'playerComparison' as ScreenType, icon: <GiCrossedSwords className="h-6 w-6" />, name: 'AI Player Comparison', desc: 'Compare players across all metrics' },
    { screen: 'playingXI' as ScreenType, icon: <GiCricketBat className="h-6 w-6" />, name: 'AI Likely Playing XI', desc: 'Generate the optimal squad lineup' },
    { screen: 'tossDecision' as ScreenType, icon: <FiTarget className="h-6 w-6" />, name: 'Toss Decision Assistant', desc: 'Bat or bowl first probability analysis' },
    { screen: 'matchIntelligence' as ScreenType, icon: <FiBarChart2 className="h-6 w-6" />, name: 'Match Intelligence', desc: 'Pitch and venue intelligence report' },
    { screen: 'scenarioSimulation' as ScreenType, icon: <FiActivity className="h-6 w-6" />, name: 'Scenario Simulation', desc: 'Model in-match scenarios and strategies' },
    { screen: 'oppositionBlueprint' as ScreenType, icon: <FiShield className="h-6 w-6" />, name: 'Opposition Blueprint', desc: 'Analyze opponent weaknesses and tactics' },
    { screen: 'riskWorkload' as ScreenType, icon: <FiAlertTriangle className="h-6 w-6" />, name: 'Risk & Workload', desc: 'Manage injury risk and workload' },
  ]

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-muted-foreground text-sm">Dashboard</p>
          <h1 className="font-serif text-3xl tracking-wide">Coach Anderson</h1>
        </div>
        <Button variant="ghost" onClick={() => onNavigate('home')} className="text-muted-foreground">
          Sign Out
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <Card key={tool.name} className="cursor-pointer hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-amber-900/10 group" onClick={() => onNavigate(tool.screen)}>
            <CardContent className="p-6 flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'hsl(36 60% 31% / 0.15)', color: 'hsl(36 60% 31%)' }}>
                {tool.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-base tracking-wide mb-1">{tool.name}</h3>
                <p className="text-muted-foreground text-xs">{tool.desc}</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors shrink-0 mt-1" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// ---- ADD PLAYER SCREEN ----
function AddPlayerScreen({ onNavigate, onAddPlayer }: { onNavigate: (s: ScreenType) => void; onAddPlayer: (p: PlayerData) => void }) {
  const [form, setForm] = useState({
    name: '', age: '', nationality: '', state: '', league: '', team: '', teamsPlayedFor: '',
    role: '' as '' | 'Batsman' | 'Bowler' | 'All-Rounder',
    formats: [] as string[],
    runs: '', average: '', strikeRate: '', centuries: '', fifties: '', highScore: '',
    wickets: '', bowlingAverage: '', economy: '', bestBowling: '',
    catches: '', matches: '',
    isCaptain: false, matchesCaptained: '', matchesWon: '',
    riskFactor: [5], last5Scores: '', impactPercentage: '',
  })

  const updateField = (field: string, value: any) => setForm(prev => ({ ...prev, [field]: value }))
  const toggleFormat = (fmt: string) => {
    setForm(prev => ({
      ...prev,
      formats: prev.formats.includes(fmt) ? prev.formats.filter(f => f !== fmt) : [...prev.formats, fmt],
    }))
  }

  const handleSave = () => {
    if (!form.name || !form.role) { alert('Name and Role are required'); return }
    const player: PlayerData = {
      id: Date.now().toString(),
      name: form.name,
      age: parseInt(form.age) || 25,
      nationality: form.nationality || 'Unknown',
      state: form.state || 'Unknown',
      league: form.league || 'Unknown',
      team: form.team || 'Unknown',
      teamsPlayedFor: form.teamsPlayedFor,
      role: form.role,
      formats: form.formats,
      runs: parseInt(form.runs) || 0,
      average: parseFloat(form.average) || 0,
      strikeRate: parseFloat(form.strikeRate) || 0,
      centuries: parseInt(form.centuries) || 0,
      fifties: parseInt(form.fifties) || 0,
      highScore: parseInt(form.highScore) || 0,
      wickets: parseInt(form.wickets) || 0,
      bowlingAverage: parseFloat(form.bowlingAverage) || 0,
      economy: parseFloat(form.economy) || 0,
      bestBowling: form.bestBowling,
      catches: parseInt(form.catches) || 0,
      matches: parseInt(form.matches) || 0,
      isCaptain: form.isCaptain,
      matchesCaptained: parseInt(form.matchesCaptained) || 0,
      matchesWon: parseInt(form.matchesWon) || 0,
      riskFactor: form.riskFactor[0],
      last5Scores: form.last5Scores,
      impactPercentage: parseInt(form.impactPercentage) || 0,
    }
    onAddPlayer(player)
    onNavigate('coachDashboard')
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-3xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">Add New Player</h1>

        <div className="space-y-6">
          <SectionPanel title="Personal Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Full Name *</Label><Input placeholder="Player name" value={form.name} onChange={(e) => updateField('name', e.target.value)} /></div>
              <div className="space-y-2"><Label>Age</Label><Input type="number" placeholder="Age" value={form.age} onChange={(e) => updateField('age', e.target.value)} /></div>
              <div className="space-y-2"><Label>Nationality</Label><Input placeholder="Country" value={form.nationality} onChange={(e) => updateField('nationality', e.target.value)} /></div>
              <div className="space-y-2"><Label>State/Province</Label><Input placeholder="State" value={form.state} onChange={(e) => updateField('state', e.target.value)} /></div>
              <div className="space-y-2"><Label>League</Label><Input placeholder="League" value={form.league} onChange={(e) => updateField('league', e.target.value)} /></div>
              <div className="space-y-2"><Label>Current Team</Label><Input placeholder="Team" value={form.team} onChange={(e) => updateField('team', e.target.value)} /></div>
              <div className="space-y-2 md:col-span-2"><Label>Teams Played For</Label><Input placeholder="Comma separated" value={form.teamsPlayedFor} onChange={(e) => updateField('teamsPlayedFor', e.target.value)} /></div>
            </div>
          </SectionPanel>

          <SectionPanel title="Role *">
            <div className="flex gap-3">
              {(['Batsman', 'Bowler', 'All-Rounder'] as const).map((role) => (
                <Button key={role} variant={form.role === role ? 'default' : 'outline'} onClick={() => updateField('role', role)} style={form.role === role ? { backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' } : {}}>
                  {role}
                </Button>
              ))}
            </div>
          </SectionPanel>

          {(form.role === 'Batsman' || form.role === 'All-Rounder') && (
            <SectionPanel title="Batting Stats">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2"><Label>Runs</Label><Input type="number" value={form.runs} onChange={(e) => updateField('runs', e.target.value)} /></div>
                <div className="space-y-2"><Label>Average</Label><Input type="number" step="0.01" value={form.average} onChange={(e) => updateField('average', e.target.value)} /></div>
                <div className="space-y-2"><Label>Strike Rate</Label><Input type="number" step="0.01" value={form.strikeRate} onChange={(e) => updateField('strikeRate', e.target.value)} /></div>
                <div className="space-y-2"><Label>Centuries</Label><Input type="number" value={form.centuries} onChange={(e) => updateField('centuries', e.target.value)} /></div>
                <div className="space-y-2"><Label>Fifties</Label><Input type="number" value={form.fifties} onChange={(e) => updateField('fifties', e.target.value)} /></div>
                <div className="space-y-2"><Label>High Score</Label><Input type="number" value={form.highScore} onChange={(e) => updateField('highScore', e.target.value)} /></div>
              </div>
            </SectionPanel>
          )}

          {(form.role === 'Bowler' || form.role === 'All-Rounder') && (
            <SectionPanel title="Bowling Stats">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2"><Label>Wickets</Label><Input type="number" value={form.wickets} onChange={(e) => updateField('wickets', e.target.value)} /></div>
                <div className="space-y-2"><Label>Bowling Average</Label><Input type="number" step="0.01" value={form.bowlingAverage} onChange={(e) => updateField('bowlingAverage', e.target.value)} /></div>
                <div className="space-y-2"><Label>Economy</Label><Input type="number" step="0.01" value={form.economy} onChange={(e) => updateField('economy', e.target.value)} /></div>
                <div className="space-y-2"><Label>Best Bowling</Label><Input placeholder="e.g. 5/28" value={form.bestBowling} onChange={(e) => updateField('bestBowling', e.target.value)} /></div>
              </div>
            </SectionPanel>
          )}

          <SectionPanel title="General">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-2"><Label>Matches</Label><Input type="number" value={form.matches} onChange={(e) => updateField('matches', e.target.value)} /></div>
              <div className="space-y-2"><Label>Catches</Label><Input type="number" value={form.catches} onChange={(e) => updateField('catches', e.target.value)} /></div>
              <div className="space-y-2">
                <Label>Formats</Label>
                <div className="flex gap-2">
                  {['ODI', 'Test', 'T20'].map((fmt) => (
                    <Button key={fmt} size="sm" variant={form.formats.includes(fmt) ? 'default' : 'outline'} onClick={() => toggleFormat(fmt)} style={form.formats.includes(fmt) ? { backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' } : {}}>
                      {fmt}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </SectionPanel>

          <SectionPanel title="Captain">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Switch checked={form.isCaptain} onCheckedChange={(v) => updateField('isCaptain', v)} />
                <Label>Is Captain</Label>
              </div>
              {form.isCaptain && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="space-y-2"><Label>Matches Captained</Label><Input type="number" value={form.matchesCaptained} onChange={(e) => updateField('matchesCaptained', e.target.value)} /></div>
                  <div className="space-y-2"><Label>Matches Won</Label><Input type="number" value={form.matchesWon} onChange={(e) => updateField('matchesWon', e.target.value)} /></div>
                  <div className="space-y-2">
                    <Label>Win %</Label>
                    <Input disabled value={form.matchesCaptained && parseInt(form.matchesCaptained) > 0 ? `${((parseInt(form.matchesWon || '0') / parseInt(form.matchesCaptained)) * 100).toFixed(1)}%` : '0%'} />
                  </div>
                </div>
              )}
            </div>
          </SectionPanel>

          <SectionPanel title="Assessment">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Risk Factor: {form.riskFactor[0]}/10</Label>
                <Slider min={1} max={10} step={1} value={form.riskFactor} onValueChange={(v) => updateField('riskFactor', v)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Last 5 Match Scores</Label><Input placeholder="82, 45, 12, 117, 56" value={form.last5Scores} onChange={(e) => updateField('last5Scores', e.target.value)} /></div>
                <div className="space-y-2"><Label>Impact Percentage</Label><Input type="number" placeholder="0-100" value={form.impactPercentage} onChange={(e) => updateField('impactPercentage', e.target.value)} /></div>
              </div>
            </div>
          </SectionPanel>

          <SectionPanel title="Photo">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <User className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Drag and drop player photo here</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
            </div>
          </SectionPanel>

          <Button className="w-full py-6 text-lg" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleSave}>
            Save Player
          </Button>
        </div>
      </div>
    </ScrollArea>
  )
}

// ---- FIND PLAYER SCREEN ----
function FindPlayerScreen({ onNavigate, players }: { onNavigate: (s: ScreenType) => void; players: PlayerData[] }) {
  const [roleFilter, setRoleFilter] = useState('all')
  const [teamFilter, setTeamFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerData | null>(null)

  const teams = Array.from(new Set(players.map(p => p.team)))
  const filtered = players.filter(p => {
    if (roleFilter !== 'all' && p.role !== roleFilter) return false
    if (teamFilter !== 'all' && p.team !== teamFilter) return false
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  if (selectedPlayer) {
    return (
      <ScrollArea className="h-screen">
        <div className="max-w-4xl mx-auto p-4 md:p-8">
          <BackButton onClick={() => setSelectedPlayer(null)} label="Back to List" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-serif font-bold" style={{ backgroundColor: 'hsl(36 60% 31% / 0.2)', color: 'hsl(36 60% 31%)' }}>
                  {selectedPlayer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h2 className="font-serif text-xl tracking-wide mb-2">{selectedPlayer.name}</h2>
                <Badge style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}>{selectedPlayer.role}</Badge>
                <div className="mt-4 space-y-2 text-sm text-left">
                  <div className="flex justify-between"><span className="text-muted-foreground">Team</span><span>{selectedPlayer.team}</span></div>
                  <Separator />
                  <div className="flex justify-between"><span className="text-muted-foreground">Age</span><span>{selectedPlayer.age}</span></div>
                  <Separator />
                  <div className="flex justify-between"><span className="text-muted-foreground">Nationality</span><span>{selectedPlayer.nationality}</span></div>
                  <Separator />
                  <div className="flex justify-between"><span className="text-muted-foreground">Formats</span><span>{selectedPlayer.formats.join(', ')}</span></div>
                </div>
              </CardContent>
            </Card>
            <div className="md:col-span-2 space-y-4">
              {(selectedPlayer.role === 'Batsman' || selectedPlayer.role === 'All-Rounder') && (
                <SectionPanel title="Batting">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div><p className="text-muted-foreground text-xs">Runs</p><p className="font-semibold text-lg">{selectedPlayer.runs ?? 0}</p></div>
                    <div><p className="text-muted-foreground text-xs">Average</p><p className="font-semibold text-lg">{selectedPlayer.average ?? 0}</p></div>
                    <div><p className="text-muted-foreground text-xs">Strike Rate</p><p className="font-semibold text-lg">{selectedPlayer.strikeRate ?? 0}</p></div>
                    <div><p className="text-muted-foreground text-xs">100s</p><p className="font-semibold">{selectedPlayer.centuries ?? 0}</p></div>
                    <div><p className="text-muted-foreground text-xs">50s</p><p className="font-semibold">{selectedPlayer.fifties ?? 0}</p></div>
                    <div><p className="text-muted-foreground text-xs">HS</p><p className="font-semibold">{selectedPlayer.highScore ?? 0}</p></div>
                  </div>
                </SectionPanel>
              )}
              {(selectedPlayer.role === 'Bowler' || selectedPlayer.role === 'All-Rounder') && (
                <SectionPanel title="Bowling">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div><p className="text-muted-foreground text-xs">Wickets</p><p className="font-semibold text-lg">{selectedPlayer.wickets ?? 0}</p></div>
                    <div><p className="text-muted-foreground text-xs">Average</p><p className="font-semibold text-lg">{selectedPlayer.bowlingAverage ?? 0}</p></div>
                    <div><p className="text-muted-foreground text-xs">Economy</p><p className="font-semibold text-lg">{selectedPlayer.economy ?? 0}</p></div>
                    <div><p className="text-muted-foreground text-xs">Best</p><p className="font-semibold">{selectedPlayer.bestBowling ?? 'N/A'}</p></div>
                  </div>
                </SectionPanel>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SectionPanel title="Consistency Gauge">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1"><span>Impact</span><span>{selectedPlayer.impactPercentage}%</span></div>
                      <Progress value={selectedPlayer.impactPercentage} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1"><span>Risk Factor</span><span>{selectedPlayer.riskFactor}/10</span></div>
                      <Progress value={selectedPlayer.riskFactor * 10} className="h-2" />
                    </div>
                  </div>
                </SectionPanel>
                <SectionPanel title="Recent Form">
                  <p className="text-sm text-muted-foreground mb-2">Last 5 Matches</p>
                  <p className="text-sm font-mono">{selectedPlayer.last5Scores || 'N/A'}</p>
                  <Separator className="my-3" />
                  <p className="text-sm text-muted-foreground mb-1">Matches: {selectedPlayer.matches}</p>
                  <p className="text-sm text-muted-foreground">Catches: {selectedPlayer.catches ?? 0}</p>
                </SectionPanel>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    )
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">Find / View Player</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-4">
            <SectionPanel title="Filters">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Search</Label>
                  <Input placeholder="Player name" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="Batsman">Batsman</SelectItem>
                      <SelectItem value="Bowler">Bowler</SelectItem>
                      <SelectItem value="All-Rounder">All-Rounder</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Team</Label>
                  <Select value={teamFilter} onValueChange={setTeamFilter}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Teams</SelectItem>
                      {teams.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </SectionPanel>
          </div>

          <div className="md:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((p) => (
                <Card key={p.id} className="cursor-pointer hover:border-accent transition-all duration-300" onClick={() => setSelectedPlayer(p)}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-serif font-bold shrink-0" style={{ backgroundColor: 'hsl(36 60% 31% / 0.2)', color: 'hsl(36 60% 31%)' }}>
                        {p.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-sm tracking-wide truncate">{p.name}</h3>
                        <p className="text-xs text-muted-foreground">{p.team}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="secondary" className="text-xs">{p.role}</Badge>
                      <Badge variant="outline" className="text-xs">{p.matches} mat</Badge>
                      {p.role !== 'Bowler' && <Badge variant="outline" className="text-xs">{p.runs ?? 0} runs</Badge>}
                      {p.role !== 'Batsman' && <Badge variant="outline" className="text-xs">{p.wickets ?? 0} wkt</Badge>}
                    </div>
                  </CardContent>
                </Card>
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                  <Search className="h-12 w-12 mx-auto mb-2 opacity-40" />
                  <p>No players match your filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ScrollArea>
  )
}

// ---- AI PLAYER COMPARISON ----
function PlayerComparisonScreen({ onNavigate, players, activeAgentId, setActiveAgentId }: { onNavigate: (s: ScreenType) => void; players: PlayerData[]; activeAgentId: string | null; setActiveAgentId: (id: string | null) => void }) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [venueType, setVenueType] = useState('Home')
  const [opposition, setOpposition] = useState('')
  const [format, setFormat] = useState('ODI')
  const [loading, setLoading] = useState(false)
  const [responseData, setResponseData] = useState<any>(null)
  const [error, setError] = useState('')

  const togglePlayer = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const handleCompare = async () => {
    const selected = players.filter(p => selectedIds.includes(p.id))
    if (selected.length < 2) { setError('Select at least 2 players to compare'); return }
    setError('')
    setLoading(true)
    setActiveAgentId(AGENT_PLAYER_COMPARISON)
    const message = `Compare the following players: ${selected.map(p => `${p.name} (${p.role}) - Matches: ${p.matches}, ${p.role !== 'Bowler' ? `Runs: ${p.runs ?? 0}, Avg: ${p.average ?? 0}, SR: ${p.strikeRate ?? 0}` : `Wickets: ${p.wickets ?? 0}, Bowling Avg: ${p.bowlingAverage ?? 0}, Economy: ${p.economy ?? 0}`}`).join('; ')}. Context: Venue - ${venueType}, Opposition - ${opposition || 'General'}, Format - ${format}`
    try {
      const result = await callAIAgent(message, AGENT_PLAYER_COMPARISON)
      const parsed = parseAgentResponse(result)
      setResponseData(parsed)
    } catch (err) {
      setError('Agent call failed. Please try again.')
    } finally {
      setLoading(false)
      setActiveAgentId(null)
    }
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">AI Player Comparison</h1>

        <div className="space-y-6">
          <SectionPanel title="Select Players">
            <div className="flex flex-wrap gap-2">
              {players.map(p => (
                <Button key={p.id} size="sm" variant={selectedIds.includes(p.id) ? 'default' : 'outline'} onClick={() => togglePlayer(p.id)} style={selectedIds.includes(p.id) ? { backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' } : {}}>
                  {p.name}
                </Button>
              ))}
            </div>
          </SectionPanel>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Venue Type</Label>
              <Select value={venueType} onValueChange={setVenueType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Home">Home</SelectItem>
                  <SelectItem value="Away">Away</SelectItem>
                  <SelectItem value="Neutral">Neutral</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Opposition</Label>
              <Input placeholder="e.g. Australia" value={opposition} onChange={(e) => setOpposition(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Format</Label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ODI">ODI</SelectItem>
                  <SelectItem value="Test">Test</SelectItem>
                  <SelectItem value="T20">T20</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button className="w-full" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleCompare} disabled={loading}>
            {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Comparing...</> : 'Compare Players'}
          </Button>

          {loading && <SkeletonLoader />}

          {responseData && !loading && (
            <div className="space-y-6">
              {Array.isArray(responseData?.comparison_table) && responseData.comparison_table.length > 0 && (
                <SectionPanel title="Comparison Table">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Player</TableHead><TableHead>Role</TableHead><TableHead>Format Stats</TableHead><TableHead>Consistency</TableHead><TableHead>Risk</TableHead><TableHead>Impact</TableHead><TableHead>Situational</TableHead><TableHead>Strengths</TableHead><TableHead>Weaknesses</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {responseData.comparison_table.map((row: any, i: number) => (
                          <TableRow key={i} className={row?.player_name === responseData?.best_fit_player ? 'bg-accent/10' : ''}>
                            <TableCell className="font-medium whitespace-nowrap">{row?.player_name ?? 'N/A'}</TableCell>
                            <TableCell><Badge variant="secondary" className="text-xs">{row?.role ?? 'N/A'}</Badge></TableCell>
                            <TableCell className="text-xs max-w-[150px]">{renderMarkdown(row?.format_stats ?? '')}</TableCell>
                            <TableCell className="text-xs">{row?.consistency_index ?? 'N/A'}</TableCell>
                            <TableCell className="text-xs">{row?.risk_factor ?? 'N/A'}</TableCell>
                            <TableCell className="text-xs">{row?.impact_percentage ?? 'N/A'}</TableCell>
                            <TableCell className="text-xs max-w-[150px]">{renderMarkdown(row?.situational_performance ?? '')}</TableCell>
                            <TableCell className="text-xs max-w-[150px]">{renderMarkdown(row?.strengths ?? '')}</TableCell>
                            <TableCell className="text-xs max-w-[150px]">{renderMarkdown(row?.weaknesses ?? '')}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </SectionPanel>
              )}

              {responseData?.best_fit_player && (
                <Card className="border-accent">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}>Best Fit</Badge>
                      <span className="font-serif text-xl tracking-wide">{responseData.best_fit_player}</span>
                    </div>
                    {responseData?.reasoning && <div className="text-sm text-muted-foreground">{renderMarkdown(responseData.reasoning)}</div>}
                  </CardContent>
                </Card>
              )}

              {responseData?.tactical_recommendation && (
                <SectionPanel title="Tactical Recommendation">
                  {renderMarkdown(responseData.tactical_recommendation)}
                </SectionPanel>
              )}
            </div>
          )}
        </div>

        <AgentStatusFooter activeAgentId={activeAgentId} />
      </div>
    </ScrollArea>
  )
}

// ---- AI PLAYING XI ----
function PlayingXIScreen({ onNavigate, activeAgentId, setActiveAgentId }: { onNavigate: (s: ScreenType) => void; activeAgentId: string | null; setActiveAgentId: (id: string | null) => void }) {
  const [formData, setFormData] = useState({ format: 'ODI', team: '', opponent: '', venue: '', pitchType: 'Flat', weather: 'Clear' })
  const [loading, setLoading] = useState(false)
  const [responseData, setResponseData] = useState<any>(null)
  const [error, setError] = useState('')
  const uf = (f: string, v: string) => setFormData(prev => ({ ...prev, [f]: v }))

  const handleGenerate = async () => {
    if (!formData.team || !formData.venue) { setError('Team and venue are required'); return }
    setError('')
    setLoading(true)
    setActiveAgentId(AGENT_PLAYING_XI)
    const msg = `Generate the best Playing XI for ${formData.team} against ${formData.opponent || 'opposition'} in a ${formData.format} match at ${formData.venue}. Pitch type: ${formData.pitchType}. Weather: ${formData.weather}.`
    try {
      const result = await callAIAgent(msg, AGENT_PLAYING_XI)
      setResponseData(parseAgentResponse(result))
    } catch { setError('Agent call failed.') } finally { setLoading(false); setActiveAgentId(null) }
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">AI Likely Playing XI</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="space-y-2"><Label>Format</Label>
            <Select value={formData.format} onValueChange={(v) => uf('format', v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="ODI">ODI</SelectItem><SelectItem value="Test">Test</SelectItem><SelectItem value="T20">T20</SelectItem></SelectContent></Select>
          </div>
          <div className="space-y-2"><Label>Team *</Label><Input placeholder="e.g. India" value={formData.team} onChange={(e) => uf('team', e.target.value)} /></div>
          <div className="space-y-2"><Label>Opponent</Label><Input placeholder="e.g. Australia" value={formData.opponent} onChange={(e) => uf('opponent', e.target.value)} /></div>
          <div className="space-y-2"><Label>Venue *</Label><Input placeholder="e.g. Wankhede, Mumbai" value={formData.venue} onChange={(e) => uf('venue', e.target.value)} /></div>
          <div className="space-y-2"><Label>Pitch Type</Label>
            <Select value={formData.pitchType} onValueChange={(v) => uf('pitchType', v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Green">Green</SelectItem><SelectItem value="Dry">Dry</SelectItem><SelectItem value="Dusty">Dusty</SelectItem><SelectItem value="Flat">Flat</SelectItem></SelectContent></Select>
          </div>
          <div className="space-y-2"><Label>Weather</Label>
            <Select value={formData.weather} onValueChange={(v) => uf('weather', v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Clear">Clear</SelectItem><SelectItem value="Overcast">Overcast</SelectItem><SelectItem value="Humid">Humid</SelectItem><SelectItem value="Rainy">Rainy</SelectItem></SelectContent></Select>
          </div>
        </div>
        {error && <p className="text-sm text-destructive mb-4">{error}</p>}
        <Button className="w-full mb-6" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleGenerate} disabled={loading}>
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating...</> : 'Generate Playing XI'}
        </Button>
        {loading && <SkeletonLoader />}
        {responseData && !loading && (
          <div className="space-y-6">
            {Array.isArray(responseData?.primary_xi) && (
              <SectionPanel title="Primary XI">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {responseData.primary_xi.map((p: any, i: number) => (
                    <Card key={i} className="bg-secondary/30">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}>{p?.position ?? i + 1}</span>
                          <span className="font-serif font-medium text-sm">{p?.player_name ?? 'TBD'}</span>
                        </div>
                        <Badge variant="secondary" className="text-xs mb-2">{p?.role ?? 'N/A'}</Badge>
                        <p className="text-xs text-muted-foreground mt-1">{p?.justification ?? ''}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </SectionPanel>
            )}
            {Array.isArray(responseData?.bench_players) && responseData.bench_players.length > 0 && (
              <SectionPanel title="Bench Players">
                <div className="space-y-2">
                  {responseData.bench_players.map((p: any, i: number) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div><span className="font-medium text-sm">{p?.player_name ?? 'TBD'}</span> <Badge variant="outline" className="text-xs ml-2">{p?.role ?? ''}</Badge></div>
                      <span className="text-xs text-muted-foreground max-w-[200px] text-right">{p?.reason ?? ''}</span>
                    </div>
                  ))}
                </div>
              </SectionPanel>
            )}
            {responseData?.tactical_tradeoffs && <SectionPanel title="Tactical Tradeoffs">{renderMarkdown(responseData.tactical_tradeoffs)}</SectionPanel>}
            <Tabs defaultValue="bat">
              <TabsList>
                <TabsTrigger value="bat">Bat First XI</TabsTrigger>
                <TabsTrigger value="bowl">Bowl First XI</TabsTrigger>
              </TabsList>
              <TabsContent value="bat"><SectionPanel>{renderMarkdown(responseData?.alternative_xi_bat_first ?? 'No alternative provided.')}</SectionPanel></TabsContent>
              <TabsContent value="bowl"><SectionPanel>{renderMarkdown(responseData?.alternative_xi_bowl_first ?? 'No alternative provided.')}</SectionPanel></TabsContent>
            </Tabs>
          </div>
        )}
        <AgentStatusFooter activeAgentId={activeAgentId} />
      </div>
    </ScrollArea>
  )
}

// ---- TOSS DECISION ----
function TossDecisionScreen({ onNavigate, activeAgentId, setActiveAgentId }: { onNavigate: (s: ScreenType) => void; activeAgentId: string | null; setActiveAgentId: (id: string | null) => void }) {
  const [formData, setFormData] = useState({ venue: '', teamA: '', teamB: '', pitchCondition: 'Flat', dewFactor: 'None' })
  const [loading, setLoading] = useState(false)
  const [responseData, setResponseData] = useState<any>(null)
  const [error, setError] = useState('')
  const uf = (f: string, v: string) => setFormData(prev => ({ ...prev, [f]: v }))

  const handleAnalyze = async () => {
    if (!formData.venue || !formData.teamA || !formData.teamB) { setError('Venue and both teams are required'); return }
    setError(''); setLoading(true); setActiveAgentId(AGENT_TOSS_DECISION)
    const msg = `Analyze toss decision for match between ${formData.teamA} and ${formData.teamB} at ${formData.venue}. Pitch condition: ${formData.pitchCondition}. Dew/weather factor: ${formData.dewFactor}.`
    try {
      const result = await callAIAgent(msg, AGENT_TOSS_DECISION)
      setResponseData(parseAgentResponse(result))
    } catch { setError('Agent call failed.') } finally { setLoading(false); setActiveAgentId(null) }
  }

  const parseProbability = (val: string | undefined): number => {
    if (!val) return 50
    const num = parseFloat(val.replace(/[^0-9.]/g, ''))
    return isNaN(num) ? 50 : Math.min(num, 100)
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">Toss Decision Assistant</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="space-y-2"><Label>Venue *</Label><Input placeholder="e.g. MCG, Melbourne" value={formData.venue} onChange={(e) => uf('venue', e.target.value)} /></div>
          <div className="space-y-2"><Label>Team A *</Label><Input placeholder="e.g. India" value={formData.teamA} onChange={(e) => uf('teamA', e.target.value)} /></div>
          <div className="space-y-2"><Label>Team B *</Label><Input placeholder="e.g. Australia" value={formData.teamB} onChange={(e) => uf('teamB', e.target.value)} /></div>
          <div className="space-y-2"><Label>Pitch Condition</Label>
            <Select value={formData.pitchCondition} onValueChange={(v) => uf('pitchCondition', v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Green">Green</SelectItem><SelectItem value="Dry">Dry</SelectItem><SelectItem value="Cracked">Cracked</SelectItem><SelectItem value="Flat">Flat</SelectItem></SelectContent></Select>
          </div>
          <div className="space-y-2 md:col-span-2"><Label>Dew / Weather Factor</Label>
            <Select value={formData.dewFactor} onValueChange={(v) => uf('dewFactor', v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="None">No Dew</SelectItem><SelectItem value="Light">Light Dew</SelectItem><SelectItem value="Heavy">Heavy Dew</SelectItem><SelectItem value="Overcast">Overcast Conditions</SelectItem></SelectContent></Select>
          </div>
        </div>
        {error && <p className="text-sm text-destructive mb-4">{error}</p>}
        <Button className="w-full mb-6" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleAnalyze} disabled={loading}>
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</> : 'Analyze Toss'}
        </Button>
        {loading && <SkeletonLoader />}
        {responseData && !loading && (
          <div className="space-y-6">
            <SectionPanel title="Probability Analysis">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2"><span>Bat First</span><span className="font-semibold">{responseData?.bat_first_probability ?? 'N/A'}</span></div>
                  <div className="w-full bg-secondary rounded-full h-4 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${parseProbability(responseData?.bat_first_probability)}%`, backgroundColor: 'hsl(27 61% 35%)' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2"><span>Bowl First</span><span className="font-semibold">{responseData?.bowl_first_probability ?? 'N/A'}</span></div>
                  <div className="w-full bg-secondary rounded-full h-4 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${parseProbability(responseData?.bowl_first_probability)}%`, backgroundColor: 'hsl(36 60% 31%)' }} />
                  </div>
                </div>
              </div>
            </SectionPanel>
            {responseData?.recommendation && (
              <Card className="border-accent">
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground text-sm mb-2">Recommendation</p>
                  <Badge className="text-lg px-4 py-1" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}>{responseData.recommendation}</Badge>
                </CardContent>
              </Card>
            )}
            {responseData?.detailed_reasoning && <SectionPanel title="Detailed Reasoning">{renderMarkdown(responseData.detailed_reasoning)}</SectionPanel>}
            {responseData?.venue_history && <SectionPanel title="Venue History">{renderMarkdown(responseData.venue_history)}</SectionPanel>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {responseData?.risk_factors_bat_first && <SectionPanel title="Risk Factors: Bat First">{renderMarkdown(responseData.risk_factors_bat_first)}</SectionPanel>}
              {responseData?.risk_factors_bowl_first && <SectionPanel title="Risk Factors: Bowl First">{renderMarkdown(responseData.risk_factors_bowl_first)}</SectionPanel>}
            </div>
          </div>
        )}
        <AgentStatusFooter activeAgentId={activeAgentId} />
      </div>
    </ScrollArea>
  )
}

// ---- MATCH INTELLIGENCE ----
function MatchIntelligenceScreen({ onNavigate, activeAgentId, setActiveAgentId }: { onNavigate: (s: ScreenType) => void; activeAgentId: string | null; setActiveAgentId: (id: string | null) => void }) {
  const [formData, setFormData] = useState({ venue: '', format: 'ODI' })
  const [loading, setLoading] = useState(false)
  const [responseData, setResponseData] = useState<any>(null)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!formData.venue) { setError('Venue is required'); return }
    setError(''); setLoading(true); setActiveAgentId(AGENT_MATCH_INTELLIGENCE)
    const msg = `Analyze the pitch and venue intelligence for ${formData.venue} for a ${formData.format} match. Provide scoring patterns, wicket breakdown, par score, phase trends, key factors, and recommended team composition.`
    try {
      const result = await callAIAgent(msg, AGENT_MATCH_INTELLIGENCE)
      setResponseData(parseAgentResponse(result))
    } catch { setError('Agent call failed.') } finally { setLoading(false); setActiveAgentId(null) }
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-5xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">Match Intelligence</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="space-y-2"><Label>Venue *</Label><Input placeholder="e.g. Eden Gardens, Kolkata" value={formData.venue} onChange={(e) => setFormData(prev => ({ ...prev, venue: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Format</Label>
            <Select value={formData.format} onValueChange={(v) => setFormData(prev => ({ ...prev, format: v }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="ODI">ODI</SelectItem><SelectItem value="Test">Test</SelectItem><SelectItem value="T20">T20</SelectItem></SelectContent></Select>
          </div>
        </div>
        {error && <p className="text-sm text-destructive mb-4">{error}</p>}
        <Button className="w-full mb-6" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleAnalyze} disabled={loading}>
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</> : 'Analyze Pitch'}
        </Button>
        {loading && <SkeletonLoader />}
        {responseData && !loading && (
          <Tabs defaultValue="scoring">
            <TabsList className="flex-wrap h-auto gap-1 p-1">
              <TabsTrigger value="scoring">Scoring</TabsTrigger>
              <TabsTrigger value="wickets">Wickets</TabsTrigger>
              <TabsTrigger value="par">Par Score</TabsTrigger>
              <TabsTrigger value="phases">Phase Trends</TabsTrigger>
              <TabsTrigger value="factors">Key Factors</TabsTrigger>
              <TabsTrigger value="composition">Composition</TabsTrigger>
            </TabsList>
            <TabsContent value="scoring">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SectionPanel title="Avg 1st Innings Score">{renderMarkdown(responseData?.avg_first_innings_score ?? 'N/A')}</SectionPanel>
                <SectionPanel title="Avg 2nd Innings Score">{renderMarkdown(responseData?.avg_second_innings_score ?? 'N/A')}</SectionPanel>
              </div>
              {responseData?.boundary_dimensions && <SectionPanel title="Boundary Dimensions" className="mt-4">{renderMarkdown(responseData.boundary_dimensions)}</SectionPanel>}
            </TabsContent>
            <TabsContent value="wickets">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SectionPanel title="Seam Wicket %">{renderMarkdown(responseData?.seam_wicket_percentage ?? 'N/A')}</SectionPanel>
                <SectionPanel title="Spin Wicket %">{renderMarkdown(responseData?.spin_wicket_percentage ?? 'N/A')}</SectionPanel>
              </div>
            </TabsContent>
            <TabsContent value="par"><SectionPanel title="Par Score">{renderMarkdown(responseData?.par_score ?? 'N/A')}</SectionPanel></TabsContent>
            <TabsContent value="phases">
              <div className="space-y-4">
                {responseData?.powerplay_trends && <SectionPanel title="Powerplay Trends">{renderMarkdown(responseData.powerplay_trends)}</SectionPanel>}
                {responseData?.middle_overs_trends && <SectionPanel title="Middle Overs Trends">{renderMarkdown(responseData.middle_overs_trends)}</SectionPanel>}
                {responseData?.death_overs_trends && <SectionPanel title="Death Overs Trends">{renderMarkdown(responseData.death_overs_trends)}</SectionPanel>}
              </div>
            </TabsContent>
            <TabsContent value="factors"><SectionPanel title="Key Venue Factors">{renderMarkdown(responseData?.key_venue_factors ?? 'N/A')}</SectionPanel></TabsContent>
            <TabsContent value="composition"><SectionPanel title="Recommended Composition">{renderMarkdown(responseData?.recommended_composition ?? 'N/A')}</SectionPanel></TabsContent>
          </Tabs>
        )}
        <AgentStatusFooter activeAgentId={activeAgentId} />
      </div>
    </ScrollArea>
  )
}

// ---- SCENARIO SIMULATION ----
function ScenarioSimulationScreen({ onNavigate, activeAgentId, setActiveAgentId }: { onNavigate: (s: ScreenType) => void; activeAgentId: string | null; setActiveAgentId: (id: string | null) => void }) {
  const [formData, setFormData] = useState({ currentScore: '', wickets: [3], oversBowled: '', requiredRunRate: '', targetScore: '', matchContext: '', scenarioType: 'Big Chase' })
  const [loading, setLoading] = useState(false)
  const [responseData, setResponseData] = useState<any>(null)
  const [error, setError] = useState('')

  const handleSimulate = async () => {
    setError(''); setLoading(true); setActiveAgentId(AGENT_SCENARIO_SIMULATION)
    const msg = `Simulate the following match scenario: Current Score: ${formData.currentScore || '150/3'}, Wickets Lost: ${formData.wickets[0]}, Overs Bowled: ${formData.oversBowled || '30'}, Required Run Rate: ${formData.requiredRunRate || '8.5'}, Target Score: ${formData.targetScore || '280'}, Scenario Type: ${formData.scenarioType}. Match Context: ${formData.matchContext || 'Standard chase situation'}.`
    try {
      const result = await callAIAgent(msg, AGENT_SCENARIO_SIMULATION)
      setResponseData(parseAgentResponse(result))
    } catch { setError('Agent call failed.') } finally { setLoading(false); setActiveAgentId(null) }
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-5xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">Scenario Simulation Engine</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="space-y-2"><Label>Current Score</Label><Input placeholder="e.g. 150/3" value={formData.currentScore} onChange={(e) => setFormData(prev => ({ ...prev, currentScore: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Wickets Lost: {formData.wickets[0]}</Label><Slider min={0} max={10} step={1} value={formData.wickets} onValueChange={(v) => setFormData(prev => ({ ...prev, wickets: v }))} /></div>
          <div className="space-y-2"><Label>Overs Bowled</Label><Input type="number" placeholder="e.g. 30" value={formData.oversBowled} onChange={(e) => setFormData(prev => ({ ...prev, oversBowled: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Required Run Rate</Label><Input type="number" step="0.1" placeholder="e.g. 8.5" value={formData.requiredRunRate} onChange={(e) => setFormData(prev => ({ ...prev, requiredRunRate: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Target Score</Label><Input type="number" placeholder="e.g. 280" value={formData.targetScore} onChange={(e) => setFormData(prev => ({ ...prev, targetScore: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Scenario Type</Label>
            <Select value={formData.scenarioType} onValueChange={(v) => setFormData(prev => ({ ...prev, scenarioType: v }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Early Collapse">Early Collapse</SelectItem><SelectItem value="Big Chase">Big Chase</SelectItem><SelectItem value="Death Overs Defense">Death Overs Defense</SelectItem><SelectItem value="Powerplay Strategy">Powerplay Strategy</SelectItem></SelectContent></Select>
          </div>
        </div>
        <div className="space-y-2 mb-6"><Label>Match Context</Label><Textarea placeholder="Describe the match situation in detail..." value={formData.matchContext} onChange={(e) => setFormData(prev => ({ ...prev, matchContext: e.target.value }))} rows={3} /></div>
        {error && <p className="text-sm text-destructive mb-4">{error}</p>}
        <Button className="w-full mb-6" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleSimulate} disabled={loading}>
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Simulating...</> : 'Run Simulation'}
        </Button>
        {loading && <SkeletonLoader />}
        {responseData && !loading && (
          <div className="space-y-6">
            {responseData?.win_probability && (
              <Card className="border-accent">
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground text-sm mb-2">Win Probability</p>
                  <Badge className="text-lg px-4 py-1" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }}>{responseData.win_probability}</Badge>
                </CardContent>
              </Card>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {responseData?.batting_order_adjustments && <SectionPanel title="Batting Order Adjustments">{renderMarkdown(responseData.batting_order_adjustments)}</SectionPanel>}
              {responseData?.bowling_rotation && <SectionPanel title="Bowling Rotation">{renderMarkdown(responseData.bowling_rotation)}</SectionPanel>}
            </div>
            {responseData?.phase_strategy && <SectionPanel title="Phase Strategy">{renderMarkdown(responseData.phase_strategy)}</SectionPanel>}
            {responseData?.key_turning_points && <SectionPanel title="Key Turning Points">{renderMarkdown(responseData.key_turning_points)}</SectionPanel>}
            {responseData?.risk_reward_analysis && <SectionPanel title="Risk-Reward Analysis">{renderMarkdown(responseData.risk_reward_analysis)}</SectionPanel>}
            {responseData?.overall_recommendation && <SectionPanel title="Overall Recommendation">{renderMarkdown(responseData.overall_recommendation)}</SectionPanel>}
          </div>
        )}
        <AgentStatusFooter activeAgentId={activeAgentId} />
      </div>
    </ScrollArea>
  )
}

// ---- OPPOSITION BLUEPRINT ----
function OppositionBlueprintScreen({ onNavigate, activeAgentId, setActiveAgentId }: { onNavigate: (s: ScreenType) => void; activeAgentId: string | null; setActiveAgentId: (id: string | null) => void }) {
  const [formData, setFormData] = useState({ opponent: '', keyPlayers: '', format: 'ODI' })
  const [loading, setLoading] = useState(false)
  const [responseData, setResponseData] = useState<any>(null)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!formData.opponent) { setError('Opponent team is required'); return }
    setError(''); setLoading(true); setActiveAgentId(AGENT_OPPOSITION_BLUEPRINT)
    const msg = `Generate an opposition blueprint for ${formData.opponent} in ${formData.format} format. Key players to analyze: ${formData.keyPlayers || 'All key players'}. Provide dismissal modes, strike rate drop zones, dot ball thresholds, bowling tactics, and field settings for each key player.`
    try {
      const result = await callAIAgent(msg, AGENT_OPPOSITION_BLUEPRINT)
      setResponseData(parseAgentResponse(result))
    } catch { setError('Agent call failed.') } finally { setLoading(false); setActiveAgentId(null) }
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-5xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">Opposition Blueprint Generator</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="space-y-2"><Label>Opponent Team *</Label><Input placeholder="e.g. Australia" value={formData.opponent} onChange={(e) => setFormData(prev => ({ ...prev, opponent: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Format</Label>
            <Select value={formData.format} onValueChange={(v) => setFormData(prev => ({ ...prev, format: v }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="ODI">ODI</SelectItem><SelectItem value="Test">Test</SelectItem><SelectItem value="T20">T20</SelectItem></SelectContent></Select>
          </div>
        </div>
        <div className="space-y-2 mb-6"><Label>Key Players (comma separated)</Label><Textarea placeholder="e.g. Steve Smith, David Warner, Pat Cummins" value={formData.keyPlayers} onChange={(e) => setFormData(prev => ({ ...prev, keyPlayers: e.target.value }))} rows={2} /></div>
        {error && <p className="text-sm text-destructive mb-4">{error}</p>}
        <Button className="w-full mb-6" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleGenerate} disabled={loading}>
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating...</> : 'Generate Blueprint'}
        </Button>
        {loading && <SkeletonLoader />}
        {responseData && !loading && (
          <div className="space-y-6">
            {Array.isArray(responseData?.key_players_analysis) && responseData.key_players_analysis.length > 0 && (
              <SectionPanel title="Key Players Analysis">
                <div className="space-y-4">
                  {responseData.key_players_analysis.map((player: any, i: number) => (
                    <Card key={i} className="bg-secondary/20">
                      <CardHeader className="pb-2">
                        <CardTitle className="font-serif text-base tracking-wide">{player?.player_name ?? 'Unknown Player'}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                          <div><p className="text-muted-foreground text-xs mb-1">Dismissal Modes</p>{renderMarkdown(player?.dismissal_modes ?? 'N/A')}</div>
                          <div><p className="text-muted-foreground text-xs mb-1">SR Drop Zones</p>{renderMarkdown(player?.strike_rate_drop_zones ?? 'N/A')}</div>
                          <div><p className="text-muted-foreground text-xs mb-1">Dot Ball Threshold</p>{renderMarkdown(player?.dot_ball_threshold ?? 'N/A')}</div>
                          <div><p className="text-muted-foreground text-xs mb-1">Bowling Tactics</p>{renderMarkdown(player?.bowling_tactics ?? 'N/A')}</div>
                        </div>
                        {player?.field_settings && (
                          <div><p className="text-muted-foreground text-xs mb-1">Field Settings</p>{renderMarkdown(player.field_settings)}</div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </SectionPanel>
            )}
            {responseData?.overall_game_plan && <SectionPanel title="Overall Game Plan">{renderMarkdown(responseData.overall_game_plan)}</SectionPanel>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {responseData?.bowling_strategy && <SectionPanel title="Bowling Strategy">{renderMarkdown(responseData.bowling_strategy)}</SectionPanel>}
              {responseData?.fielding_adjustments && <SectionPanel title="Fielding Adjustments">{renderMarkdown(responseData.fielding_adjustments)}</SectionPanel>}
            </div>
            {responseData?.pressure_building && <SectionPanel title="Pressure Building">{renderMarkdown(responseData.pressure_building)}</SectionPanel>}
          </div>
        )}
        <AgentStatusFooter activeAgentId={activeAgentId} />
      </div>
    </ScrollArea>
  )
}

// ---- RISK & WORKLOAD ----
function RiskWorkloadScreen({ onNavigate, players, activeAgentId, setActiveAgentId }: { onNavigate: (s: ScreenType) => void; players: PlayerData[]; activeAgentId: string | null; setActiveAgentId: (id: string | null) => void }) {
  const [formData, setFormData] = useState({ playerId: '', overs30: '', overs60: '', overs90: '', injuryHistory: '', matchFrequency: '' })
  const [loading, setLoading] = useState(false)
  const [responseData, setResponseData] = useState<any>(null)
  const [error, setError] = useState('')

  const selectedPlayer = players.find(p => p.id === formData.playerId)

  const handleAssess = async () => {
    if (!selectedPlayer) { setError('Select a player'); return }
    setError(''); setLoading(true); setActiveAgentId(AGENT_RISK_WORKLOAD)
    const msg = `Assess risk and workload for ${selectedPlayer.name} (${selectedPlayer.role}). Overs bowled last 30 days: ${formData.overs30 || '40'}. Overs bowled last 60 days: ${formData.overs60 || '85'}. Overs bowled last 90 days: ${formData.overs90 || '140'}. Injury history: ${formData.injuryHistory || 'No significant injuries'}. Match frequency: ${formData.matchFrequency || '3 matches per week'}. Current risk factor: ${selectedPlayer.riskFactor}/10.`
    try {
      const result = await callAIAgent(msg, AGENT_RISK_WORKLOAD)
      setResponseData(parseAgentResponse(result))
    } catch { setError('Agent call failed.') } finally { setLoading(false); setActiveAgentId(null) }
  }

  const getIntensityColor = (intensity: string | undefined) => {
    if (!intensity) return 'hsl(36 60% 31%)'
    const lower = intensity.toLowerCase()
    if (lower.includes('high') || lower.includes('extreme')) return 'hsl(0 63% 31%)'
    if (lower.includes('moderate') || lower.includes('medium')) return 'hsl(27 61% 35%)'
    return 'hsl(120 40% 30%)'
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-5xl mx-auto p-4 md:p-8">
        <BackButton onClick={() => onNavigate('coachDashboard')} label="Dashboard" />
        <h1 className="font-serif text-3xl tracking-wide mb-6">Risk & Workload Management</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="space-y-2">
            <Label>Player *</Label>
            <Select value={formData.playerId} onValueChange={(v) => setFormData(prev => ({ ...prev, playerId: v }))}>
              <SelectTrigger><SelectValue placeholder="Select player" /></SelectTrigger>
              <SelectContent>{players.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.role})</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Overs (Last 30 days)</Label><Input type="number" placeholder="e.g. 40" value={formData.overs30} onChange={(e) => setFormData(prev => ({ ...prev, overs30: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Overs (Last 60 days)</Label><Input type="number" placeholder="e.g. 85" value={formData.overs60} onChange={(e) => setFormData(prev => ({ ...prev, overs60: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Overs (Last 90 days)</Label><Input type="number" placeholder="e.g. 140" value={formData.overs90} onChange={(e) => setFormData(prev => ({ ...prev, overs90: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Match Frequency</Label><Input placeholder="e.g. 3 per week" value={formData.matchFrequency} onChange={(e) => setFormData(prev => ({ ...prev, matchFrequency: e.target.value }))} /></div>
        </div>
        <div className="space-y-2 mb-6"><Label>Injury History</Label><Textarea placeholder="Previous injuries, surgeries, rest periods..." value={formData.injuryHistory} onChange={(e) => setFormData(prev => ({ ...prev, injuryHistory: e.target.value }))} rows={3} /></div>
        {error && <p className="text-sm text-destructive mb-4">{error}</p>}
        <Button className="w-full mb-6" style={{ backgroundColor: 'hsl(36 60% 31%)', color: 'hsl(35 20% 95%)' }} onClick={handleAssess} disabled={loading}>
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Assessing...</> : 'Assess Risk'}
        </Button>
        {loading && <SkeletonLoader />}
        {responseData && !loading && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {responseData?.workload_intensity && (
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground text-sm mb-2">Workload Intensity</p>
                    <Badge className="text-lg px-4 py-1" style={{ backgroundColor: getIntensityColor(responseData.workload_intensity), color: 'hsl(35 20% 95%)' }}>
                      {responseData.workload_intensity}
                    </Badge>
                  </CardContent>
                </Card>
              )}
              {responseData?.injury_risk_percentage && (
                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground text-sm mb-2">Injury Risk</p>
                    <p className="font-serif text-2xl tracking-wide mb-2">{responseData.injury_risk_percentage}</p>
                    <Progress value={parseFloat(String(responseData.injury_risk_percentage).replace(/[^0-9.]/g, '')) || 0} className="h-3" />
                  </CardContent>
                </Card>
              )}
            </div>
            {responseData?.injury_timeline && <SectionPanel title="Injury Timeline">{renderMarkdown(responseData.injury_timeline)}</SectionPanel>}
            {responseData?.performance_dip_indicators && <SectionPanel title="Performance Dip Indicators">{renderMarkdown(responseData.performance_dip_indicators)}</SectionPanel>}
            {responseData?.predicted_risk_windows && <SectionPanel title="Predicted Risk Windows">{renderMarkdown(responseData.predicted_risk_windows)}</SectionPanel>}
            {responseData?.workload_recommendations && <SectionPanel title="Workload Recommendations">{renderMarkdown(responseData.workload_recommendations)}</SectionPanel>}
            {responseData?.rest_period_suggestion && <SectionPanel title="Rest Period Suggestion">{renderMarkdown(responseData.rest_period_suggestion)}</SectionPanel>}
            {responseData?.overall_assessment && <SectionPanel title="Overall Assessment">{renderMarkdown(responseData.overall_assessment)}</SectionPanel>}
          </div>
        )}
        <AgentStatusFooter activeAgentId={activeAgentId} />
      </div>
    </ScrollArea>
  )
}

// ---- SAMPLE DATA TOGGLE ----
function SampleDataToggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 shadow-lg">
      <Label htmlFor="sample-toggle" className="text-xs text-muted-foreground cursor-pointer">Sample Data</Label>
      <Switch id="sample-toggle" checked={enabled} onCheckedChange={onChange} />
    </div>
  )
}

// ============ MAIN PAGE ============
export default function Page() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home')
  const [players, setPlayers] = useState<PlayerData[]>([...DEFAULT_PLAYERS])
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const [sampleData, setSampleData] = useState(false)

  const handleAddPlayer = (player: PlayerData) => {
    setPlayers(prev => [...prev, player])
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} />
      case 'playerLogin':
        return <PlayerLoginScreen onNavigate={setCurrentScreen} />
      case 'coachLogin':
        return <CoachLoginScreen onNavigate={setCurrentScreen} />
      case 'playerDashboard':
        return <PlayerDashboardScreen onNavigate={setCurrentScreen} />
      case 'coachDashboard':
        return <CoachDashboardScreen onNavigate={setCurrentScreen} />
      case 'addPlayer':
        return <AddPlayerScreen onNavigate={setCurrentScreen} onAddPlayer={handleAddPlayer} />
      case 'findPlayer':
        return <FindPlayerScreen onNavigate={setCurrentScreen} players={players} />
      case 'playerComparison':
        return <PlayerComparisonScreen onNavigate={setCurrentScreen} players={players} activeAgentId={activeAgentId} setActiveAgentId={setActiveAgentId} />
      case 'playingXI':
        return <PlayingXIScreen onNavigate={setCurrentScreen} activeAgentId={activeAgentId} setActiveAgentId={setActiveAgentId} />
      case 'tossDecision':
        return <TossDecisionScreen onNavigate={setCurrentScreen} activeAgentId={activeAgentId} setActiveAgentId={setActiveAgentId} />
      case 'matchIntelligence':
        return <MatchIntelligenceScreen onNavigate={setCurrentScreen} activeAgentId={activeAgentId} setActiveAgentId={setActiveAgentId} />
      case 'scenarioSimulation':
        return <ScenarioSimulationScreen onNavigate={setCurrentScreen} activeAgentId={activeAgentId} setActiveAgentId={setActiveAgentId} />
      case 'oppositionBlueprint':
        return <OppositionBlueprintScreen onNavigate={setCurrentScreen} activeAgentId={activeAgentId} setActiveAgentId={setActiveAgentId} />
      case 'riskWorkload':
        return <RiskWorkloadScreen onNavigate={setCurrentScreen} players={players} activeAgentId={activeAgentId} setActiveAgentId={setActiveAgentId} />
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />
    }
  }

  return (
    <ErrorBoundary>
      <div style={THEME_VARS} className="min-h-screen bg-background text-foreground font-sans" >
        {currentScreen !== 'home' && <SampleDataToggle enabled={sampleData} onChange={setSampleData} />}
        {renderScreen()}
      </div>
    </ErrorBoundary>
  )
}
