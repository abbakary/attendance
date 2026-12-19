'use client'

import { useMemo, useState } from 'react'
import { RoleDashboard } from './role-dashboards'
import { RoleWorkflows } from './role-workflows'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, Bus, CalendarDays,
  Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  ClipboardCheck, Clock3, Download, FileBarChart2, Filter, LayoutDashboard,
  Menu, MoreHorizontal, Plus, QrCode, Search, Settings2, ShieldCheck,
  SlidersHorizontal, Sparkles, UserRound, Users, X, Pencil, Trash2, Eye,
} from 'lucide-react'

type Status = 'Present' | 'Late' | 'Absent' | 'Excused'
type Student = { id: string; name: string; initials: string; className: string; time: string; status: Status; details?: Record<string, string> }
type StudentField = { name: string; type?: 'date' | 'email' | 'tel' | 'number' | 'select' | 'textarea'; options?: string[]; required?: boolean }
type Section = 'Overview' | 'Daily attendance' | 'Students' | 'Forms & records' | 'Reports' | 'Devices' | 'School settings'
type DemoRole = 'System provider' | 'School administrator' | 'Teacher' | 'Parent or guardian' | 'Student' | 'Staff member'

const roleNavigation: Record<DemoRole, Section[]> = {
  'System provider': ['Overview', 'Students', 'Forms & records', 'Reports', 'School settings'],
  'School administrator': ['Overview', 'Daily attendance', 'Students', 'Forms & records', 'Reports', 'Devices', 'School settings'],
  Teacher: ['Overview', 'Daily attendance', 'Students', 'Forms & records', 'Reports'],
  'Parent or guardian': ['Overview', 'Daily attendance', 'Forms & records', 'Reports'],
  Student: ['Overview', 'Daily attendance', 'Forms & records', 'Reports'],
  'Staff member': ['Overview', 'Daily attendance', 'Forms & records', 'Reports', 'Devices'],
}

const initialStudents: Student[] = [
  { id: 'ST-1048', name: 'Amina Mwakalinga', initials: 'AM', className: 'Grade 5 · Blue', time: '07:42 AM', status: 'Present' },
  { id: 'ST-1032', name: 'Daniel Mushi', initials: 'DM', className: 'Grade 4 · Green', time: '07:48 AM', status: 'Present' },
  { id: 'ST-1091', name: 'Neema Joseph', initials: 'NJ', className: 'Grade 6 · Blue', time: '08:06 AM', status: 'Late' },
  { id: 'ST-1017', name: 'Baraka John', initials: 'BJ', className: 'Grade 3 · Red', time: '—', status: 'Absent' },
  { id: 'ST-1076', name: 'Lilian Peter', initials: 'LP', className: 'Grade 5 · Blue', time: '07:51 AM', status: 'Present' },
  { id: 'ST-1059', name: 'Emmanuel Charles', initials: 'EC', className: 'Grade 2 · Yellow', time: '08:12 AM', status: 'Late' },
]

const studentRegistrationFields: StudentField[] = [
  { name: 'Admission number', required: true },
  { name: 'First name', required: true },
  { name: 'Middle name' },
  { name: 'Last name', required: true },
  { name: 'Gender', type: 'select', options: ['Female', 'Male', 'Prefer not to say'] },
  { name: 'Date of birth', type: 'date' },
  { name: 'Nationality' },
  { name: 'Academic year', type: 'number' },
  { name: 'Term', type: 'select', options: ['Term I', 'Term II', 'Term III'] },
  { name: 'Class', type: 'select', options: ['Grade 2 · Yellow', 'Grade 3 · Red', 'Grade 4 · Green', 'Grade 5 · Blue', 'Grade 6 · Blue'] },
  { name: 'Stream' },
  { name: 'Admission date', type: 'date' },
  { name: 'Student category', type: 'select', options: ['Day scholar', 'Boarding'] },
  { name: 'Primary guardian' },
  { name: 'Guardian relationship' },
  { name: 'Guardian phone', type: 'tel' },
  { name: 'Emergency contact', type: 'tel' },
  { name: 'Attendance method', type: 'select', options: ['QR card', 'RFID', 'Manual'] },
  { name: 'Medical emergency notes', type: 'textarea' },
]

