import { useMemo, useState } from 'react'
import {
  Archive,
  BarChart3,
  Bell,
  BookOpen,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  FolderOpen,
  Home,
  LayoutList,
  Plus,
  Search,
  Settings,
  Target,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react'
import './App.css'

type ReviewStatus = '복습 필요' | '복습 중' | '완료'

type Note = {
  id: number
  title: string
  subject: string
  category: string
  status: ReviewStatus
  wrongCount: number
  due: string
  accent: string
}

const initialNotes: Note[] = [
  { id: 1, title: '정보처리기사 실기', subject: '데이터베이스', category: 'SQL 응용', status: '복습 필요', wrongCount: 3, due: '오늘', accent: 'coral' },
  { id: 2, title: '토익 시험 대비', subject: '영어', category: 'RC 문법', status: '복습 중', wrongCount: 2, due: '12월 24일', accent: 'blue' },
  { id: 3, title: '정보처리기사 실기', subject: '운영체제', category: '프로세스 관리', status: '복습 필요', wrongCount: 4, due: '오늘', accent: 'violet' },
  { id: 4, title: '한국사능력검정시험', subject: '조선시대', category: '세종대왕의 업적', status: '완료', wrongCount: 1, due: '완료', accent: 'green' },
]

const subjects = ['전체 과목', '데이터베이스', '영어', '운영체제', '조선시대']

function App() {
  const [notes, setNotes] = useState(initialNotes)
  const [activeNav, setActiveNav] = useState('대시보드')
  const [subject, setSubject] = useState('전체 과목')
  const [query, setQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [toast, setToast] = useState('')

  const visibleNotes = useMemo(() => notes.filter((note) => {
    const matchesSubject = subject === '전체 과목' || note.subject === subject
    const matchesQuery = `${note.title} ${note.subject} ${note.category}`.includes(query)
    return matchesSubject && matchesQuery
  }), [notes, subject, query])

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2200)
  }

  const addNote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get('title') || '').trim()
    const category = String(form.get('category') || '').trim()
    if (!title || !category) return
    setNotes((current) => [{
      id: Date.now(),
      title,
      subject: String(form.get('subject')),
      category,
      status: '복습 필요',
      wrongCount: Number(form.get('wrongCount') || 1),
      due: '오늘',
      accent: 'coral',
    }, ...current])
    setShowModal(false)
    showToast('오답노트가 추가되었습니다')
  }

  const completeReview = (id: number) => {
    setNotes((current) => current.map((note) => note.id === id ? { ...note, status: '완료', due: '완료' } : note))
    showToast('복습을 완료했어요!')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><BookOpen size={20} strokeWidth={2.4} /></div>
          <span>PassNote</span>
        </div>

        <nav className="nav-list" aria-label="메인 메뉴">
          {([
            ['대시보드', Home],
            ['오답노트', FolderOpen],
            ['복습 일정', CalendarDays],
            ['학습 통계', BarChart3],
            ['시험 관리', Target],
          ] as const).map(([label, Icon]) => (
            <button
              key={String(label)}
              className={`nav-item ${activeNav === label ? 'active' : ''}`}
              onClick={() => setActiveNav(String(label))}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item"><Archive size={18} /><span>보관함</span></button>
          <button className="nav-item"><Settings size={18} /><span>설정</span></button>
          <div className="profile">
            <div className="avatar">김</div>
            <div className="profile-text"><strong>김민준</strong><span>프리미엄 멤버</span></div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <h1>{activeNav}</h1>
          <div className="top-actions">
            <div className="search-box">
              <Search size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="오답노트 검색..." />
            </div>
            <button className="icon-button" aria-label="도움말"><CircleHelp size={20} /></button>
            <button className="icon-button notification" aria-label="알림"><Bell size={20} /><span /></button>
            <button className="add-button" onClick={() => setShowModal(true)}><Plus size={18} /> 오답노트 추가</button>
          </div>
        </header>

        <div className="content">
          <section className="welcome">
            <div>
              <p className="eyebrow">12월 23일 금요일</p>
              <h2>좋은 아침이에요, 민준님!</h2>
              <p>오늘도 한 걸음씩 목표에 가까워지고 있어요.</p>
            </div>
            <button className="review-button" onClick={() => showToast('오늘의 복습을 시작합니다')}>
              <TrendingUp size={18} /> 오늘의 복습 시작
            </button>
          </section>

          <section className="stats-grid">
            <article className="stat-card">
              <div className="stat-icon coral"><LayoutList size={20} /></div>
              <div><span>전체 오답</span><strong>48<span>개</span></strong></div>
              <div className="stat-change">이번 주 +12</div>
            </article>
            <article className="stat-card">
              <div className="stat-icon orange"><CalendarDays size={20} /></div>
              <div><span>오늘 복습</span><strong>8<span>개</span></strong></div>
              <div className="mini-progress"><i style={{ width: '62%' }} /></div>
            </article>
            <article className="stat-card">
              <div className="stat-icon green"><Trophy size={20} /></div>
              <div><span>복습 완성도</span><strong>76<span>%</span></strong></div>
              <div className="stat-change positive">+5% 이번 주</div>
            </article>
            <article className="stat-card streak">
              <div className="stat-icon purple"><Target size={20} /></div>
              <div><span>연속 학습</span><strong>14<span>일</span></strong></div>
              <div className="days"><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
          </section>

          <section className="main-grid">
            <div className="notes-panel">
              <div className="panel-header">
                <div>
                  <h3>최근 오답노트</h3>
                  <p>틀린 문제를 다시 확인하고 확실하게 익혀보세요</p>
                </div>
                <div className="filter-wrap">
                  <select value={subject} onChange={(event) => setSubject(event.target.value)} aria-label="과목 필터">
                    {subjects.map((item) => <option key={item}>{item}</option>)}
                  </select>
                  <ChevronDown size={15} />
                </div>
              </div>

              <div className="note-list">
                {visibleNotes.map((note) => (
                  <article className="note-row" key={note.id}>
                    <div className={`note-accent ${note.accent}`} />
                    <div className="note-main">
                      <div className="note-title">
                        <strong>{note.title}</strong>
                        <span className={`status ${note.status === '완료' ? 'done' : note.status === '복습 중' ? 'studying' : 'need'}`}>{note.status}</span>
                      </div>
                      <p>{note.subject} <b>·</b> {note.category}</p>
                    </div>
                    <div className="note-meta">
                      <span>틀린 횟수 <strong>{note.wrongCount}회</strong></span>
                      <span className="due">{note.due}</span>
                    </div>
                    {note.status !== '완료' ? (
                      <button className="review-small" onClick={() => completeReview(note.id)}>복습하기</button>
                    ) : (
                      <button className="review-small complete">완료됨</button>
                    )}
                  </article>
                ))}
                {visibleNotes.length === 0 && <div className="empty">검색 결과가 없습니다.</div>}
              </div>
              <button className="view-all" onClick={() => setActiveNav('오답노트')}>전체 오답노트 보기</button>
            </div>

            <aside className="right-column">
              <article className="progress-card">
                <div className="panel-header compact">
                  <h3>이번 주 학습량</h3>
                  <button>주간 <ChevronDown size={13} /></button>
                </div>
                <div className="chart">
                  {[58, 78, 48, 88, 68, 42, 70].map((height, index) => (
                    <div className="bar-wrap" key={index}>
                      <div className={`bar ${index === 3 ? 'highlight' : ''}`} style={{ height: `${height}%` }} />
                      <span>{['월','화','수','목','금','토','일'][index]}</span>
                    </div>
                  ))}
                </div>
              </article>

              <article className="goal-card">
                <div className="goal-ring"><div><strong>7</strong><span>/10개</span></div></div>
                <div className="goal-copy"><h3>오늘의 목표</h3><p>오늘 복습할 문제 수</p><span>70% 달성</span></div>
              </article>
            </aside>
          </section>
        </div>
      </main>

      {showModal && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowModal(false)
        }}>
          <form className="modal" onSubmit={addNote}>
            <div className="modal-header"><div><p>새 오답 기록</p><h2>오답노트 추가</h2></div><button type="button" onClick={() => setShowModal(false)}><X size={20} /></button></div>
            <label>시험명<input name="title" placeholder="예: 정보처리기사 실기" required /></label>
            <label>과목<select name="subject">{subjects.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>세부 영역<input name="category" placeholder="예: SQL 응용" required /></label>
            <label>틀린 횟수<input name="wrongCount" type="number" min="1" defaultValue="1" /></label>
            <div className="modal-actions"><button type="button" onClick={() => setShowModal(false)}>취소</button><button type="submit" className="confirm">추가하기</button></div>
          </form>
        </div>
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default App