const navigation: { label: Section; icon: typeof LayoutDashboard; group: string }[] = [
  { label: 'Overview', icon: LayoutDashboard, group: 'SCHOOL' },
  { label: 'Daily attendance', icon: ClipboardCheck, group: 'SCHOOL' },
  { label: 'Students', icon: Users, group: 'PEOPLE' },
  { label: 'Forms & records', icon: ClipboardCheck, group: 'PEOPLE' },
  { label: 'Reports', icon: FileBarChart2, group: 'INSIGHTS' },
  { label: 'Devices', icon: QrCode, group: 'OPERATIONS' },
  { label: 'School settings', icon: Settings2, group: 'OPERATIONS' },
]

const chartBars = [62, 75, 68, 82, 73, 88, 79, 68, 91, 78, 85, 72, 90, 81, 69, 86, 74, 92, 79, 84, 70, 89, 76, 94, 82, 73, 88, 78]
const activity = [
  { name: 'Amina Mwakalinga', detail: 'Grade 5 · Main entrance', time: '07:42 AM', initials: 'AM', status: 'Checked in' },
  { name: 'Daniel Mushi', detail: 'Grade 4 · Main entrance', time: '07:48 AM', initials: 'DM', status: 'Checked in' },
  { name: 'Neema Joseph', detail: 'Grade 6 · North gate', time: '08:06 AM', initials: 'NJ', status: 'Late arrival' },
  { name: 'Lilian Peter', detail: 'Grade 5 · Main entrance', time: '07:51 AM', initials: 'LP', status: 'Checked in' },
]

function Avatar({ initials, small = false }: { initials: string; small?: boolean }) {
  return <span className={`avatar ${small ? 'avatar-small' : ''}`} aria-hidden="true">{initials}</span>
}

function StatusPill({ status }: { status: Status | string }) {
  const style = status === 'Present' || status === 'Checked in' ? 'status-present' : status === 'Late' || status === 'Late arrival' ? 'status-late' : status === 'Absent' ? 'status-absent' : 'status-excused'
  return <span className={`status-pill ${style}`}><span className="status-dot" />{status}</span>
}

function Metric({ label, value, change, icon: Icon, tone = 'green' }: { label: string; value: string; change: string; icon: typeof Users; tone?: string }) {
  return (
    <article className="metric-card">
      <div className="metric-top"><span className="metric-label">{label}</span><span className={`metric-icon ${tone}`}><Icon size={17} strokeWidth={1.8} /></span></div>
      <div className="metric-bottom"><strong>{value}</strong><span className="metric-change"><ArrowUpRight size={13} />{change}</span></div>
    </article>
  )
}

function TrendChart() {
  return (
    <div className="trend-chart" aria-label="Attendance trend over the past four weeks">
      <div className="chart-grid"><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div>
      <div className="chart-bars">
        {chartBars.map((height, index) => <div className="chart-bar-wrap" key={index}><span className={`chart-bar ${index === 23 ? 'chart-bar-current' : ''}`} style={{ height: `${height}%` }} /></div>)}
      </div>
      <div className="chart-labels"><span>Nov 24</span><span>Dec 01</span><span>Dec 08</span><span>Dec 15</span><span>Today</span></div>
    </div>
  )
}

export function SchoolApp() {
  const [section, setSection] = useState<Section>('Overview')
  const [role, setRole] = useState<DemoRole>('School administrator')
  const [students, setStudents] = useState(initialStudents)
  const [search, setSearch] = useState('')
  const [showAddStudent, setShowAddStudent] = useState(false)
  const [studentModalMode, setStudentModalMode] = useState<'add' | 'edit' | 'view'>('add')
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null)
  const [studentForm, setStudentForm] = useState<Record<string, string>>(() => Object.fromEntries(studentRegistrationFields.map((field) => [field.name, ''])))
  const [notice, setNotice] = useState('')
  const [period, setPeriod] = useState('This week')
  const [mobileNav, setMobileNav] = useState(false)

  const filteredStudents = useMemo(() => students.filter((student) => `${student.name} ${student.id} ${student.className}`.toLowerCase().includes(search.toLowerCase())), [students, search])
  const markedCount = students.filter((student) => student.status !== 'Absent').length

  function announce(message: string) {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3200)
  }

  function markClassPresent() {
    setStudents((current) => current.map((student) => student.status === 'Absent' ? { ...student, status: 'Present', time: '08:24 AM' } : student))
    announce('Register saved. Unmarked students are now present.')
  }

  function openStudentForm(mode: 'add' | 'edit' | 'view', student?: Student) {
    setStudentModalMode(mode)
    setEditingStudentId(student?.id ?? null)
    const [firstName = '', ...lastParts] = (student?.name ?? '').split(/\s+/)
    setStudentForm({
      ...Object.fromEntries(studentRegistrationFields.map((field) => [field.name, ''])),
      ...(student?.details ?? {}),
      'Admission number': student?.details?.['Admission number'] ?? student?.id ?? '',
      'First name': student?.details?.['First name'] ?? firstName,
      'Last name': student?.details?.['Last name'] ?? lastParts.pop() ?? '',
      'Middle name': student?.details?.['Middle name'] ?? lastParts.join(' '),
      Class: student?.className ?? 'Grade 5 · Blue',
    })
    setShowAddStudent(true)
  }

  function saveStudent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (studentModalMode === 'view') return
    const details = Object.fromEntries(studentRegistrationFields.map((field) => [field.name, (studentForm[field.name] ?? '').trim()]))
    const name = [details['First name'], details['Middle name'], details['Last name']].filter(Boolean).join(' ')
    if (!name) return
    const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
    if (studentModalMode === 'edit' && editingStudentId) {
      setStudents((current) => current.map((student) => student.id === editingStudentId ? { ...student, name, initials, className: details.Class, details } : student))
      announce(`${name}’s demo record was updated.`)
    } else {
      const admissionNumber = details['Admission number'] || `ST-${1100 + Date.now() % 8000}`
      const student: Student = { id: admissionNumber, name, initials, className: details.Class, time: '—', status: 'Absent', details }
      setStudents((current) => [student, ...current])
      announce(`${student.name} added to the sample directory.`)
    }
    setShowAddStudent(false)
    setSection('Students')
  }

  function deleteStudent(student: Student) {
    setStudents((current) => current.filter((item) => item.id !== student.id))
    announce(`${student.name} was removed from the sample directory.`)
  }

  function exportStudents() {
    const rows = [['Admission number', 'Student name', 'Class', 'Arrival', 'Attendance status'], ...students.map((student) => [student.id, student.name, student.className, student.time, student.status])]
    const csv = rows.map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(',')).join('\n')
    const fileUrl = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = fileUrl
    link.download = 'smartattend-sample-attendance.csv'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(fileUrl), 0)
    announce('Sample attendance CSV downloaded.')
  }

  function checkInStudent() {
    const next = students.find((student) => student.status === 'Absent')
    if (!next) return announce('All demo students are already marked present.')
    setStudents((current) => current.map((student) => student.id === next.id ? { ...student, status: 'Present', time: '08:24 AM' } : student))
    announce(`${next.name} checked in · recorded manually.`)
  }

  const pageTitle = section === 'Overview' ? role === 'School administrator' ? 'Good morning, Sarah' : `Good morning, ${role}` : section
  const pageSubtitle = section === 'Overview' ? role === 'School administrator' ? 'Here’s what’s happening at your school today.' : 'Your sample workspace is tailored to the role you selected.' : section === 'Daily attendance' ? 'Review arrivals and complete today’s school register.' : section === 'Students' ? 'Manage student records and enrollment.' : section === 'Reports' ? 'Understand attendance patterns across your school.' : section === 'Forms & records' ? 'Complete the forms and manage records available to your role.' : section === 'Devices' ? 'Monitor attendance devices and scanning stations.' : 'Configure your school attendance preferences.'
  const visibleNavigation = roleNavigation[role]

  return (
    <main className="app-frame">
      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup"><span className="brand-mark"><Activity size={19} strokeWidth={2.3} /></span><span className="brand-name">smart<span>attend</span><small> SCHOOL PLATFORM</small></span><button className="mobile-close icon-button" aria-label="Close navigation" onClick={() => setMobileNav(false)}><X size={18} /></button></div>
        <button className="school-switcher" onClick={() => announce('You are viewing Greenfield Primary School.') }><span className="school-emblem">G</span><span className="school-label"><strong>Greenfield Primary</strong><small>Dar es Salaam, TZ</small></span><ChevronDown size={15} className="switch-chevron" /></button>
        <nav className="side-nav" aria-label="Main navigation">
          {['SCHOOL', 'PEOPLE', 'INSIGHTS', 'OPERATIONS'].map((group) => { const items = navigation.filter((item) => item.group === group && visibleNavigation.includes(item.label)); return items.length ? <div className="nav-group" key={group}><p className="nav-group-title">{group}</p>{items.map(({ label, icon: Icon }) => <button key={label} className={`nav-link ${section === label ? 'nav-link-active' : ''}`} onClick={() => { setSection(label); setMobileNav(false) }}><Icon size={17} strokeWidth={1.8} /><span>{label}</span>{label === 'Daily attendance' && <span className="nav-count">3</span>}</button>)}</div> : null})}
        </nav>
        <div className="sidebar-bottom"><div className="help-card"><span className="help-icon"><CircleHelp size={17} /></span><strong>Need a hand?</strong><p>Explore the quick-start guide to get the most out of SmartAttend.</p><button onClick={() => announce('Quick-start guide is ready for your school administrator.')}>Open help center <ArrowRight size={13} /></button></div><div className="profile-row"><Avatar initials={role === 'School administrator' ? 'SK' : role.slice(0, 2).toUpperCase()} /><span className="profile-copy"><strong>{role === 'School administrator' ? 'Sarah Kimaro' : `${role} demo`}</strong><small>{role}</small></span><MoreHorizontal size={18} /></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu size={20} /></button><span className="breadcrumb">Greenfield Primary <ChevronRight size={14} /> <strong>{section}</strong></span></div><div className="topbar-right"><span className="today-chip"><span className="live-dot" />Demo school · Sample data</span><label className="role-switch-label"><span className="role-switch-caption" aria-hidden="true">VIEW AS</span><span className="sr-only">Preview as role</span><select aria-label="Preview as role" value={role} onChange={(event) => { const nextRole = event.target.value as DemoRole; setRole(nextRole); setSection('Overview'); setMobileNav(false) }}>{Object.keys(roleNavigation).map((option) => <option key={option}>{option}</option>)}</select></label><button className="icon-button notification-button" aria-label="Notifications" onClick={() => announce('You are all caught up on sample notifications.')}><Bell size={18} /><i /></button><span className="topbar-divider" /><span className="user-mini"><Avatar initials={role === 'School administrator' ? 'SK' : role.slice(0, 2).toUpperCase()} small /><span>{role === 'School administrator' ? 'Sarah Kimaro' : `${role} demo`}</span></span></div></header>

        <div className="content-wrap">
          <div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-dot" />FRIDAY, DECEMBER 19, 2026</div><h1>{pageTitle}{section === 'Overview' && <span className="wave">,</span>}</h1><p>{pageSubtitle}</p></div><div className={`heading-actions ${section === 'Forms & records' ? 'workflow-heading-actions' : ''}`}>{role === 'School administrator' && section !== 'Forms & records' && <button className="button button-outline" onClick={exportStudents}><Download size={15} /> Export</button>}{section === 'Students' ? role === 'School administrator' && <button className="button button-primary" onClick={() => openStudentForm('add')}><Plus size={16} />Add student</button> : (role === 'School administrator' || role === 'Teacher') && (section === 'Overview' || section === 'Daily attendance') && <button className="button button-primary" onClick={checkInStudent}><Plus size={16} />Record attendance</button>}</div></div>

          {section === 'Overview' && (role === 'School administrator' ? <>
            <div className="overview-banner"><div className="banner-symbol"><CalendarDays size={19} /></div><div className="banner-copy"><strong>Term 3 · Week 8</strong><span>There are 12 school days left in this term.</span></div><button onClick={() => setSection('School settings')}>View school calendar <ArrowRight size={14} /></button></div>
            <div className="metrics-grid"><Metric label="Students enrolled" value="1,248" change="12 this term" icon={Users} /><Metric label="Present today" value="1,142" change="91.5% of school" icon={CheckCircle2} /><Metric label="Late arrivals" value="38" change="↓ 6 from yesterday" icon={Clock3} tone="amber" /><Metric label="Unverified" value="68" change="Needs review" icon={ShieldCheck} tone="muted" /></div>
            <div className="dashboard-grid"><article className="panel attendance-panel"><div className="panel-heading"><div><h2>Attendance overview</h2><p>Daily attendance across the school</p></div><button className="select-button" onClick={() => setPeriod(period === 'This week' ? 'This month' : 'This week')}>{period}<ChevronDown size={14} /></button></div><div className="chart-summary"><div><strong>91.5<span>%</span></strong><small><span className="positive-change"><ArrowUpRight size={13} />2.4%</span> vs. last period</small></div><span className="chart-legend"><i /> Attendance</span></div><TrendChart /></article>
              <article className="panel class-panel"><div className="panel-heading"><div><h2>By class</h2><p>Attendance rate today</p></div><button className="icon-button panel-more" aria-label="More class options" onClick={() => setSection('Reports')}><MoreHorizontal size={19} /></button></div><div className="class-list">{[{ name: 'Grade 5 · Blue', count: '32 / 34', rate: 94 }, { name: 'Grade 4 · Green', count: '29 / 32', rate: 91 }, { name: 'Grade 6 · Blue', count: '27 / 31', rate: 87 }, { name: 'Grade 3 · Red', count: '30 / 34', rate: 88 }].map((item) => <div className="class-row" key={item.name}><div className="class-row-top"><strong>{item.name}</strong><span>{item.rate}% <small>{item.count}</small></span></div><div className="progress-track"><span style={{ width: `${item.rate}%` }} /></div></div>)}</div><button className="text-link" onClick={() => setSection('Reports')}>View class report <ArrowRight size={14} /></button></article>
            </div>
            <div className="lower-grid"><article className="panel activity-panel"><div className="panel-heading"><div><h2>Live attendance</h2><p>Latest student check-ins <span className="live-inline"><i /> LIVE</span></p></div><button className="text-link" onClick={() => setSection('Daily attendance')}>View register <ArrowRight size={14} /></button></div><div className="activity-list">{activity.map((item) => <div className="activity-row" key={item.name}><Avatar initials={item.initials} small /><div className="activity-person"><strong>{item.name}</strong><small>{item.detail}</small></div><StatusPill status={item.status} /><time>{item.time}</time></div>)}</div><button className="mobile-all-link" onClick={() => setSection('Daily attendance')}>View all activity <ArrowRight size={14} /></button></article>
              <article className="panel device-panel"><div className="panel-heading"><div><h2>School devices</h2><p>Scanning station health</p></div><button className="icon-button panel-more" aria-label="Open devices" onClick={() => setSection('Devices')}><ArrowRight size={16} /></button></div><div className="device-summary"><span className="device-icon"><QrCode size={18} /></span><div><strong>3 of 4 online</strong><small>Last sync · 2 min ago</small></div><span className="online-indicator"><i />Online</span></div><div className="device-alert"><span className="alert-dot" /><span><strong>North gate scanner</strong><small>Connection interrupted · 8:14 AM</small></span><button aria-label="View device issue" onClick={() => setSection('Devices')}><ArrowRight size={15} /></button></div><button className="text-link" onClick={() => setSection('Devices')}>Manage devices <ArrowRight size={14} /></button></article></div>
          </> : <RoleDashboard role={role} onNavigate={setSection} />)}

          {section === 'Daily attendance' && <><div className="register-summary"><div className="register-summary-copy"><span className="register-icon"><ClipboardCheck size={19} /></span><div><strong>Morning arrival register</strong><small>School gate · Attendance window 6:30–9:00 AM</small></div></div><div className="register-progress"><span>{markedCount} of {students.length} sample records verified</span><div className="progress-track"><span style={{ width: `${Math.min(100, Math.round((1142 / 1248) * 100))}%` }} /></div></div><button className="button button-primary" onClick={markClassPresent}><Check size={15} /> Mark remaining present</button></div><div className="metrics-grid compact-metrics"><Metric label="Present" value="1,142" change="91.5% of total" icon={CheckCircle2} /><Metric label="Late" value="38" change="After 7:45 AM" icon={Clock3} tone="amber" /><Metric label="Absent" value="42" change="Pending verification" icon={UserRound} tone="muted" /><Metric label="Excused" value="26" change="Approved today" icon={ShieldCheck} /></div><div className="panel table-panel"><div className="table-toolbar"><div><h2>Student register</h2><p>Today · Friday, December 19</p></div><div className="toolbar-controls"><label className="search-box"><Search size={16} /><input aria-label="Search students" placeholder="Search students..." value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label><button className="button button-outline filter-button" onClick={() => announce('Showing all attendance statuses.')}><Filter size={15} /> Filter</button><button className="icon-button export-icon" aria-label="Export register" onClick={exportStudents}><Download size={16} /></button></div></div><div className="table-scroll"><table><thead><tr><th><input type="checkbox" aria-label="Select all students" /></th><th>STUDENT</th><th>CLASS</th><th>ARRIVAL</th><th>STATUS</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{filteredStudents.map((student) => <tr key={student.id}><td><input type="checkbox" aria-label={`Select ${student.name}`} /></td><td><div className="student-cell"><Avatar initials={student.initials} small /><span><strong>{student.name}</strong><small>{student.id}</small></span></div></td><td>{student.className}</td><td>{student.time}</td><td><select className="attendance-status-select" aria-label={`Update ${student.name} attendance status`} value={student.status} onChange={(event) => { const status = event.target.value as Status; setStudents((current) => current.map((item) => item.id === student.id ? { ...item, status, time: status === 'Present' || status === 'Late' ? item.time === '—' ? '08:24 AM' : item.time : '—' } : item)); announce(`${student.name} marked ${status.toLowerCase()}.`) }}><option>Present</option><option>Late</option><option>Absent</option><option>Excused</option></select></td><td><button className="row-action" aria-label={`More options for ${student.name}`} onClick={() => announce(`Attendance record for ${student.name} is up to date.`)}><MoreHorizontal size={18} /></button></td></tr>)}</tbody></table>{filteredStudents.length === 0 && <div className="empty-state">No students match “{search}”. Try another name or admission number.</div>}</div><div className="table-footer"><span>Showing {filteredStudents.length} of 1,248 students</span><div><button aria-label="Previous page" disabled><ChevronLeft size={16} /></button><span>1</span><button aria-label="Next page" onClick={() => announce('You are viewing the first page of demo records.')}><ChevronRight size={16} /></button></div></div></div></>}

          {section === 'Students' && <div className="panel table-panel students-panel"><div className="table-toolbar"><div><h2>Student directory</h2><p>{students.length} sample records · Changes stay in this browser session</p></div><div className="toolbar-controls"><label className="search-box"><Search size={16} /><input aria-label="Search students" placeholder="Search by name, class or ID" value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label><button className="button button-outline filter-button" onClick={() => announce('All grade levels are selected.') }><SlidersHorizontal size={15} /> Class</button></div></div><div className="table-scroll"><table><thead><tr><th><input type="checkbox" aria-label="Select all students" /></th><th>STUDENT</th><th>CLASS</th><th>ADMISSION NO.</th><th>ATTENDANCE</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{filteredStudents.map((student, index) => <tr key={student.id}><td><input type="checkbox" aria-label={`Select ${student.name}`} /></td><td><div className="student-cell"><Avatar initials={student.initials} small /><span><strong>{student.name}</strong><small>{index % 2 === 0 ? 'Active enrollment' : 'Parent linked'}</small></span></div></td><td>{student.className}</td><td>{student.id}</td><td><span className="attendance-rate">{[96, 89, 94, 78, 98, 91][index % 6]}%</span></td><td><div className="student-row-actions"><button className="row-action" aria-label={`View ${student.name}`} onClick={() => openStudentForm('view', student)}><Eye size={15} /></button>{role === 'School administrator' && <><button className="row-action" aria-label={`Edit ${student.name}`} onClick={() => openStudentForm('edit', student)}><Pencil size={15} /></button><button className="row-action row-action-danger" aria-label={`Delete ${student.name}`} onClick={() => { if (window.confirm(`Remove ${student.name} from this sample directory?`)) deleteStudent(student) }}><Trash2 size={15} /></button></>}</div></td></tr>)}</tbody></table>{filteredStudents.length === 0 && <div className="empty-state">No students found. Adjust your search and try again.</div>}</div><div className="table-footer"><span>Showing {filteredStudents.length} of 1,248 students</span><div><button aria-label="Previous page" disabled><ChevronLeft size={16} /></button><span>1</span><button aria-label="Next page" onClick={() => announce('You are viewing the first page of demo records.')}><ChevronRight size={16} /></button></div></div></div>}

          {section === 'Forms & records' && <RoleWorkflows role={role} onNotice={announce} />}

          {section === 'Reports' && <><div className="report-filter panel"><div><span className="report-filter-icon"><FileBarChart2 size={18} /></span><span><strong>Attendance report</strong><small>School-wide · Term 3 · December 2026</small></span></div><button className="button button-outline" onClick={() => setPeriod(period === 'This week' ? 'This month' : 'This week')}><CalendarDays size={15} />{period}<ChevronDown size={14} /></button></div><div className="metrics-grid"><Metric label="Average attendance" value="91.5%" change="↑ 2.4% vs. last term" icon={Activity} /><Metric label="Days in session" value="48" change="Of 60 school days" icon={CalendarDays} tone="muted" /><Metric label="Students at risk" value="24" change="Below 80% attendance" icon={ArrowDownRight} tone="amber" /><Metric label="Registers submitted" value="96%" change="24 of 25 classes" icon={ClipboardCheck} /></div><div className="report-grid"><article className="panel report-chart-panel"><div className="panel-heading"><div><h2>Attendance over time</h2><p>Daily school attendance · Term 3</p></div><button className="select-button" onClick={() => announce('Daily view selected.')}>Daily <ChevronDown size={14} /></button></div><div className="chart-summary"><div><strong>91.5<span>%</span></strong><small><span className="positive-change"><ArrowUpRight size={13} />2.4%</span> vs. previous term</small></div></div><TrendChart /></article><article className="panel report-insights"><div className="insight-heading"><span><Sparkles size={17} /></span><div><h2>Attendance insights</h2><p>Patterns worth a closer look</p></div></div><div className="insight-item"><span className="insight-number">01</span><div><strong>Grade 6 attendance improved</strong><p>Up 4.2% over the last two weeks.</p></div><ArrowUpRight size={15} /></div><div className="insight-item"><span className="insight-number">02</span><div><strong>Monday absences trend higher</strong><p>12 students absent on Mondays on average.</p></div><ArrowRight size={15} /></div><div className="insight-item"><span className="insight-number">03</span><div><strong>24 students need support</strong><p>Attendance below the 80% school threshold.</p></div><ArrowRight size={15} /></div></article></div><article className="panel report-breakdown"><div className="panel-heading"><div><h2>Class attendance breakdown</h2><p>Compare attendance across grade levels</p></div><button className="button button-outline" onClick={exportStudents}><Download size={15} /> Export report</button></div><div className="class-report-list">{[{ name: 'Grade 5', rate: 94, present: '186 / 198 students' }, { name: 'Grade 4', rate: 91, present: '177 / 194 students' }, { name: 'Grade 6', rate: 87, present: '169 / 194 students' }].map((row) => <div className="class-report-row" key={row.name}><strong>{row.name}</strong><div className="progress-track"><span style={{ width: `${row.rate}%` }} /></div><span>{row.rate}%</span><small>{row.present}</small></div>)}</div></article></>}

          {section === 'Devices' && <><div className="device-summary-banner"><span className="device-icon"><QrCode size={20} /></span><div><strong>Attendance devices</strong><p>3 devices are online and syncing attendance events.</p></div><button className="button button-primary" onClick={() => announce('Device setup wizard opened in demo mode.') }><Plus size={16} /> Add device</button></div><div className="device-grid">{[{ name: 'Main entrance scanner', location: 'Main gate · QR scanner', id: 'QR-001', status: 'Online', sync: 'Synced 2 min ago' }, { name: 'Staff entrance', location: 'Staff gate · RFID reader', id: 'RFID-002', status: 'Online', sync: 'Synced 4 min ago' }, { name: 'Assembly hall', location: 'East wing · QR scanner', id: 'QR-003', status: 'Online', sync: 'Synced 8 min ago' }, { name: 'North gate scanner', location: 'North gate · QR scanner', id: 'QR-004', status: 'Offline', sync: 'Last seen 8:14 AM' }].map((device) => <article className="panel device-card" key={device.id}><div className="device-card-top"><span className="device-icon"><QrCode size={18} /></span><button className="row-action" aria-label={`Options for ${device.name}`} onClick={() => announce(`${device.name} settings opened.`)}><MoreHorizontal size={18} /></button></div><h2>{device.name}</h2><p>{device.location}</p><div className="device-card-bottom"><span>{device.id}</span><span className={device.status === 'Online' ? 'device-status-online' : 'device-status-offline'}><i />{device.status}</span></div><div className="device-sync">{device.status === 'Online' ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}{device.sync}</div></article>)}</div></>}

          {section === 'School settings' && <div className="settings-layout"><aside className="settings-menu panel"><button className="settings-menu-active"><Settings2 size={16} /> General</button><button onClick={() => announce('Attendance policies are shown in the General section.') }><ClipboardCheck size={16} /> Attendance policies</button><button onClick={() => announce('Parent notification preferences are shown in the General section.') }><Bell size={16} /> Notifications</button><button onClick={() => announce('Transport attendance is available in the next release.') }><Bus size={16} /> Attendance contexts</button></aside><div className="panel settings-panel"><div className="settings-section"><h2>School profile</h2><p>Basic information used across your attendance reports.</p><div className="settings-fields"><label>School name<input value="Greenfield Primary School" readOnly /></label><label>School timezone<input value="Africa/Dar_es_Salaam (EAT)" readOnly /></label><label>School type<input value="Day school" readOnly /></label></div></div><div className="settings-section"><h2>Morning arrival policy</h2><p>Set the times used to interpret daily check-ins.</p><div className="policy-row"><div><strong>Attendance opens</strong><small>Students can start checking in</small></div><strong>6:30 AM</strong></div><div className="policy-row"><div><strong>Expected arrival</strong><small>Check-ins after this time are late</small></div><strong>7:45 AM</strong></div><div className="policy-row"><div><strong>Register locks</strong><small>Corrections require administrator approval</small></div><strong>9:00 AM</strong></div></div><div className="settings-section"><h2>Enabled attendance methods</h2><p>Choose how attendance is captured at your school.</p><div className="method-pills"><span><Check size={14} /> QR cards</span><span><Check size={14} /> Teacher register</span><span><Check size={14} /> Manual check-in</span></div></div><button className="button button-primary settings-save" onClick={() => announce('School preferences saved in this demo session.')}>Save preferences</button></div></div>}
        </div>
      </section>

      {notice && <div className="toast-notice" role="status"><CheckCircle2 size={18} /><span>{notice}</span><button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={15} /></button></div>}
      {showAddStudent && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowAddStudent(false) }}><section className="student-modal workflow-modal" role="dialog" aria-modal="true" aria-labelledby="add-student-title"><div className="modal-heading"><div><span className="modal-kicker">STUDENT ENROLLMENT · {role.toUpperCase()}</span><h2 id="add-student-title">{studentModalMode === 'add' ? 'Register a student' : studentModalMode === 'edit' ? 'Edit student record' : 'Student enrollment record'}</h2><p>{studentModalMode === 'view' ? 'Enrollment and guardian details for this sample student.' : 'Complete the enrollment, guardian, and attendance details. Saved in this demo session.'}</p></div><button className="icon-button" aria-label="Close dialog" onClick={() => setShowAddStudent(false)}><X size={18} /></button></div><form onSubmit={saveStudent}><div className="workflow-fields">{studentRegistrationFields.map((field, index) => <label className={`form-field ${field.type === 'textarea' ? 'workflow-field-wide' : ''}`} key={field.name}>{field.name}{field.required && ' *'}{field.type === 'select' ? <select required={field.required} disabled={studentModalMode === 'view'} value={studentForm[field.name] ?? ''} onChange={(event) => setStudentForm((current) => ({ ...current, [field.name]: event.target.value }))}><option value="">Select…</option>{field.options?.map((option) => <option key={option}>{option}</option>)}</select> : field.type === 'textarea' ? <textarea rows={3} readOnly={studentModalMode === 'view'} value={studentForm[field.name] ?? ''} onChange={(event) => setStudentForm((current) => ({ ...current, [field.name]: event.target.value }))} /> : <input autoFocus={index === 0} type={field.type ?? 'text'} required={field.required} readOnly={studentModalMode === 'view'} value={studentForm[field.name] ?? ''} onChange={(event) => setStudentForm((current) => ({ ...current, [field.name]: event.target.value }))} />}</label>)}</div><div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setShowAddStudent(false)}>{studentModalMode === 'view' ? 'Close' : 'Cancel'}</button>{studentModalMode !== 'view' && <button type="submit" className="button button-primary">{studentModalMode === 'edit' ? <Pencil size={15} /> : <Plus size={15} />}{studentModalMode === 'edit' ? 'Save changes' : 'Register student'}</button>}</div></form></section></div>}
    </main>
  )
}
