"""Rebuilds every page of the Quantum-AI Innovators Lab site from this one file.

Usage (from the repository root):   python3 _tools/build_pages.py
Edit the text and data below, run the command, then commit the changed .html files.
Note: running it overwrites the .html pages, so make content edits here, not in the pages.
"""
import html, os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = html.escape
EMAIL = "mhossainfaruk@uca.edu"
LAB = "Quantum-AI Innovators Lab"
SLOGAN = "Where Future Innovators Begin"   # short line under the name in the header and footer
VISITS = '<button type="button" class="visits{cls}" data-visits hidden aria-haspopup="dialog" aria-label="Visitor statistics"><span class="live" aria-hidden="true"></span><span class="v-item"><b data-v="visitors">0</b> visitors</span><span class="v-item"><b data-v="pageviews">0</b> page views</span><span class="v-item" hidden><b data-v="countries">0</b> countries</span><span class="v-open" aria-hidden="true">Insights<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></button>'
QSHIELD = "https://jobair-hossain.github.io/Q-Shield-Lab/index.html"   # the research lab that created this initiative
SITE_URL = "https://jobair-hossain.github.io/QAI-Innovators-Lab/"
REG_2026 = "https://securelb.imodules.com/s/1618/bp21/interior.aspx?sid=1618&gid=1&pgid=2561&cid=4945"

# ---------------------------------------------------------------- icons
P = {
 'arrow': 'M5 12h14M13 6l6 6-6 6', 'ext': 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
 'chev': 'M6 9l6 6 6-6', 'menu': 'M4 7h16M4 12h16M4 17h16',
 'sun': 'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
 'moon': 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
 'ai': 'M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M7 6h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM10 10h4v4h-4z',
 'shield': 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
 'life': 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
 'calendar': 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', 'clock': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
 'pin': 'M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
 'users': 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14c2 .6 3 2.8 3 6',
 'tag': 'M3 12V4h8l9 9-8 8zM7.5 7.5h.01', 'book': 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',
 'code': 'M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14',
 'game': 'M6 9h12a4 4 0 0 1 0 8c-1.5 0-2.5-1-3-2H9c-.5 1-1.5 2-3 2a4 4 0 0 1 0-8zM8 11v4M6 13h4M15.5 12.5h.01M17.5 14h.01',
 'mail': 'M3 6h18v12H3zM3 7l9 6 9-6', 'spark': 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
 'school': 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
 'gift': 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0',
 'rocket': 'M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5M9 15l-3-3c1-4 4-8 11-9-1 7-5 10-9 11zM15 9h.01',
 'check': 'M5 12l5 5 9-10', 'flask': 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9',
 'globe': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
 'bulb': 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
 'star': 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
 'db': 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
 'lock': 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3', 'eye': 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
 'chat': 'M4 5h16v11H9l-5 4z', 'flag': 'M5 21V4M5 4h11l-2 4 2 4H5', 'target': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 11.5v1',
 'coins': 'M8 8c3.3 0 6-1.1 6-2.5S11.3 3 8 3 2 4.1 2 5.5 4.7 8 8 8zM2 5.5v4C2 10.9 4.7 12 8 12M2 9.5v4C2 14.9 4.7 16 8 16M16 12c3.3 0 6-1.1 6-2.5S19.3 7 16 7s-6 1.1-6 2.5S12.7 12 16 12zM10 9.5v9c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-9M10 14c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5',
 'compass': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z', 'layers': 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
 'link': 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
 'chart': 'M4 20V10M10 20V4M16 20v-7M22 20H2', 'hand': 'M7 11V6a1.5 1.5 0 0 1 3 0v5M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9a1.5 1.5 0 0 1 3 0v4.5A7.5 7.5 0 0 1 11.5 21h-.5a6 6 0 0 1-5-2.7L3.6 14a1.6 1.6 0 0 1 2.6-1.8L7 13',
}
def icon(n, cls='ic'):
    if n == 'atom':
        inner = '<circle cx="12" cy="12" r="1.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-60 12 12)"/>'
    else:
        inner = f'<path d="{P[n]}"/>'
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{inner}</svg>'

def logo(uid):
    return f'''<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lg{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1E6BFF"/><stop offset="1" stop-color="#7357FF"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#lg{uid})"/><g fill="none" stroke="#fff" stroke-width="1.8" stroke-opacity=".6"><ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(-32 24 24)"/><ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(32 24 24)"/></g><path d="M24 14.5l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z" fill="#FFC23D"/><circle cx="38.2" cy="15.6" r="2.7" fill="#4BE3A3"/><circle cx="9.8" cy="32.4" r="2.2" fill="#6FD3FF"/></svg>'''

# ---------------------------------------------------------------- data
PROGRAMS = {
 'ai': dict(name='AI Innovators Lab', short='Artificial Intelligence', file='program-ai.html', icon='ai', tag='Flagship program',
   title='Build, train and question intelligent systems',
   blurb='From first patterns to real machine-learning projects. Students learn how AI works, build their own models and ask when AI should and should not be trusted.',
   areas=[('Python', 'code', 'The friendly programming language behind most AI work.'), ('Artificial intelligence', 'bulb', 'How computers sense, reason and make decisions.'), ('Machine learning', 'chart', 'Teaching computers with examples instead of hand-written rules.'), ('Generative AI', 'spark', 'How tools that write and draw work, and where they go wrong.'), ('Responsible AI', 'shield', 'Fairness, privacy, honesty, and knowing when not to use AI.')]),
 'cyber': dict(name='Cyber Innovators Lab', short='Cybersecurity', file='program-cyber.html', icon='shield', tag='Program',
   title='Protect people, data and systems',
   blurb='Online safety and privacy for the youngest learners, and cryptography and ethical hacking in safe practice labs for teens and college students.',
   areas=[('Online safety', 'users', 'Smart habits, trusted adults and kindness online.'), ('Digital privacy', 'eye', 'What to share, what to keep, and who is watching.'), ('Ethical hacking', 'flag', 'Finding weaknesses legally, in practice labs, so they can be fixed.'), ('Cryptography', 'lock', 'From secret-code wheels to the math behind secure websites.'), ('Cybersecurity fundamentals', 'globe', 'How networks, devices and attacks really work.')]),
 'quantum': dict(name='Quantum Innovators Lab', short='Quantum Computing', file='program-quantum.html', icon='atom', tag='Program',
   title='Explore the rules of the very small',
   blurb='Qubits, superposition and entanglement made visual and hands-on, leading to programming real quantum circuits.',
   areas=[('Quantum foundations', 'bulb', 'Why the tiny world follows surprising rules.'), ('Qubits', 'atom', 'The quantum version of a bit, and why it is so powerful.'), ('Quantum circuits', 'layers', 'Gates, superposition, measurement and entanglement.'), ('Quantum programming', 'code', 'Writing and running circuits with Python and Qiskit.')]),
 'life': dict(name='Life Innovators Lab', short='Life Skills', file='program-life.html', icon='life', tag='Program',
   title='Grow the human skills behind every innovator',
   blurb='Honest choices, teamwork, leadership and money sense, taught through story games, reflection and real team projects.',
   areas=[('Critical thinking', 'bulb', 'Asking good questions before deciding.'), ('Communication', 'chat', 'Listening, speaking up and repairing mistakes.'), ('Leadership', 'flag', 'Guiding a team and lifting others up.'), ('Teamwork', 'users', 'Sharing the work and the credit.'), ('Financial literacy', 'coins', 'Earning, saving, spending and sharing wisely.'), ('Ethics', 'shield', 'Honesty, fairness and responsibility, online and off.'), ('Decision-making', 'compass', 'Seeing where today\'s choices lead tomorrow.')]),
}
ORDER = ['ai', 'cyber', 'quantum', 'life']
PATHS = [('young', 'Young Explorers', '8–11', 'Games, visual learning and interactive activities', 'game'),
         ('junior', 'Junior Innovators', '12–14', 'Guided experiments and introductory programming', 'flask'),
         ('advanced', 'Advanced Innovators', '15–18', 'Technical projects, programming and problem-solving', 'rocket'),
         ('college', 'College Innovators', '18+', 'Advanced laboratories, research and technical workshops', 'school')]
CURR = {
 'ai': {
  'young': (["What AI is, and what it isn't", 'Teaching computers with examples', 'Spotting patterns in pictures and sounds', 'AI helpers in everyday life', 'Being smart and safe with AI'], 'Train a picture sorter that tells thumbs-up from thumbs-down, then try to fool it.', 'Teachable Machine, Scratch, unplugged sorting games'),
  'junior': (['Python basics: variables, loops and decisions', 'Data and patterns', 'Training an image classifier', 'How chatbots follow rules', 'Fairness and bias in AI'], 'Build a handwritten-digit recognizer in a guided notebook.', 'Python, Google Colab, Teachable Machine'),
  'advanced': (['Machine learning with scikit-learn', 'Neural networks and CNNs', 'Working with text (NLP)', 'Generative AI and prompt design', 'Testing models responsibly'], 'Build a spam detector and explain one way it could be wrong.', 'Python, Google Colab, scikit-learn, TensorFlow and Keras'),
  'college': (['Deep learning research labs', 'Large language models and retrieval', 'Model evaluation and robustness', 'AI for security', 'Research mentoring and writing'], 'Reproduce a published experiment and present what changed.', 'PyTorch, Hugging Face, Jupyter, GitHub')},
 'cyber': {
  'young': (['Online safety and trusted adults', 'Strong passphrases', 'What counts as private information', 'Kindness online', 'Secret codes and ciphers'], 'Encode a message with a cipher wheel, then swap with a partner and crack theirs.', 'Cipher wheels, Be Internet Awesome games'),
  'junior': (['How the internet moves data', 'Phishing and scams', 'Encryption basics', 'Your digital footprint', 'First steps on the command line'], 'Sort realistic messages into "safe" and "phishing" and explain the clues.', 'Linux terminal, browser developer tools, CyberChef'),
  'advanced': (['Networking fundamentals', 'Hashing and public-key cryptography', 'Ethical hacking in safe practice labs', 'Web security basics', 'Careers in cybersecurity'], 'Solve beginner capture-the-flag puzzles in a legal practice environment.', 'picoCTF, Wireshark, Python'),
  'college': (['Penetration-testing labs', 'Secure software development', 'Threat analysis', 'AI for cybersecurity', 'Post-quantum cryptography'], 'Run a guided security assessment on a deliberately vulnerable practice app.', 'Kali Linux, OWASP practice apps, Python')},
 'quantum': {
  'young': (['Bits: the 0s and 1s inside computers', 'Coin-flip games for chance and probability', 'Quantum ideas through stories and puzzles', 'Patterns and symmetry'], 'Play a spinning-coin game to feel the difference between heads, tails and "still spinning".', 'Coins, cards, visual simulators'),
  'junior': (['Bits versus qubits', 'Superposition and measurement', 'Probability experiments', 'Building simple circuits visually'], 'Build a one-qubit circuit and predict the results of 100 measurements.', 'Drag-and-drop circuit simulators, the Qubit Lab on this page'),
  'advanced': (['Vectors and matrices for qubits', 'Quantum gates: X, H, Z and CNOT', 'Entanglement', 'Programming circuits in Qiskit', 'Running on cloud simulators and real hardware'], 'Program a Bell-pair circuit in Python and compare simulator and hardware results.', 'Python, Qiskit, IBM Quantum Platform'),
  'college': (["Quantum algorithms: Deutsch–Jozsa and Grover's search", 'Quantum machine learning', 'Noise and error correction', 'Quantum-safe cryptography research'], "Implement Grover's search on a small problem and analyze the effect of noise.", 'Qiskit, PennyLane, Jupyter')},
 'life': {
  'young': (['Honesty and the consequences of choices', 'Feelings and empathy', 'Keeping promises and building trust', 'Teamwork through play'], 'Play Choice Island, then talk about the "other choice" with a grown-up.', 'Choice Island, Life Journey, discussion cards'),
  'junior': (['Communication and resolving conflict', 'Digital citizenship', 'Goal setting and tiny habits', 'Money basics: earn, save, spend, share'], 'Plan a week with a pretend allowance and track one tiny habit.', 'Life Journey chapters, planning sheets'),
  'advanced': (['Leadership and project teamwork', 'Ethics in technology', 'Financial literacy: budgets, credit and saving', 'Public speaking and project presentations'], 'Lead a team project and present it at the camp showcase.', 'Team roles, the project presentation guide'),
  'college': (['Professional and research ethics', 'Mentoring and leadership', 'Career planning in technology', 'Explaining science to the public'], "Mentor a camp team and coach its final presentation.", 'Mentoring guides, workshops')},
}

# ---------------------------------------------------------------- layout
NAV = [
 ('Home', 'index.html', None), ('About', 'about.html', None),
 ('Programs', None, [('programs.html', 'All programs', 'Four programs, four age pathways', 'layers', 'p-brand'),
                     ('program-ai.html', 'Artificial Intelligence', 'AI Innovators Lab', 'ai', 'p-ai'),
                     ('program-cyber.html', 'Cybersecurity', 'Cyber Innovators Lab', 'shield', 'p-cyber'),
                     ('program-quantum.html', 'Quantum Computing', 'Quantum Innovators Lab', 'atom', 'p-quantum'),
                     ('program-life.html', 'Life Skills', 'Life Innovators Lab · Life Journey game', 'life', 'p-life'),
                     ('games/choice-island/index.html', 'Choice Island', 'Story game about honesty · ages 6–12', 'game', 'p-life'),
                     ('modules/index.html', 'AQuIP Learning Modules', 'AI and quantum modules for high school', 'book', 'p-quantum')]),
 ('Summer Camps', None, [('camps.html', 'All summer camps', 'Dates, format and FAQ', 'calendar', 'p-brand'),
                         ('camp-2026.html', 'Summer 2026', 'AI Innovators Lab · completed', 'ai', 'p-ai'),
                         ('camp-2027.html', 'Summer 2027', 'Quantum + AI camp · planning', 'atom', 'p-quantum')]),
 ('Resources', 'resources.html', None), ('Projects', 'projects.html', None),
 ('More', None, [('team.html', 'Our Team', 'Faculty, mentors and volunteers', 'users', 'p-brand'),
                 ('partners.html', 'Partners and Sponsors', 'Who makes the lab possible', 'gift', 'p-life'),
                 ('get-involved.html', 'Get Involved', 'Join, volunteer, partner or ask a question', 'hand', 'p-cyber')]),
]

def nav_html(cur):
    out = []
    for i, (label, href, sub) in enumerate(NAV):
        if sub is None:
            ac = ' aria-current="page"' if href == cur else ''
            out.append(f'<li><a href="{href}"{ac}>{label}</a></li>')
        else:
            mid = f'm{i}'
            on = ' on' if any(s[0] == cur for s in sub) else ''
            CURR_ATTR = ' aria-current="page"'
            items = ''.join(f'<li><a class="{c}" href="{h}"{CURR_ATTR if h == cur else ""}><span class="tile">{icon(ic)}</span><span><b>{t}</b><small>{d}</small></span></a></li>' for h, t, d, ic, c in sub)
            out.append(f'<li><button class="menu-btn{on}" aria-expanded="false" aria-controls="{mid}">{label}{icon("chev")}</button><ul class="menu" id="{mid}">{items}</ul></li>')
    out.append('<li class="nav-cta"><a class="btn" href="get-involved.html">Get Involved</a></li>')
    return '<ul class="nav" id="nav">' + ''.join(out) + '</ul>'

def footer():
    col = lambda t, links: f'<div><h4>{t}</h4><ul>' + ''.join(f'<li><a href="{h}"{x}>{l}</a></li>' for l, h, x in links) + '</ul></div>'
    L = lambda *pairs: [(l, h, '') for l, h in pairs]
    return f'''<footer class="site-foot"><div class="wrap"><div class="foot-grid">
<div class="foot-about"><a class="brand" href="index.html">{logo("f")}<span><b>Quantum-AI Innovators Lab</b><small>{SLOGAN}</small></span></a>
<p class="foot-desc">An education and outreach initiative preparing young people through hands-on learning in AI, cybersecurity, quantum computing and life skills.</p>
<a class="foot-parent" href="{QSHIELD}" target="_blank" rel="noopener"><img class="foot-parent-logo" src="assets/img/q-shield-emblem.svg" width="48" height="48" alt=""><span><small>An initiative of the</small><b>Q-SHIELD Lab</b></span>{icon("ext")}</a>
<ul class="foot-contact"><li>{icon("pin")}<span>Department of Computer Science and Engineering<br>University of Central Arkansas, Conway, Arkansas</span></li><li>{icon("mail")}<a href="mailto:{EMAIL}">{EMAIL}</a></li></ul>
</div>
{col('Programs', L(('Artificial Intelligence', 'program-ai.html'), ('Cybersecurity', 'program-cyber.html'), ('Quantum Computing', 'program-quantum.html'), ('Life Skills', 'program-life.html'), ('Choice Island', 'games/choice-island/index.html')))}
{col('Camps and learning', L(('Summer Camps', 'camps.html'), ('Summer 2026', 'camp-2026.html'), ('Summer 2027', 'camp-2027.html'), ('Learning Resources', 'resources.html'), ('AQuIP Learning Modules', 'modules/index.html'), ('Student Projects', 'projects.html')))}
{col('The lab', L(('About Us', 'about.html'), ('Our Team', 'team.html'), ('Partners and Sponsors', 'partners.html'), ('Get Involved', 'get-involved.html')) + [('Q-SHIELD Lab ↗', QSHIELD, ' target="_blank" rel="noopener"')])}
<div class="foot-stats">{VISITS.replace("{cls}", " foot-visits")}<p>No accounts or cookies. Visits are counted anonymously by country.</p></div>
</div><div class="foot-base"><span>© <span data-year>2026</span> Quantum-AI Innovators Lab · A <a href="{QSHIELD}" target="_blank" rel="noopener">Q-SHIELD Lab</a> initiative · University of Central Arkansas</span><a class="to-top" href="#main">Back to top{icon("arrow")}</a></div></div></footer>'''

def page(fname, title, desc, body, cur=None):
    cur = cur or fname
    full = f'{LAB} · {SLOGAN}' if fname == 'index.html' else f'{title} · Quantum-AI Innovators Lab'
    doc = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(full)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:title" content="{E(full)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0A1A3A">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap">
<link rel="stylesheet" href="assets/site.css">
<script>try{{var t=localStorage.getItem('fil-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}}catch(e){{}}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head"><div class="wrap head-row">
<a class="brand" href="index.html" aria-label="Quantum-AI Innovators Lab home">{logo("h")}<span><b>Quantum-AI Innovators Lab</b><small>{SLOGAN}</small></span></a>
<nav aria-label="Main">{nav_html(cur)}</nav>
<div class="head-tools">
<button class="icon-btn theme-btn" id="themeBtn" aria-label="Dark mode" aria-pressed="false">{icon("sun", "ic sun")}{icon("moon", "ic moon")}</button>
<a class="btn sm" href="get-involved.html">Get Involved</a>
<button class="icon-btn burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav">{icon("menu")}</button>
</div></div></header>
<main id="main">
{body}
</main>
{footer()}
<script src="assets/site.js"></script>
</body>
</html>
'''
    with open(os.path.join(OUT, fname), 'w') as f:
        f.write(doc)

# ---------------------------------------------------------------- helpers
def hero(eyebrow, h1, lead, crumbs, cls='p-brand', meta=None, btns=''):
    cr = '<li><a href="index.html">Home</a></li>' + ''.join(f'<li><a href="{h}">{t}</a></li>' if h else f'<li aria-current="page">{t}</li>' for t, h in crumbs)
    m = ('<ul class="hero-meta">' + ''.join(f'<li>{icon(i)}{t}</li>' for i, t in meta) + '</ul>') if meta else ''
    b = f'<div class="btn-row" style="margin-top:26px">{btns}</div>' if btns else ''
    return f'<section class="page-hero {cls}"><canvas class="qfield" aria-hidden="true"></canvas><div class="wrap"><nav aria-label="Breadcrumb"><ol class="crumbs">{cr}</ol></nav><p class="eyebrow">{eyebrow}</p><h1>{h1}</h1><p class="lead">{lead}</p>{m}{b}</div></section>'

def sec(inner, cls='', id_=''):
    i = f' id="{id_}"' if id_ else ''
    return f'<section class="section {cls}"{i}><div class="wrap">{inner}</div></section>'

def head(eyebrow, h2, lead='', center=False, cls='p-brand'):
    l = f'<p class="lead">{lead}</p>' if lead else ''
    return f'<div class="sec-head{" center" if center else ""} {cls}"><p class="eyebrow">{eyebrow}</p><h2>{h2}</h2>{l}</div>'

def arrow(t, h, ext=False):
    x = ' target="_blank" rel="noopener"' if ext else ''
    return f'<a class="link-arrow" href="{h}"{x}>{t}{icon("ext" if ext else "arrow")}</a>'

def cta(h2, p, btns):
    return sec(f'<div class="cta reveal"><div><h2>{h2}</h2><p>{p}</p></div><div class="btn-row">{btns}</div></div>')

def prog_card(k, long=False):
    p = PROGRAMS[k]
    chips = '<ul class="chips">' + ''.join(f'<li>{a[0]}</li>' for a in p['areas']) + '</ul>'
    return f'''<article class="card hover prog-card p-{k} reveal"><div class="pc-top"></div><div class="pc-body"><div class="tile">{icon(p["icon"])}</div><p class="eyebrow" style="margin-bottom:6px">{p["short"]}</p><h3>{p["name"]}</h3><p>{p["blurb"]}</p>{chips}{arrow("Explore " + p["short"], p["file"])}</div></article>'''

def path_tabs(k):
    tabs = ''.join(f'<button role="tab" class="tab" id="t-{k}-{pid}" aria-selected="{"true" if i == 0 else "false"}" aria-controls="tp-{k}-{pid}" tabindex="{0 if i == 0 else -1}">{n}<small>Ages {a}</small></button>' for i, (pid, n, a, d, ic) in enumerate(PATHS))
    panels = ''
    for i, (pid, n, a, d, ic) in enumerate(PATHS):
        topics, act, tools = CURR[k][pid]
        lis = ''.join(f'<li>{icon("check")}{t}</li>' for t in topics)
        panels += f'''<div class="tabpanel" role="tabpanel" id="tp-{k}-{pid}" aria-labelledby="t-{k}-{pid}" tabindex="0"{"" if i == 0 else " hidden"}><div class="path-grid"><div class="card"><h3>{n} learn</h3><p class="muted">{d}.</p><ul class="checklist">{lis}</ul></div><div class="card"><dl class="kv"><div><dt>Sample activity</dt><dd>{act}</dd></div><div><dt>Tools</dt><dd>{tools}</dd></div><div><dt>Ages</dt><dd>{a}</dd></div></dl></div></div></div>'''
    return f'<div data-tabs class="p-{k}"><div class="tabs" role="tablist" aria-label="Age pathways">{tabs}</div>{panels}</div>'

ISLAND = '''<svg viewBox="0 0 400 260" aria-hidden="true"><ellipse cx="200" cy="140" rx="180" ry="105" fill="#F4D58D"/><path d="M45 140c0-60 70-95 155-95s155 35 155 95-70 90-155 90S45 200 45 140z" fill="#7BC96F"/><path d="M200 50c-15 40 20 60 0 100s15 60 5 80" stroke="#4FB0E6" stroke-width="12" fill="none" stroke-linecap="round"/><g stroke="#fff" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" fill="none"><path d="M90 120Q150 80 200 110T320 120Q300 180 220 190T100 170"/></g><path d="M78 118l24-40 24 40z" fill="#8FA3BF"/><path d="M95 90l7-12 7 12z" fill="#fff"/><circle cx="160" cy="88" r="15" fill="#E8476B"/><path d="M152 86a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 10-8 10s-8-4-8-10z" fill="#fff"/><rect x="300" y="100" width="34" height="24" rx="4" fill="#E9A400"/><circle cx="317" cy="112" r="6" fill="#fff"/><g fill="#3FA34D"><circle cx="250" cy="185" r="10"/><circle cx="270" cy="178" r="12"/></g><g fill="#FF5C8A"><circle cx="246" cy="172" r="4"/><circle cx="268" cy="164" r="4"/></g><ellipse cx="135" cy="175" rx="22" ry="10" fill="#4FB0E6" stroke="#fff" stroke-width="3"/><rect x="225" y="98" width="14" height="30" rx="3" fill="#7B4FD6"/><circle cx="232" cy="96" r="9" fill="#fff" stroke="#7B4FD6" stroke-width="3"/></svg>'''

CHOICE_ADV = [('The Snowball Lie', 'Lying'), ('The Shortcut Bridge', 'Cheating'), ('The Crumpled Heart', 'Hurtful words'), ('The Promise Garden', 'Keeping promises'), ('The Trust Piggy Bank', 'Honesty and trust'), ('The Ripple Pond', 'How actions affect others'), ('Now or Later?', 'Responsibility'), ('The Fair Glasses', 'Fairness and jealousy')]
LJ_CH = [('Small Marks, Deep Impact', 'heart'), ('Build Your Future', 'rocket'), ('The Trust Bank', 'piggy'), ('The Time Machine', 'hourglass'), ('The Ripple Effect', 'drop'), ('The Garden of Habits', 'flower'), ('The Comparison Trap', 'mirror')]

def game_cards():
    cl = ''.join(f'<li>{t} <span class="muted">· {s}</span></li>' for t, s in CHOICE_ADV)
    lj = ''.join(f'<li>{t}</li>' for t, _ in LJ_CH)
    return f'''<div class="grid" style="gap:26px">
<article class="card game-card p-life reveal" id="life-journey"><div class="gc-art" style="background:#72d5fb"><img src="assets/img/life-journey-valley.jpg" alt="" loading="lazy"><img src="assets/img/lj-fox.png" alt="" loading="lazy" style="position:relative;width:44%;height:auto;inset:auto"></div><div class="gc-body"><span class="badge">Ages 6–12 · Life Skills</span><h3 style="margin-top:12px;font-size:28px">Life Journey</h3><p>Pip the fox guides children along a trail of seven chapters. Each chapter has a hands-on experiment with a meter that changes with every choice, five short stories with feedback on each answer, and questions to talk over.</p><ul class="chips">{''.join(f'<li>{t}</li>' for t, _ in LJ_CH)}</ul><div class="btn-row"><a class="btn pc" href="program-life.html#play">{icon("game")} Play here</a><a class="btn ghost" href="games/life-journey/index.html">Open full screen</a></div></div></article>
<article class="card game-card p-life reveal" id="choice-island"><div class="gc-art" style="background:#1B8FD8">{ISLAND}</div><div class="gc-body"><span class="badge">Ages 6–12 · Life Skills</span><h3 style="margin-top:12px;font-size:28px">Choice Island</h3><p>Eight adventures about lying, cheating and unkind behavior. Children read a picture story and make the big choice, then play a mini-game, answer "What would you do?" questions and talk it over with a grown-up. They earn stars and badges along the way.</p><ul class="chips">{''.join(f'<li>{s}</li>' for _, s in CHOICE_ADV)}</ul><div class="btn-row"><a class="btn pc" href="games/choice-island/index.html">{icon("game")} Play Choice Island</a><a class="btn ghost" href="program-life.html#play">Play inside this page</a></div></div></article>
</div>'''

# ================================================================ PAGES
def home():
    tags = ''.join(f'<li class="p-{k}">{icon(PROGRAMS[k]["icon"])}{PROGRAMS[k]["short"]}</li>' for k in ORDER)
    pathcards = ''.join(f'''<article class="card reveal"><div class="tile">{icon(ic)}</div><p class="eyebrow" style="margin-bottom:4px">Ages {a}</p><h3>{n}</h3><p class="muted">{d}.</p></article>''' for pid, n, a, d, ic in PATHS)
    demos = [('program-ai.html#demo', 'ai', 'Teach the AI', 'Give a computer examples of cats and dogs and watch it learn, then trick it with bad data.'),
             ('program-cyber.html#demo', 'cyber', 'Crack the code', 'Spin a cipher wheel, decode a secret message and spot the phishing scams.'),
             ('program-quantum.html#demo', 'quantum', 'Qubit Lab', 'Build a two-qubit circuit, create superposition and entangle two qubits.')]
    democards = ''.join(f'<a class="card hover p-{k} reveal" href="{h}" style="text-decoration:none;color:inherit"><div class="tile">{icon(PROGRAMS[k]["icon"])}</div><h3>{t}</h3><p class="muted">{d}</p><span class="link-arrow">Try it now{icon("arrow")}</span></a>' for h, k, t, d in demos)
    body = f'''
<section class="hero"><canvas id="heroCanvas" class="qfield" aria-hidden="true"></canvas><div class="wrap hero-in">
<div><span class="kicker"><span class="dot">{icon("spark")}</span>Summer 2027: our Quantum + AI summer camp is in planning</span>
<h1>From Curiosity to <span class="grad">Innovation</span></h1>
<p class="lead">Quantum-AI Innovators Lab is an education and outreach initiative of the Q-SHIELD Lab at the University of Central Arkansas. It offers age-appropriate, hands-on learning in artificial intelligence, cybersecurity, quantum computing and essential life skills.</p>
<ul class="hero-tags">{tags}</ul>
<div class="btn-row"><a class="btn lg light" href="programs.html">Explore programs{icon("arrow")}</a><a class="btn lg outline-light" href="camps.html">{icon("calendar")} Summer camps</a></div>
{VISITS.replace("{cls}", "")}</div>
<aside class="hero-panel" aria-labelledby="finderTitle"><h2 id="finderTitle">Find your pathway</h2><p>Move the slider to the learner's age.</p>
<div class="finder-age"><output id="ageOut" for="ageRange">10</output><span>years old</span></div>
<label class="sr" for="ageRange">Learner's age</label><input type="range" id="ageRange" min="6" max="25" value="10">
<div class="finder-result" id="finderResult" aria-live="polite"></div></aside>
</div><p class="hero-hint" aria-hidden="true"><i></i><span class="mouse">Move your pointer to measure the qubits · click to send a quantum wave</span><span class="touch">Tap the background to send a quantum wave</span></p></section>
<div class="wrap"><div class="stats">
<div class="stat p-ai reveal"><b>4</b><span>Learning programs</span></div>
<div class="stat p-cyber reveal"><b>4</b><span>Age-based pathways, 8 to 18+</span></div>
<div class="stat p-quantum reveal"><b>8</b><span>Guided AI projects from the 2026 camp</span></div>
<div class="stat p-life reveal"><b>15</b><span>Story adventures and chapters in two games</span></div>
</div></div>
{sec(head("Learning programs", "Four labs. One mission.", "Each program has pathways for every age, from first games to college research workshops. The AI Innovators Lab remains our flagship program.") + '<div class="grid g4">' + ''.join(prog_card(k) for k in ORDER) + '</div>')}
{sec(head("Learn by playing", "Games that teach the lessons that matter", "Two story games help children aged 6 to 12 see where small choices like lying, cheating and unkind words can lead. Kids learn through choices, not lectures.", cls="p-life") + game_cards(), 'tint')}
{sec(head("Try it right now", "Hands-on labs in your browser", "Small interactive experiments, one for each technology program. No sign-up and nothing to install.", cls="p-quantum") + '<div class="grid g3">' + democards + '</div>')}
{sec(head("Learning pathways", "The right challenge at every age", "Every program is taught at four levels, so learners can grow with the lab year after year.", cls="p-cyber") + '<div class="grid g4">' + pathcards + '</div><p style="margin-top:26px">' + arrow("Compare pathways across all programs", "programs.html#pathways") + '</p>', 'tint')}
{sec(f"""<div class="split"><div class="reveal">{head("Summer camps", "Camp is where it all comes together", "Our commuter camps at the University of Central Arkansas mix guided lessons, team projects and a final showcase.")}<div class="btn-row">{'<a class="btn" href="camps.html">See all camps</a>'}<a class="btn ghost" href="projects.html">Explore 2026 projects</a></div></div>
<div class="grid" style="gap:16px"><a class="card hover p-ai reveal" href="camp-2026.html" style="text-decoration:none;color:inherit"><span class="badge live">{icon("check")} Completed</span><h3 style="margin-top:12px">Summer 2026 · AI Innovators Lab</h3><p class="muted">July 6–9, 2026 · Ages 12–18 · From code to intelligent systems: Python, data, AI projects and a student showcase.</p><span class="link-arrow">Camp recap{icon("arrow")}</span></a>
<a class="card hover p-quantum reveal" href="camp-2027.html" style="text-decoration:none;color:inherit"><span class="badge soon">{icon("clock")} In planning</span><h3 style="margin-top:12px">Summer 2027 · Quantum + AI Camp</h3><p class="muted">Artificial intelligence meets quantum computing. Dates to be announced. Join the interest list to hear first.</p><span class="link-arrow">See the plan{icon("arrow")}</span></a></div></div>""")}
{sec(f'<div class="narrow center reveal"><p class="eyebrow" style="color:#FFC566">Our mission</p><p class="quote">“We prepare the next generation through age-appropriate, hands-on learning, encouraging curiosity, critical thinking, creativity, responsible technology use and lifelong learning.”</p><p class="quote-by">Quantum-AI Innovators Lab</p><div class="btn-row" style="justify-content:center;margin-top:26px"><a class="btn light" href="about.html">About the lab</a></div></div>', 'dark')}
{cta("Help shape the next generation of innovators", "Families, schools, UCA students and sponsors can all take part.", '<a class="btn lg light" href="get-involved.html">Get Involved</a><a class="btn lg outline-light" href="partners.html">Partner with us</a>')}
'''
    page('index.html', 'Home', 'Quantum-AI Innovators Lab at the University of Central Arkansas offers hands-on learning in AI, cybersecurity, quantum computing and life skills for ages 6 to college, including summer camps and learning games.', body)

def about():
    what = [('calendar', 'Summer camps', 'Multi-day commuter camps on the UCA campus that end with a student showcase.'),
            ('users', 'Workshops', 'Short sessions for schools, clubs and community groups, in person or on campus.'),
            ('game', 'Interactive learning modules', 'Games and browser labs like Choice Island, Life Journey and the Qubit Lab.'),
            ('flask', 'Project-based learning', 'Teams build real things: AI models, security challenges and quantum circuits.')]
    approach = [('layers', 'Age-appropriate pathways', 'Young Explorers through College Innovators: the same big ideas taught at the right depth for each age.'),
                ('hand', 'Hands-on first', 'Students try, test and build before they memorize. Every concept comes with something to do.'),
                ('shield', 'Responsible technology', 'Privacy, fairness, safety and honesty are part of every program, not an extra.'),
                ('life', 'Character and curiosity', 'Life skills sit beside technical skills, because great innovators are also good teammates and honest people.')]
    timeline = [('Summer 2026', 'AI Innovators Lab camp', 'Four days at the UCA Department of Computer Science and Engineering (July 6–9) for students aged 12–18, ending with a project showcase.', 'p-ai'),
                ('2026', 'Learning games for younger children', 'Life Journey and Choice Island bring the Life Skills program to ages 6–12 through story-based play.', 'p-life'),
                ('December 2026', 'Q-SHIELD Lab launches the Quantum-AI Innovators Lab', 'A single home for programs in AI, cybersecurity, quantum computing and life skills, with the AI Innovators Lab as the flagship program.', 'p-brand'),
                ('Summer 2027', 'First Quantum + AI summer camp', 'Our next camp brings quantum computing together with artificial intelligence. Dates to be announced.', 'p-quantum')]
    tl = ''.join(f'<li class="{c} reveal"><div class="t-num">{icon("star")}</div><div class="card"><p class="theme">{d}</p><h3>{t}</h3><p class="muted">{x}</p></div></li>' for d, t, x, c in timeline)
    body = hero('About us', 'Preparing the next generation of innovators', 'Quantum-AI Innovators Lab is an education and outreach initiative created by the Q-SHIELD Lab in the Department of Computer Science and Engineering at the University of Central Arkansas.', [('About Us', None)]) + \
    sec(f'''<div class="split"><div class="reveal">{head("Mission", "Why we exist")}<p class="lead">The Quantum-AI Innovators Lab is dedicated to preparing the next generation through age-appropriate, hands-on learning in artificial intelligence, cybersecurity, quantum computing and essential life skills.</p><p>Through summer camps, workshops, interactive learning modules and project-based activities, the initiative encourages curiosity, critical thinking, creativity, responsible technology use and lifelong learning.</p></div>
<div class="card reveal p-ai"><p class="eyebrow">Our promise</p><h3 style="font-size:28px">From Curiosity to Innovation</h3><p class="muted">Every learner starts with a question. We help them turn it into something they can build, test, explain and be proud of.</p><ul class="checklist">{''.join(f"<li>{icon('check')}{t}</li>" for t in ["Programs for ages 6 to college", "Free learning games and browser labs", "Hands-on projects in every program", "Responsible, ethical use of technology"])}</ul></div></div>''') + \
    sec(head('What we do', 'Four ways to learn with us') + '<div class="grid g4">' + ''.join(f'<article class="card reveal"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{d}</p></article>' for i, t, d in what) + '</div>', 'tint') + \
    sec(head('Our approach', 'How we teach', cls='p-cyber') + '<div class="grid g2">' + ''.join(f'<article class="card reveal p-cyber"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{d}</p></article>' for i, t, d in approach) + '</div>') + \
    sec(head('Our story', 'How the lab grew', cls='p-quantum') + f'<ol class="timeline">{tl}</ol>', 'tint') + \
    sec(head('Our founding lab', 'Created by the Q-SHIELD Lab', 'The Quantum-AI Innovators Lab was created by the Q-SHIELD Lab (Quantum and Software for Health Informatics and Emerging Defense Lab) at UCA. Q-SHIELD does the research; we bring it to young learners.', cls='p-ai') + f'''<div class="grid g2"><article class="card reveal p-ai"><div class="tile">{icon("flask")}</div><p class="eyebrow" style="margin-bottom:4px">Founding research lab</p><h3>Q-SHIELD Lab</h3><p class="muted">Trustworthy Quantum-AI methods and systems for cybersecurity and health informatics.</p><ul class="checklist">{''.join(f"<li>{icon('check')}{t}</li>" for t in ["Graduate and undergraduate research", "Publications", "Research funding"])}</ul>{arrow("Visit the Q-SHIELD Lab", QSHIELD, True)}</article>
<article class="card reveal p-life"><div class="tile">{icon("spark")}</div><p class="eyebrow" style="margin-bottom:4px">Its outreach initiative</p><h3>Quantum-AI Innovators Lab</h3><p class="muted">Education and outreach for young learners.</p><ul class="checklist">{''.join(f"<li>{icon('check')}{t}</li>" for t in ["K–12 education and STEM outreach", "Summer camps and workshops", "Learning resources and games", "Youth development"])}</ul></article></div>''') + \
    cta('Want to learn more or work with us?', 'Meet the team, explore our programs, or get in touch.', '<a class="btn lg light" href="team.html">Meet the team</a><a class="btn lg outline-light" href="get-involved.html#contact">Contact us</a>')
    page('about.html', 'About Us', 'Mission, approach and story of the Quantum-AI Innovators Lab, an education and outreach initiative at the University of Central Arkansas.', body)

def programs():
    rows = ''
    for k in ORDER:
        p = PROGRAMS[k]
        rows += f'<tr class="p-{k}"><th scope="row">{icon(p["icon"])}<a href="{p["file"]}">{p["short"]}</a></th>' + ''.join(f'<td data-col="{pid}">{"; ".join(CURR[k][pid][0][:3])}</td>' for pid, *_ in PATHS) + '</tr>'
    thead = '<tr><th scope="col">Program</th>' + ''.join(f'<th scope="col" data-col="{pid}">{n}<small>Ages {a}</small></th>' for pid, n, a, d, ic in PATHS) + '</tr>'
    pathcards = ''.join(f'<article class="card reveal"><div class="tile">{icon(ic)}</div><p class="eyebrow" style="margin-bottom:4px">Ages {a}</p><h3>{n}</h3><p class="muted">{d}.</p></article>' for pid, n, a, d, ic in PATHS)
    body = hero('Learning programs', 'Four programs for every stage of learning', 'Each program offers pathways from playful first steps to advanced labs, so learners can keep growing with us.', [('Learning Programs', None)]) + \
    sec('<div class="grid g2">' + ''.join(prog_card(k) for k in ORDER) + '</div>') + \
    sec(head('Learning pathways', 'One ladder, four rungs', 'Learners join at the level that fits their age and experience. The table shows a few topics from each program at each level.', cls='p-cyber') + '<div class="grid g4" style="margin-bottom:30px">' + pathcards + f'</div><div class="matrix-wrap reveal" tabindex="0" role="region" aria-label="Topics by program and pathway"><table class="matrix"><thead>{thead}</thead><tbody>{rows}</tbody></table></div>', 'tint', 'pathways') + \
    sec(head('Life Skills games', 'Choice Island and Life Journey', 'Two story games for ages 6 to 12, part of the Life Innovators Lab.', cls='p-life') + game_cards()) + \
    cta('Not sure where to start?', 'Use the pathway finder on the home page, or ask us. We are happy to help.', '<a class="btn lg light" href="index.html#finderTitle">Find a pathway</a><a class="btn lg outline-light" href="get-involved.html#contact">Ask a question</a>')
    page('programs.html', 'Learning Programs', 'AI, cybersecurity, quantum computing and life skills programs with four age pathways: Young Explorers, Junior, Advanced and College Innovators.', body)

def demo_ai():
    return f'''<div class="card demo p-ai reveal"><div class="demo-stage"><div class="seg" role="group" aria-label="What a tap adds"><button aria-pressed="true" data-knn-mode="a"><span class="dot-a"></span>Add cat</button><button aria-pressed="false" data-knn-mode="b"><span class="dot-b"></span>Add dog</button><button aria-pressed="false" data-knn-mode="test">{icon("star")}Test</button></div>
<canvas id="knnCanvas" width="480" height="360" aria-label="Map of examples. Tap to add cat or dog examples, or test a new point."></canvas>
<div class="seg" role="group" aria-label="Neighbors to check"><button aria-pressed="false" data-knn-k="1">Look at 1 neighbor</button><button aria-pressed="true" data-knn-k="3">Look at 3 neighbors</button><button aria-pressed="false" data-knn-k="5">5 neighbors</button></div></div>
<div class="demo-side"><p class="eyebrow">Interactive · ages 8+</p><h3>Teach the AI</h3><p>This AI learns like many real ones: from <b>examples</b>. Each dot is an animal. Dogs tend to be bigger and cats tend to have pointier ears. When you test a new animal, the AI looks at the closest examples it knows and votes.</p>
<div class="readout" id="knnRead" aria-live="polite"></div>
<div class="btn-row" style="margin-top:16px"><button class="btn sm" id="knnMess">Add bad data</button><button class="btn sm ghost" id="knnReset">Reset</button><button class="btn sm ghost" id="knnClear">Clear all</button></div>
<p class="muted" style="margin-top:16px;font-size:14.5px"><b>Think about it:</b> what happens to the AI's guesses when the examples are wrong, or when one group has far more examples than the other?</p></div></div>'''

def demo_cyber():
    letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    import math
    outer = ''.join(f'<text x="{160 + 138 * math.sin(i * 2 * math.pi / 26):.1f}" y="{160 - 138 * math.cos(i * 2 * math.pi / 26) + 5:.1f}" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">{c}</text>' for i, c in enumerate(letters))
    inner = ''.join(f'<text x="{160 + 100 * math.sin(i * 2 * math.pi / 26):.1f}" y="{160 - 100 * math.cos(i * 2 * math.pi / 26) + 5:.1f}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">{c}</text>' for i, c in enumerate(letters))
    wheel = f'<svg class="wheel" viewBox="0 0 320 320" role="img" aria-label="Cipher wheel"><circle cx="160" cy="160" r="155" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>{outer}<g id="wheelInner"><circle cx="160" cy="160" r="118" fill="var(--cyber)"/>{inner}</g><circle cx="160" cy="160" r="70" fill="var(--card)"/><path d="M160 6v28" stroke="var(--spark)" stroke-width="4" stroke-linecap="round"/><text x="160" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">SHIFT</text><text x="160" y="182" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor" font-family="Space Grotesk,sans-serif" id="wheelNum"></text></svg>'
    msgs = [('phish', 'Prize Center &lt;winner@free-prizes.example&gt;', 'You WON a new tablet! Click within 10 minutes and enter a parent\'s card number to pay for shipping.', 'This is phishing. Watch for a prize you never entered, a rush ("10 minutes") and a request for payment details.'),
            ('safe', 'Ms. Rivera, through your school\'s class page', 'Reminder: science projects are due Friday. The rubric is posted on our class page.', 'This looks safe. It was expected, it comes from a place you already use, and it does not ask for passwords or money. When unsure, open the class page yourself instead of a link.'),
            ('phish', 'GameZone Support &lt;support@gamezone-verify.example&gt;', 'Your account will be DELETED today! Log in at this link to verify your password.', 'This is phishing. The address is not the real company, it uses a scary deadline and it asks for your password. Real companies never ask for your password by message.'),
            ('phish', 'Unknown number: "Hi, it\'s Grandma, new phone!"', 'I lost my phone. Can you send me the 6-digit code that just came to your phone?', 'This is phishing. A code sent to your phone is like a key: never share it. Call Grandma on the number you already know to check.')]
    mh = ''.join(f'<div class="msg" data-truth="{t}" data-why="{E(w)}"><div class="from">From: <b>{f}</b></div><div class="body">{b}</div><div class="btn-row"><button class="btn sm" data-ans="safe" style="background:var(--cyber)">Looks safe</button><button class="btn sm" data-ans="phish" style="background:#E8476B">Phishing</button></div><div class="verdict" hidden></div></div>' for t, f, b, w in msgs)
    return f'''<div class="card demo p-cyber reveal"><div class="demo-stage">{wheel}<div class="field"><label for="cipherShift">Shift: <span id="shiftVal">3</span></label><input type="range" id="cipherShift" min="0" max="25" value="3"></div></div>
<div class="demo-side"><p class="eyebrow">Interactive · ages 8+</p><h3>The secret code wheel</h3><p>A <b>Caesar cipher</b> shifts every letter along the alphabet. It is one of the oldest codes in history.</p>
<div class="seg" role="group" aria-label="Mode" style="margin-bottom:12px"><button aria-pressed="true" data-cdir="1">{icon("lock")}Encode</button><button aria-pressed="false" data-cdir="-1">{icon("eye")}Decode</button></div>
<div class="field"><label for="cipherIn">Your message</label><input type="text" id="cipherIn" value="Meet me at the quantum lab" maxlength="120" autocomplete="off"></div>
<div class="cipher-out mono" id="cipherOut" aria-live="polite"></div></div></div>
<div class="grid g2" style="margin-top:22px"><div class="card reveal p-cyber"><p class="eyebrow">Challenge</p><h3>Crack this message</h3><p class="cipher-out mono" id="crackText"></p><div class="field"><label for="crackShift">Try shift: <span id="crackVal">0</span></label><input type="range" id="crackShift" min="0" max="25" value="0"></div><p class="mono" id="crackOut" style="font-size:18px;font-weight:700"></p><div id="crackMsg" aria-live="polite"></div></div>
<div class="card reveal p-cyber"><p class="eyebrow">Quiz · ages 10+</p><h3>Safe or phishing?</h3><p class="muted">Read each message. Would you trust it?</p><div class="phish">{mh}</div><div id="phishScore" aria-live="polite" style="margin-top:14px"></div><button class="btn sm ghost" id="phishReset" style="margin-top:12px">Try again</button></div></div>'''

def demo_quantum():
    g = lambda gate, q, lbl=None: f'<button class="gate" data-gate="{gate}:{q}" aria-label="{gate} gate on qubit {q}">{lbl or gate}</button>'
    return f'''<div class="card demo p-quantum reveal"><div class="demo-stage"><div id="circuit"></div>
<div class="gates"><span>q0</span><div class="seg">{g("H", 0)}{g("X", 0)}{g("Z", 0)}{g("S", 0)}{g("T", 0)}</div><span>q1</span><div class="seg">{g("H", 1)}{g("X", 1)}{g("Z", 1)}{g("S", 1)}{g("T", 1)}</div><span>Both</span><div class="seg"><button class="gate" data-gate="CX:0" aria-label="CNOT gate, q0 controls q1">CNOT (q0 → q1)</button></div></div>
<div class="btn-row"><button class="btn sm" id="qRun">{icon("chart")} Measure 100 times</button><button class="btn sm ghost" id="qUndo">Undo</button><button class="btn sm ghost" id="qReset">Reset</button></div></div>
<div class="demo-side"><p class="eyebrow">Interactive · ages 12+</p><h3>Qubit Lab</h3><p>Two qubits start at <b>|0⟩</b>. Add gates to change them. <b>X</b> flips a qubit, <b>H</b> puts it in superposition, <b>Z</b>, <b>S</b> and <b>T</b> turn its phase by a half, quarter and eighth turn, and <b>CNOT</b> links two qubits.</p>
<div class="seg" style="margin-bottom:14px" role="group" aria-label="Example circuits"><button data-preset="flip">Flip both</button><button data-preset="super">Superposition</button><button data-preset="bell">Entanglement</button><button data-preset="phase">Phase spin</button></div>
<p style="margin:0 0 4px;font-weight:700" id="qMode"></p><div class="bars" id="qBars" aria-live="polite"></div>
<p class="mono muted" id="qState" style="margin-top:12px;font-size:14px"></p><div class="readout" id="qExplain" aria-live="polite"></div></div>
<div class="bloch-row"><div class="bloch-head"><p class="eyebrow">Bloch spheres</p><h3>See each qubit as an arrow</h3><p class="muted">The arrow points up for <b>|0⟩</b> and down for <b>|1⟩</b>. On the equator it is in superposition, and turning around the equator is its phase.</p><p class="muted" style="font-size:14px">{icon("hand")} Drag a sphere to turn it. Double-click to reset the view.</p></div>
<figure class="bloch"><canvas id="bloch0" role="img" aria-label="Bloch sphere for qubit q0"></canvas><figcaption id="blochCap0" aria-live="polite"></figcaption></figure>
<figure class="bloch"><canvas id="bloch1" role="img" aria-label="Bloch sphere for qubit q1"></canvas><figcaption id="blochCap1" aria-live="polite"></figcaption></figure></div></div>'''

def program_page(k, demo, demo_title, demo_lead, extra=''):
    p = PROGRAMS[k]
    areas = ''.join(f'<article class="card reveal p-{k}"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{d}</p></article>' for t, i, d in p['areas'])
    g = 'g3' if len(p['areas']) != 4 else 'g4'
    keep = [('projects.html', 'Student projects', 'Guided notebooks and team projects from our camps.', 'code'), ('resources.html', 'Learning resources', 'Free tools, courses and activities we recommend.', 'book'), ('camps.html', 'Summer camps', 'Learn it in person at the UCA campus.', 'calendar')]
    kc = ''.join(f'<a class="card hover p-{k} reveal" href="{h}" style="text-decoration:none;color:inherit"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{d}</p><span class="link-arrow">Open{icon("arrow")}</span></a>' for h, t, d, i in keep)
    body = hero(p['name'], p['title'], p['blurb'], [('Learning Programs', 'programs.html'), (p['short'], None)], f'p-{k}',
                [(p['icon'], p['short']), ('users', 'Ages 8 to 18+'), ('layers', '4 learning pathways')],
                f'<a class="btn lg light" href="#demo">{icon("hand")} Try the interactive lab</a><a class="btn lg outline-light" href="#pathways">See pathways</a>') + \
    sec(head('Learning areas', 'What students explore', cls=f'p-{k}') + f'<div class="grid {g}">{areas}</div>') + \
    extra + \
    sec(head('Learning pathways', 'What each age group learns', 'Choose a pathway to see topics, a sample activity and the tools we use.', cls=f'p-{k}') + path_tabs(k), 'tint', 'pathways') + \
    sec(head('Interactive lab', demo_title, demo_lead, cls=f'p-{k}') + demo, '', 'demo') + \
    sec(head('Keep going', 'More ways to learn', cls=f'p-{k}') + f'<div class="grid g3">{kc}</div>', 'tint') + \
    cta(f'Bring {p["short"]} to your school or group', 'We offer workshops for schools, clubs and community groups. Tell us what you need.', '<a class="btn lg light" href="get-involved.html?topic=workshop#contact">Request a workshop</a><a class="btn lg outline-light" href="programs.html">All programs</a>')
    desc = f'{p["name"]}: {p["blurb"]}'
    page(p['file'], p['short'], desc, body)

def life_page():
    p = PROGRAMS['life']
    stage = f'''<div class="stage p-life reveal" id="play" data-stage><div class="stage-bar"><div class="seg" role="group" aria-label="Choose a game">
<button aria-pressed="true" data-src="games/life-journey/index.html" data-title="Life Journey" data-text="Seven chapters along a valley trail. Try an experiment, play five stories and earn up to five stars in each chapter.">Life Journey</button>
<button aria-pressed="false" data-src="games/choice-island/index.html" data-title="Choice Island" data-text="Eight adventures about lying, cheating and unkind behavior. Read, play, think and talk to earn badges.">Choice Island</button></div><span class="spacer"></span><a class="btn sm ghost" data-full href="games/life-journey/index.html">{icon("ext")} Full screen</a></div>
<div class="stage-cover"><div><img src="assets/img/lj-fox.png" alt="" width="150" height="150" style="width:150px;height:auto"><h3 data-cover-title>Life Journey</h3><p data-cover-text>Seven chapters along a valley trail. Try an experiment, play five stories and earn up to five stars in each chapter.</p><button class="btn lg pc" data-play>{icon("game")} Start playing</button><p class="muted" style="margin-top:14px;font-size:14px;color:#9FB0D6">Progress is saved only in this browser. No accounts, no data collected.</p></div></div>
<iframe hidden title="Life Journey" allow="autoplay" loading="lazy"></iframe></div>'''
    guide = [('users', 'Play side by side', 'For ages 6–8, read one story together. Ask your child to predict what will happen before they tap.'),
             ('compass', 'Try both paths', 'For ages 9–12, play a story twice. Ask who else is affected and what information could change the answer.'),
             ('chat', 'Talk, do not lecture', 'Use the talk cards at the end of each adventure. The goal is understanding, not just obedience.'),
             ('target', 'One small action', 'Pick one promise or habit from a game to try this week, then check back together.')]
    gc = ''.join(f'<article class="card reveal p-life"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{d}</p></article>' for i, t, d in guide)
    extra = sec(head('Play now', 'Learning games for ages 6–12', 'Choose a game and play it right here, or open it full screen. Both work on tablets and phones.', cls='p-life') + stage) + \
            sec(game_cards(), 'tint') + \
            sec(head('For parents and teachers', 'Getting the most from the games', cls='p-life') + f'<div class="grid g4">{gc}</div>')
    p_ = dict(PROGRAMS['life'])
    areas = ''.join(f'<article class="card reveal p-life"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{d}</p></article>' for t, i, d in p['areas'])
    body = hero(p['name'], p['title'], p['blurb'], [('Learning Programs', 'programs.html'), ('Life Skills', None)], 'p-life',
                [('life', 'Life Skills'), ('users', 'Ages 6 to 18+'), ('game', '2 learning games')],
                f'<a class="btn lg light" href="#play">{icon("game")} Play Life Journey</a><a class="btn lg outline-light" href="games/choice-island/index.html">Play Choice Island</a>') + \
    extra + \
    sec(head('Learning areas', 'Seven skills for life', cls='p-life') + f'<div class="grid g4">{areas}</div>') + \
    sec(head('Learning pathways', 'What each age group learns', 'Choose a pathway to see topics, a sample activity and the tools we use.', cls='p-life') + path_tabs('life'), 'tint', 'pathways') + \
    cta('Use the games in your classroom', 'Both games are free and need no accounts or installation. Contact us for a workshop or classroom guide.', '<a class="btn lg light" href="get-involved.html?topic=workshop#contact">Contact us</a><a class="btn lg outline-light" href="resources.html">More resources</a>')
    page('program-life.html', 'Life Skills', 'Life Innovators Lab: critical thinking, communication, leadership, teamwork, financial literacy, ethics and decision-making, with the Life Journey and Choice Island games for ages 6–12.', body)

SCHED_2026 = [('Day 1', 'July 6', 'Introduction to Programming', ['Camp welcome and check-in', 'Overview of computers, coding and problem solving', 'Beginner programming concepts through guided activities', 'Interactive practice and group discussion']),
              ('Day 2', 'July 7', 'Data and Patterns', ['Introduction to data, examples and simple patterns', 'How computers use information to make decisions', 'Hands-on learning with beginner-friendly exercises', 'Team-based activities and guided exploration']),
              ('Day 3', 'July 8', 'Beginner AI Project Work', ['Introduction to a simple AI-based activity or model', 'Team project planning and guided development', 'Practice with coding, testing and refinement', 'Preparation for the final presentation']),
              ('Day 4', 'July 9', 'Project Showcase and Celebration', ['Final project completion and review', 'Student team presentations', 'AI showcase activity', 'Camp wrap-up and recognition'])]
SCHED_2027 = [('Day 1', 'Planned', 'Coding and AI Foundations', ['Welcome, teams and lab tour', 'Python basics through guided activities', 'How AI learns from examples']),
              ('Day 2', 'Planned', 'Machine Learning with Data', ['Data, patterns and predictions', 'Train and test a first model', 'Responsible AI: fairness and limits']),
              ('Day 3', 'Planned', 'Quantum Foundations', ['Bits versus qubits', 'Superposition and measurement experiments', 'Build circuits in a quantum simulator']),
              ('Day 4', 'Planned', 'Quantum-AI Showcase', ['Entanglement and quantum circuits', 'Where quantum computing and AI meet', 'Team presentations and celebration'])]

def timeline(items, cls):
    ck = icon('check')
    out = '<ol class="timeline">'
    for d, dt, th, xs in items:
        lis = ''.join('<li>' + ck + x + '</li>' for x in xs)
        out += f'<li class="{cls} reveal"><div class="t-num"><span><small>Day</small>{d.split()[1]}</span></div><div class="card"><p class="theme">{dt} · {th}</p><ul class="checklist">{lis}</ul></div></li>'
    return out + '</ol>'

def facts(items):
    return '<dl class="facts">' + ''.join(f'<div>{icon(i)}<span><dt>{k}</dt><dd>{v}</dd></span></div>' for i, k, v in items) + '</dl>'

def camps():
    faq = [('Do students need coding experience?', 'No. Our camps are built for beginners and start with the foundations. Students with experience get extra challenges in their teams.'),
           ('Is this an overnight camp?', 'No. Our camps are commuter camps. In 2026, students checked in at 9:00 AM and checked out at 1:00 PM each day.'),
           ('Who teaches the camp?', 'Camps are led by faculty from the UCA Department of Computer Science and Engineering, supported by volunteer staff and mentors.'),
           ('What do students take home?', 'A finished team project, experience presenting it, and links to the notebooks and resources so they can keep learning.'),
           ('How will I hear about Summer 2027?', 'Join the interest list on the Get Involved page. We will email you when dates and registration open.')]
    fq = ''.join(f'<details class="reveal"><summary>{q}{icon("chev")}</summary><p>{a}</p></details>' for q, a in faq)
    day = [('09:00', 'Check-in', 'Warm-up challenge as teams arrive.'), ('Morning', 'Learn', 'Short guided lessons with live demos.'), ('Midday', 'Build', 'Hands-on coding and team project time.'), ('01:00', 'Check-out', 'Share progress and preview tomorrow.')]
    dc = ''.join(f'<article class="card reveal"><p class="eyebrow" style="margin-bottom:4px">{t}</p><h3>{h}</h3><p class="muted">{d}</p></article>' for t, h, d in day)
    gain = [('bulb', 'Computational thinking'), ('code', 'Basic programming confidence'), ('users', 'Problem-solving and teamwork'), ('ai', 'Early exposure to AI concepts')]
    gc = ''.join(f'<article class="card reveal p-ai"><div class="tile">{icon(i)}</div><h3>{t}</h3></article>' for i, t in gain)
    body = hero('Summer camps', 'Hands-on summer camps at UCA', 'Short, focused commuter camps where students learn, build in teams and present their work at a final showcase.', [('Summer Camps', None)]) + \
    sec('<div class="grid g2">' + f'''<a class="card hover prog-card p-ai reveal" href="camp-2026.html" style="text-decoration:none;color:inherit"><div class="pc-top"></div><div class="pc-body"><span class="badge live">{icon("check")} Completed</span><h3 style="margin-top:14px;font-size:28px">Summer 2026 · AI Innovators Lab</h3><p>From Code to Intelligent Systems. Programming, data and beginner AI projects, ending with a student showcase.</p>{facts([("calendar", "Dates", "July 6–9, 2026"), ("users", "Ages", "12–18"), ("clock", "Daily", "9:00 AM – 1:00 PM")])}<span class="link-arrow" style="margin-top:16px">Camp recap{icon("arrow")}</span></div></a>
<a class="card hover prog-card p-quantum reveal" href="camp-2027.html" style="text-decoration:none;color:inherit"><div class="pc-top"></div><div class="pc-body"><span class="badge soon">{icon("clock")} In planning</span><h3 style="margin-top:14px;font-size:28px">Summer 2027 · Quantum + AI Camp</h3><p>Artificial intelligence meets quantum computing. Students build AI models, then program qubits and explore entanglement.</p>{facts([("calendar", "Dates", "To be announced"), ("users", "Ages", "Planned for 12–18"), ("pin", "Location", "UCA, Conway, Arkansas")])}<span class="link-arrow" style="margin-top:16px">See the plan{icon("arrow")}</span></div></a>''' + '</div>') + \
    sec(head('A day at camp', 'What a camp day looks like', 'Based on the 2026 schedule.') + f'<div class="grid g4">{dc}</div>', 'tint') + \
    sec(head('Outcomes', 'What students gain', cls='p-ai') + f'<div class="grid g4">{gc}</div>') + \
    sec('<div class="narrow">' + head('FAQ', 'Common questions') + f'<div class="faq">{fq}</div></div>', 'tint') + \
    cta('Be the first to hear about Summer 2027', 'Join the interest list and we will email you when dates and registration open.', '<a class="btn lg light" href="get-involved.html?topic=camp2027#contact">Join the interest list</a>')
    page('camps.html', 'Summer Camps', 'Quantum-AI Innovators Lab summer camps at the University of Central Arkansas: Summer 2026 AI Innovators Lab and the Summer 2027 Quantum + AI camp.', body)

def camp2026():
    f = facts([('calendar', 'Dates', 'July 6–9, 2026'), ('clock', 'Daily time', 'Check-in 9:00 AM · Check-out 1:00 PM'), ('school', 'Format', 'Commuter camp'), ('users', 'Age range', 'Ages 12–18'), ('pin', 'Location', 'Department of Computer Science and Engineering, University of Central Arkansas'), ('tag', 'Registration fee', '$200')])
    gain = ['Computational thinking', 'Basic programming confidence', 'Problem-solving and teamwork', 'Early exposure to AI concepts']
    body = hero('Summer 2026 · Completed', 'AI Innovators Lab: From Code to Intelligent Systems', 'A commuter summer camp that introduced young learners to programming, artificial intelligence and hands-on problem solving through guided activities, teamwork and creative projects.', [('Summer Camps', 'camps.html'), ('Summer 2026', None)], 'p-ai',
                [('calendar', 'July 6–9, 2026'), ('users', 'Ages 12–18'), ('pin', 'UCA, Conway, Arkansas')],
                f'<a class="btn lg light" href="projects.html">{icon("code")} See the student projects</a>') + \
    sec(f'''<div class="split" style="align-items:start"><div class="reveal">{head("About the camp", "Foundations of coding and AI", cls="p-ai")}<p>The AI Innovators Lab was a short summer experience that introduced students to coding and artificial intelligence in an engaging, beginner-friendly environment. It combined guided instruction, interactive exercises and project-based learning, so students could explore how computers solve problems and how simple AI systems are built.</p>
<p><b>Camp purpose:</b> To teach foundational programming and introductory AI through hands-on activities and guided project work, while encouraging curiosity, creativity and an early interest in computing.</p><h3 style="margin-top:28px">Who attended</h3><p>Students aged 12–18 who are curious about computers, coding, creativity and how intelligent technologies work. The camp was supported by faculty and volunteer staff.</p>
<h3 style="margin-top:28px">What students gained</h3><ul class="checklist p-ai">{"".join(f"<li>{icon('check')}{g}</li>" for g in gain)}</ul></div>
<aside class="card p-ai reveal"><h3>Camp at a glance</h3>{f}</aside></div>''') + \
    sec(head('Daily schedule', 'Four days from code to showcase', 'The camp moved from coding foundations to guided AI exploration and a final student presentation.', cls='p-ai') + timeline(SCHED_2026, 'p-ai'), 'tint') + \
    cta('See what the students built', 'Eight guided AI projects, from image classifiers to spam detectors, with datasets and notebooks.', '<a class="btn lg light" href="projects.html">Student projects</a><a class="btn lg outline-light" href="camp-2027.html">Next camp: Summer 2027</a>')
    page('camp-2026.html', 'Summer 2026 · AI Innovators Lab', 'AI Innovators Lab summer camp, July 6–9, 2026, at the University of Central Arkansas: schedule, details and outcomes.', body, 'camp-2026.html')

def camp2027():
    f = facts([('calendar', 'Dates', 'Summer 2027 · to be announced'), ('clock', 'Daily time', 'To be announced'), ('school', 'Format', 'Commuter camp (planned)'), ('users', 'Age range', 'Planned for ages 12–18'), ('pin', 'Location', 'Department of Computer Science and Engineering, University of Central Arkansas'), ('tag', 'Registration', 'Opens when dates are announced')])
    why = [('ai', 'p-ai', 'AI learns from data', 'Students train models that find patterns and make predictions.'), ('atom', 'p-quantum', 'Quantum computers compute differently', 'Qubits use superposition and entanglement to explore many possibilities.'), ('spark', 'p-life', 'Together they shape the future', 'Researchers are exploring how quantum computing could speed up parts of AI, and how AI helps build better quantum computers.')]
    wc = ''.join(f'<article class="card reveal {c}"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{d}</p></article>' for i, c, t, d in why)
    body = hero('Summer 2027 · In planning', 'Quantum + AI Summer Camp', 'Our next summer camp brings together artificial intelligence and quantum computing. Students will build AI models, program qubits and present a Quantum-AI team project.', [('Summer Camps', 'camps.html'), ('Summer 2027', None)], 'p-quantum',
                [('calendar', 'Summer 2027 · dates TBA'), ('users', 'Planned for ages 12–18'), ('pin', 'UCA, Conway, Arkansas')],
                f'<a class="btn lg light" href="get-involved.html?topic=camp2027#contact">Join the interest list</a><a class="btn lg outline-light" href="program-quantum.html#demo">Try the Qubit Lab now</a>') + \
    sec(head('Why Quantum + AI', 'Two of the most exciting technologies, in one camp', cls='p-quantum') + f'<div class="grid g3">{wc}</div>') + \
    sec(f'''<div class="split" style="align-items:start"><div class="reveal">{head("Planned schedule", "Four days, two technologies", "This is the proposed plan. Details may change as the camp is finalized.", cls="p-quantum")}{timeline(SCHED_2027, "p-quantum")}</div>
<aside class="card p-quantum reveal" style="position:sticky;top:96px"><h3>Camp at a glance</h3>{f}<a class="btn pc" style="margin-top:18px;width:100%" href="get-involved.html?topic=camp2027#contact">Get notified</a></aside></div>''', 'tint') + \
    sec(head('Get ready', 'Warm up before camp', 'Try these now. They are the same ideas students will build on at camp.', cls='p-quantum') + f'''<div class="grid g3"><a class="card hover p-quantum reveal" href="program-quantum.html#demo" style="text-decoration:none;color:inherit"><div class="tile">{icon("atom")}</div><h3>Qubit Lab</h3><p class="muted">Create superposition and entanglement in your browser.</p></a><a class="card hover p-ai reveal" href="program-ai.html#demo" style="text-decoration:none;color:inherit"><div class="tile">{icon("ai")}</div><h3>Teach the AI</h3><p class="muted">See how a model learns from examples.</p></a><a class="card hover p-ai reveal" href="projects.html" style="text-decoration:none;color:inherit"><div class="tile">{icon("code")}</div><h3>2026 AI notebooks</h3><p class="muted">Eight guided Python projects to explore.</p></a></div>''') + \
    cta('Sponsor the Quantum-AI Innovators Lab', 'Scholarships, equipment and guest experts help more Arkansas students take part.', '<a class="btn lg light" href="partners.html">Become a sponsor</a>')
    page('camp-2027.html', 'Summer 2027 · Quantum + AI Camp', 'The Quantum + AI Summer Camp 2027 at the University of Central Arkansas, bringing together artificial intelligence and quantum computing.', body, 'camp-2027.html')

RES = [
 # name, url, program, levels, desc, by, lab
 ('AQuIP AI Module 1: How Machines Learn', 'modules/ai-1.html', 'ai', 'advanced educators', 'A complete high school module: rules vs. learning, features and labels, training a leaf-disease classifier, k-means, a quiz and a teacher guide.', 'Quantum-AI Innovators Lab', True),
 ('AQuIP Quantum Module 1: From Bits to Qubits', 'modules/quantum-1.html', 'quantum', 'advanced educators', 'A complete high school module: superposition, the Bloch sphere, measurement, gate puzzles, a quiz and a teacher guide.', 'Quantum-AI Innovators Lab', True),
 ('Choice Island', 'games/choice-island/index.html', 'life', 'young', 'Eight picture-story adventures about lying, cheating and unkind behavior, with mini-games and talk cards.', 'Quantum-AI Innovators Lab', True),
 ('Life Journey', 'program-life.html#play', 'life', 'young', 'Seven chapters of everyday choices with experiments, stories and reflection questions.', 'Quantum-AI Innovators Lab', True),
 ('Teach the AI', 'program-ai.html#demo', 'ai', 'young junior', 'A browser lab that shows how an AI learns from examples, and how bad data misleads it.', 'Quantum-AI Innovators Lab', True),
 ('Secret code wheel and phishing quiz', 'program-cyber.html#demo', 'cyber', 'young junior', 'Encode and crack Caesar ciphers, then spot the scam messages.', 'Quantum-AI Innovators Lab', True),
 ('Qubit Lab', 'program-quantum.html#demo', 'quantum', 'junior advanced', 'Build two-qubit circuits and see superposition and entanglement.', 'Quantum-AI Innovators Lab', True),
 ('AI camp project notebooks', 'projects.html', 'ai', 'junior advanced', 'Eight guided Python notebooks from the 2026 camp, with datasets.', 'Quantum-AI Innovators Lab', True),
 ('Teachable Machine', 'https://teachablemachine.withgoogle.com/', 'ai', 'young junior', 'Train image, sound and pose models in the browser with no code.', 'Google', False),
 ('Machine Learning for Kids', 'https://machinelearningforkids.co.uk/', 'ai', 'young junior', 'Hands-on machine-learning projects using Scratch and Python.', 'Dale Lane', False),
 ('Day of AI', 'https://www.dayofai.org/', 'ai', 'young junior educators', 'Free K–12 AI lessons and activities for classrooms.', 'MIT RAISE', False),
 ('AI4K12', 'https://ai4k12.org/', 'ai', 'educators', 'The "Five Big Ideas in AI" guidelines for teaching AI in K–12.', 'AAAI and CSTA', False),
 ('Elements of AI', 'https://www.elementsofai.com/', 'ai', 'advanced college', 'A free online introduction to AI for everyone.', 'University of Helsinki and MinnaLearn', False),
 ('Kaggle Learn', 'https://www.kaggle.com/learn', 'ai', 'advanced college', 'Short hands-on courses in Python, machine learning and data.', 'Kaggle', False),
 ("CS50's Introduction to AI with Python", 'https://cs50.harvard.edu/ai/', 'ai', 'advanced college', 'A free university course on search, learning, neural networks and language.', 'Harvard University', False),
 ('Google Colab', 'https://colab.research.google.com/', 'ai coding', 'junior advanced college', 'Run Python notebooks in the browser. Our camp projects use it.', 'Google', False),
 ('Scratch', 'https://scratch.mit.edu/', 'coding', 'young junior', 'Create stories, games and animations with block-based code.', 'MIT Media Lab', False),
 ('Code.org', 'https://code.org/', 'coding', 'young junior educators', 'Free coding courses and the Hour of Code activities.', 'Code.org', False),
 ("Python for beginners", 'https://www.python.org/about/gettingstarted/', 'coding', 'junior advanced', 'The official starting point for learning Python.', 'Python Software Foundation', False),
 ('Be Internet Awesome', 'https://beinternetawesome.withgoogle.com/', 'cyber life', 'young educators', 'Online safety lessons and the Interland game for kids.', 'Google', False),
 ('picoCTF', 'https://picoctf.org/', 'cyber', 'advanced college', 'Free, legal capture-the-flag security challenges for learners.', 'Carnegie Mellon University', False),
 ('CyberPatriot', 'https://www.uscyberpatriot.org/', 'cyber', 'junior advanced', 'National youth cyber-defense competition and camps.', 'Air & Space Forces Association', False),
 ('CYBER.ORG', 'https://cyber.org/', 'cyber', 'educators', 'Free K–12 cybersecurity curriculum and teacher training.', 'CYBER.ORG', False),
 ('CyberChef', 'https://gchq.github.io/CyberChef/', 'cyber', 'advanced college', 'A "cyber Swiss army knife" for encoding, decoding and analyzing data.', 'GCHQ', False),
 ('Common Sense Digital Citizenship', 'https://www.commonsense.org/education/digital-citizenship', 'cyber life', 'young junior educators', 'K–12 lessons on privacy, media balance and online kindness.', 'Common Sense Education', False),
 ('Qiskit', 'https://www.ibm.com/quantum/qiskit', 'quantum', 'advanced college', 'Open-source Python toolkit for programming quantum computers.', 'IBM', False),
 ('Quirk', 'https://algassert.com/quirk', 'quantum', 'junior advanced college', 'Drag-and-drop quantum circuit simulator that runs in the browser.', 'Craig Gidney', False),
 ('Quantum Country', 'https://quantum.country/', 'quantum', 'advanced college', 'An essay-style introduction to quantum computing with built-in review.', 'Andy Matuschak and Michael Nielsen', False),
 ('CASEL', 'https://casel.org/', 'life', 'educators', 'Research and frameworks for social and emotional learning.', 'CASEL', False),
 ('Financial literacy', 'https://www.khanacademy.org/college-careers-more/financial-literacy', 'life', 'advanced college', 'Free lessons on budgeting, saving, credit and more.', 'Khan Academy', False),
 ('Junior Achievement', 'https://www.ja.org/', 'life', 'junior advanced educators', 'Programs on financial literacy, work readiness and entrepreneurship.', 'JA USA', False),
]
PROG_LBL = {'ai': 'AI', 'cyber': 'Cybersecurity', 'quantum': 'Quantum', 'life': 'Life Skills', 'coding': 'Coding'}
LVL_LBL = {'young': 'Ages 8–11', 'junior': 'Ages 12–14', 'advanced': 'Ages 15–18', 'college': 'College', 'educators': 'Educators and parents'}

OWN_ICON = {'Choice Island': 'game', 'Life Journey': 'life', 'Teach the AI': 'ai', 'Secret code wheel and phishing quiz': 'lock', 'Qubit Lab': 'atom', 'AI camp project notebooks': 'code'}

def resources():
    def fb(group, items):
        return f'<div class="filters" role="group" aria-label="{group}"><span class="label">{"Program" if group == "program" else "Audience"}</span>' + ''.join(f'<button class="fbtn" data-group="{group}" data-value="{v}" aria-pressed="{"true" if v == "all" else "false"}">{l}</button>' for v, l in items) + '</div>'
    own, cards = '', ''
    for n, u, prog, lv, d, by, lab in RES:
        pc = prog.split()[0]
        cl = f'p-{pc if pc != "coding" else "brand"}'
        meta = ''.join(f'<span class="badge">{PROG_LBL[p]}</span>' for p in prog.split()) + ''.join(f'<span class="badge">{LVL_LBL[l]}</span>' for l in lv.split())
        if lab:
            own += f'<article class="card own-res res {cl} reveal"><div class="tile">{icon(OWN_ICON.get(n, "star"))}</div><div class="meta">{meta}</div><h3>{n}</h3><p>{d}</p>{arrow("Open", u)}</article>'
        else:
            cards += f'<article class="card res {cl}" data-item data-program="{prog}" data-level="{lv}"><div class="meta">{meta}</div><h3>{n}</h3><p>{d}</p><p class="muted" style="font-size:13.5px">By {by}</p>{arrow("Visit site", u, True)}</article>'
    filt = '<div data-filter>' + fb('program', [('all', 'All')] + list(PROG_LBL.items())) + fb('level', [('all', 'Everyone')] + list(LVL_LBL.items())) + '</div>'
    n_ext = sum(1 for r in RES if not r[6])
    body = hero('Learning resources', 'Free tools to keep learning', 'Our own games and labs first, then trusted free resources from other organizations, sorted by program and age.', [('Learning Resources', None)]) + \
    sec(head('Our resources', 'Made by the Quantum-AI Innovators Lab', 'Games, browser labs and project notebooks created by our lab. Free, no sign-up, and they work on any device.', cls='p-ai') + f'<div class="grid g3">{own}</div>', '', 'ours') + \
    sec(head('External resources', f'{n_ext} trusted resources from other organizations', 'Free courses, tools and lesson plans we recommend. Use the filters to find the right fit.', cls='p-cyber') + f'<div>{filt}<p class="count" data-count aria-live="polite"></p><div class="grid g3">{cards}</div></div><p class="muted" style="margin-top:30px;font-size:14.5px">These links go to other organizations\' websites, which have their own privacy policies. Younger learners should explore with a grown-up.</p>', 'tint', 'external') + \
    cta('Know a great resource?', 'Teachers and families are welcome to suggest additions to this list.', '<a class="btn lg light" href="get-involved.html?topic=general#contact">Suggest a resource</a>')
    page('resources.html', 'Learning Resources', 'Learning resources made by the Quantum-AI Innovators Lab, plus free external resources for AI, cybersecurity, quantum computing, coding and life skills.', body)

PROJ = [
 ('Cat vs Dog Classifier', 'image', 'beginner', ['Image classification', 'CNN'], 'Students upload an image, and the AI predicts whether it shows a cat or a dog.', 'Kaggle Dogs vs Cats', 'https://www.kaggle.com/c/dogs-vs-cats/data', 'AI_Innovators_Lab_01_Cat_vs_Dog_Image_Classifier.ipynb', ''),
 ('Handwritten Digit Recognition', 'image', 'beginner', ['Image classification', 'MNIST'], 'Students draw or test a handwritten number, and the AI predicts the digit from 0 to 9.', 'MNIST', 'https://www.tensorflow.org/datasets/catalog/mnist', 'AI_Innovators_Lab_02_Handwritten_Digit_Recognition.ipynb', ''),
 ('Spam Detection', 'text', 'intermediate', ['Text classification', 'NLP'], 'Students type a text message, and the AI predicts whether it is spam or not.', 'UCI SMS Spam Collection', 'https://archive.ics.uci.edu/dataset/228/sms+spam+collection', 'AI_Innovators_Lab_03_SMS_Spam_Detection.ipynb', ''),
 ('Student Performance Prediction', 'tabular', 'intermediate', ['Tabular data', 'Decision tree'], 'Students use educational data to predict whether a fictional student may pass or need extra support.', 'UCI Student Performance', 'https://archive.ics.uci.edu/dataset/320/student+performance', 'AI_Innovators_Lab_04_Student_Performance_Prediction.ipynb', ''),
 ('Heart Disease Risk Prediction', 'tabular', 'intermediate', ['Tabular data', 'Responsible AI'], 'Students use fictional patient profiles to learn how AI can explore health data responsibly.', 'UCI Heart Disease', 'https://archive.ics.uci.edu/dataset/45/heart+disease', 'AI_Innovators_Lab_05_Heart_Disease_Risk_Prediction.ipynb', 'For education only. This is not medical advice.'),
 ('Movie Recommendation System', 'recommend', 'intermediate', ['Recommendation', 'Similarity'], 'Students enter a favorite movie, and the system recommends similar ones.', 'MovieLens Latest Small', 'https://grouplens.org/datasets/movielens/latest/', 'AI_Innovators_Lab_06_Movie_Recommendation_System.ipynb', ''),
 ('Fake News Detector', 'text', 'advanced', ['Text classification', 'Responsible AI'], 'Students type a news headline, and the AI predicts whether it may be fake or real.', 'Fake and Real News', 'https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset', 'AI_Innovators_Lab_07_Fake_News_Detector.ipynb', 'For education only. This is not a real fact-checking tool.'),
 ('Rock Paper Scissors Classifier', 'image', 'intermediate', ['Image classification', 'Gesture AI'], 'Students upload a hand-gesture image, and the AI predicts rock, paper or scissors.', 'TensorFlow Rock Paper Scissors', 'https://www.tensorflow.org/datasets/catalog/rock_paper_scissors', 'AI_Innovators_Lab_08_Rock_Paper_Scissors_Classifier.ipynb', ''),
]
GH = 'https://github.com/jobair-hossain/QAI-Innovators-Lab/blob/main/Projects/'

def projects():
    TYPE = {'image': 'Images', 'text': 'Text', 'tabular': 'Tables of data', 'recommend': 'Recommendations'}
    LV = {'beginner': 'Beginner', 'intermediate': 'Intermediate', 'advanced': 'Advanced'}
    cards = ''
    for i, (n, t, lv, tags, d, ds, dsu, nb, note) in enumerate(PROJ, 1):
        nt = f'<p class="note">{note}</p>' if note else ''
        badges = f'<span class="badge {"live" if lv == "beginner" else "soon" if lv == "intermediate" else ""}">{LV[lv]}</span>' + ''.join(f'<span class="badge">{x}</span>' for x in tags)
        cards += f'<article class="card proj p-ai reveal" data-item data-level="{lv}" data-kind="{t}"><p class="num">Project {i:02d}</p><h3>{n}</h3><div class="meta" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">{badges}</div><p>{d}</p><p style="font-size:14.5px"><b>Dataset:</b> <a href="{dsu}" target="_blank" rel="noopener">{ds}</a></p>{nt}<div class="btn-row"><a class="btn sm" href="{GH + nb}" target="_blank" rel="noopener">{icon("code")} Open notebook</a></div></article>'
    fb = lambda g, lbl, items: f'<div class="filters" role="group" aria-label="{lbl}"><span class="label">{lbl}</span>' + ''.join(f'<button class="fbtn" data-group="{g}" data-value="{v}" aria-pressed="{"true" if v == "all" else "false"}">{l}</button>' for v, l in items) + '</div>'
    filt = '<div data-filter>' + fb('level', 'Level', [('all', 'All levels')] + list(LV.items())) + fb('kind', 'Data', [('all', 'All data')] + list(TYPE.items())) + '</div>'
    steps = ['Choose one project with your team', 'Open the notebook and run the code step by step', 'Change a few settings and see what happens', 'Test your own example', 'Prepare a short explanation of what your AI does']
    st = ''.join(f'<li class="p-ai reveal"><div class="t-num">{i}</div><div class="card" style="padding:18px 22px"><b>{s}</b></div></li>' for i, s in enumerate(steps, 1))
    guide = ['What problem our AI project solves', 'Which dataset we used', 'What the model predicts', 'What result or accuracy we achieved', 'One real-world use of the project', 'One limitation or responsible-AI concern']
    gl = ''.join(f'<li><label style="display:flex;gap:12px;align-items:flex-start;cursor:pointer"><input type="checkbox" data-check="{i}" style="width:22px;height:22px;accent-color:var(--ai);margin-top:2px">{g}</label></li>' for i, g in enumerate(guide))
    body = hero('Student projects', 'Built by students, step by step', 'Beginner-friendly AI and machine-learning projects from the 2026 AI Innovators Lab camp. Each one has a problem, a dataset and a guided notebook.', [('Student Projects', None)], 'p-ai',
                [('code', '8 guided notebooks'), ('db', 'Open datasets'), ('users', 'Team projects')]) + \
    sec(f'''<div class="split" style="align-items:start"><div class="reveal">{head("How it works", "Five steps to “I built an AI model.”", "Students work in teams, follow a guided notebook and then make the project their own.", cls="p-ai")}</div><ol class="timeline">{st}</ol></div>''') + \
    sec(head('Project library', 'Choose a project', cls='p-ai') + f'<div>{filt}<p class="count" data-count aria-live="polite"></p><div class="grid g2">{cards}</div></div>', 'tint', 'projects') + \
    sec(f'''<div class="split" style="align-items:start"><div class="reveal">{head("Presentation guide", "Get ready for the showcase", "Every team explains these six things. Tick them off as your team gets ready. Your ticks are saved in this browser.", cls="p-ai")}</div>
<div class="card p-ai reveal"><ul class="checklist" style="gap:16px;list-style:none;padding:0">{gl}</ul><p class="readout" id="checkProg" style="margin-top:18px" aria-live="polite"></p></div></div>''') + \
    sec(head('Lab showcase', 'Learning games built by the lab', cls='p-life') + game_cards(), 'tint') + \
    cta('Share your project', 'Built something at camp or at home? Send it to us and it could be featured here.', '<a class="btn lg light" href="get-involved.html?topic=general#contact">Share a project</a>')
    page('projects.html', 'Student Projects', 'AI and machine-learning student projects from the Quantum-AI Innovators Lab summer camp, with datasets and guided Google Colab notebooks.', body)

DIRECTOR = dict(
    name='Md Jobair Hossain Faruk, Ph.D.', initials='JF', photo='assets/img/team/faruk.jpg',
    title='Assistant Professor', role='Founder and Director',
    dept='Department of Computer Science and Engineering, University of Central Arkansas',
    bio='Founded the Quantum-AI Innovators Lab to bring hands-on learning in AI, cybersecurity, quantum computing and life skills to young people. Organized the 2026 AI Innovators Lab summer camp and also leads the Q-SHIELD research lab.',
    research='Artificial Intelligence, Quantum Machine Learning, Health Informatics, Cybersecurity, Software Engineering',
    edu=['Ph.D. in Computer Science, New York Institute of Technology', 'M.S. in Software Engineering, Kennesaw State University', 'B.S. in Software Engineering, Sultan Idris Education University, Malaysia'],
    office='MCS 321', profile='https://uca.edu/cse/facultystaff/md-jobair-hossain-faruk/', web='https://faculty.uca.edu/mhossainfaruk')

# Faculty mentors. Source: UCA Department of Computer Science and Engineering faculty pages (December 2026).
MENTORS = [
    dict(name='Jonathan Baarsch, Ph.D.', initials='JB', photo='assets/img/team/baarsch.jpg', title='Lecturer I', cls='p-ai',
         research='Computer Science Education',
         edu=['Ph.D. in English Literature, University of Wisconsin–Madison', 'M.S. in Computer Systems Technology, Louisiana State University Shreveport', 'M.A. in Humanities, University of Chicago', 'B.A. in Literature, Claremont McKenna College'],
         note='', profile='https://uca.edu/cse/facultystaff/jonathan-baarsch/'),
    dict(name='Vamsi Paruchuri, Ph.D.', initials='VP', photo='assets/img/team/paruchuri.jpg', title='Professor', cls='p-quantum',
         research='AI-integrated cybersecurity, cyber-physical systems, intelligent transportation systems, networking and privacy-preserving systems',
         edu=['Ph.D. in Computer Science, Louisiana State University', 'M.S. in Electrical Engineering, The Ohio State University', 'B.S. in Electronics and Communications Engineering, Sri Venkateswara University, India'],
         note="Has led NSF-supported initiatives and established Arkansas's first NSF Computer Science REU site.",
         profile='https://uca.edu/cse/facultystaff/vamsi-paruchuri/'),
    dict(name='Sharif Ullah, Ph.D.', initials='SU', photo='assets/img/team/ullah.jpg', title='Assistant Professor', cls='p-cyber',
         research='Cybersecurity, cyber threat analysis, anomaly detection, adversarial behavior analysis, industrial internet of things (IIoT)',
         edu=['Ph.D. in Electrical and Computer Engineering, Old Dominion University', 'M.Sc. in Applied Physics, Electronics and Communication Engineering, University of Dhaka', 'B.Sc. in Applied Physics, Electronics and Communication Engineering, University of Dhaka'],
         note='', profile='https://uca.edu/cse/facultystaff/sharif-ullah/'),
]

def avatar(p):
    if p['photo']:
        return f'<div class="avatar photo"><img src="{p["photo"]}" alt="Photo of {p["name"].split(",")[0]}" width="440" height="440" loading="lazy"></div>'
    return f'<div class="avatar" aria-hidden="true">{p["initials"]}</div>'

def team():
    d = DIRECTOR
    edu = ''.join(f'<li>{e}</li>' for e in d['edu'])
    director = f'''<article class="card director reveal p-ai" style="padding:34px"><div class="director-grid"><div class="person">{avatar(d)}<div><p class="eyebrow" style="margin-bottom:4px">{d["role"]}</p><h2 style="font-size:32px;margin-bottom:6px">{d["name"]}</h2><p class="role">{d["title"]} · {d["dept"]}</p>
<p>{d["bio"]}</p>
<ul class="contact-list"><li>{icon("mail")}<a href="mailto:{EMAIL}">{EMAIL}</a></li><li>{icon("pin")}Office {d["office"]}, University of Central Arkansas, Conway, Arkansas</li></ul>
<div class="btn-row" style="margin-top:16px">{arrow("UCA faculty profile", d["profile"], True)}{arrow("Faculty website", d["web"], True)}</div></div></div>
<dl><div><dt>Research interests</dt><dd>{d["research"]}</dd></div><div><dt>Education</dt><dd><ul class="edu">{edu}</ul></dd></div></dl></div></article>'''
    cards = ''
    for m in MENTORS:
        edu = ''.join(f'<li>{e}</li>' for e in m['edu'])
        note = f'<p class="muted" style="font-size:15px">{m["note"]}</p>' if m['note'] else ''
        cards += f'''<article class="card person-card reveal {m["cls"]}">{avatar(m)}<p class="eyebrow" style="margin-bottom:4px">Faculty mentor</p><h3>{m["name"]}</h3><p class="role">{m["title"]}, Computer Science and Engineering</p>{note}
<dl><div><dt>Research interests</dt><dd>{m["research"]}</dd></div><div><dt>Education</dt><dd><ul class="edu">{edu}</ul></dd></div></dl>{arrow("UCA faculty profile", m["profile"], True)}</article>'''
    roles = [('school', 'Student mentors', 'UCA students who guide camp teams, help debug code and coach presentations.'), ('book', 'Curriculum contributors', 'Educators and researchers who help design activities and learning games.'), ('chat', 'Guest speakers', 'Professionals in AI, security and quantum who share real-world stories.')]
    rc = ''.join(f'<article class="card reveal p-cyber"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{x}</p></article>' for i, t, x in roles)
    body = hero('Our team', 'The people behind the lab', 'Faculty, mentors and volunteers who make every camp and workshop possible.', [('Our Team', None)]) + \
    sec(head('Lab leadership', 'Founder and Director', cls='p-ai') + director) + \
    sec(head('Faculty mentors', 'Our mentors', 'Faculty from the UCA Department of Computer Science and Engineering who guide our programs and students.', cls='p-quantum') + f'<div class="grid g3">{cards}</div><p class="muted" style="margin-top:22px;font-size:14px">Photos, titles, degrees and research interests are from the faculty profiles on the UCA Department of Computer Science and Engineering website.</p>', 'tint') + \
    sec(head('Volunteers', 'Camp volunteers and student mentors', 'Our camps are also supported by volunteer staff and UCA student mentors.', cls='p-cyber') + f'''<div class="grid g3">
<!-- To add a volunteer or student mentor, copy this card and fill it in:
<article class="card person-card p-cyber"><div class="avatar" aria-hidden="true">AB</div><h3>Full Name</h3><p class="role">Student Mentor</p><p class="muted">One or two sentences about them.</p></article>
-->
<article class="card slot reveal p-cyber"><div class="tile">{icon("users")}</div><h3>Join our mentor team</h3><p class="muted">UCA students and volunteers: help young innovators build their first projects.</p>{arrow("Volunteer with us", "get-involved.html?topic=volunteer#contact")}</article></div>''') + \
    sec(head('Roles', 'Ways to be part of the team', cls='p-cyber') + f'<div class="grid g3">{rc}</div>', 'tint') + \
    cta('Want to join the team?', 'We welcome mentors, volunteers, curriculum contributors and guest speakers.', '<a class="btn lg light" href="get-involved.html?topic=volunteer#contact">Get in touch</a>')
    page('team.html', 'Our Team', 'Meet the founder, faculty mentors and volunteers of the Quantum-AI Innovators Lab at the University of Central Arkansas.', body)

def partners():
    ways = [('gift', 'Camp scholarships', 'Help students attend regardless of their family\'s budget.'), ('ai', 'Equipment and software', 'Laptops, devices and cloud credits for hands-on labs.'), ('book', 'Curriculum and experts', 'Co-design activities or send speakers and mentors.'), ('star', 'Showcase and events', 'Support the end-of-camp showcase and community events.'), ('school', 'School partnerships', 'Bring workshops and learning games to your classrooms.'), ('globe', 'Community outreach', 'Help us reach more students across Arkansas.')]
    wc = ''.join(f'<article class="card reveal p-life"><div class="tile">{icon(i)}</div><h3>{t}</h3><p class="muted">{d}</p></article>' for i, t, d in ways)
    why = ['Inspire the next generation of Arkansas innovators', 'Support early, hands-on STEM learning in growing fields', 'Connect with talented students and future employees', 'Be recognized as a supporter of the lab']
    body = hero('Partners and sponsors', 'Building the future together', 'Our programs are possible because of the institutions and organizations that support them.', [('Partners and Sponsors', None)], 'p-life') + \
    sec(head('Our partners', 'Where we work', cls='p-life') + f'''<div class="grid g2"><article class="card reveal p-brand"><div class="tile">{icon("school")}</div><p class="eyebrow" style="margin-bottom:4px">Host institution</p><h3>University of Central Arkansas</h3><p class="muted">The Department of Computer Science and Engineering hosts our camps and workshops in Conway, Arkansas.</p></article>
<article class="card reveal p-ai"><div class="tile">{icon("flask")}</div><p class="eyebrow" style="margin-bottom:4px">Founding lab</p><h3>Q-SHIELD Lab</h3><p class="muted">The research lab that created the Quantum-AI Innovators Lab and shares its expertise with our education and outreach programs.</p>{arrow("Visit the Q-SHIELD Lab", QSHIELD, True)}</article></div>''') + \
    sec(head('Become a sponsor', 'Ways to support the lab', 'Every partnership is shaped around what matters to you. Here are a few ideas.', cls='p-life') + f'<div class="grid g3">{wc}</div>', 'tint') + \
    sec(f'''<div class="split"><div class="reveal">{head("Why partner with us", "Make a lasting difference", cls="p-life")}<ul class="checklist p-life">{"".join(f"<li>{icon('check')}{w}</li>" for w in why)}</ul></div>
<div class="card slot reveal p-life" style="align-items:center;text-align:center;padding:40px"><div class="tile">{icon("spark")}</div><h3>Your organization here</h3><p class="muted">Become one of the first sponsors of the Quantum-AI Innovators Lab and the Summer 2027 Quantum-AI camp.</p><a class="btn pc" href="get-involved.html?topic=sponsor#contact">Start a conversation</a></div></div>''') + \
    cta('Let\'s talk about partnership', 'Tell us about your organization and we will reply with ideas that fit.', '<a class="btn lg light" href="get-involved.html?topic=sponsor#contact">Contact us</a>')
    page('partners.html', 'Partners and Sponsors', 'Partners and sponsors of the Quantum-AI Innovators Lab, and how organizations can support camps, scholarships and STEM outreach.', body)

def involved():
    aud = [('students', 'rocket', 'p-ai', 'Students and families', 'Join a summer camp, play our learning games and try the interactive labs at home.', 'Join the 2027 interest list', 'camp2027'),
           ('schools', 'school', 'p-cyber', 'Schools and teachers', 'Bring a workshop to your classroom or use our free games and resources in lessons.', 'Request a workshop', 'workshop'),
           ('volunteer', 'users', 'p-quantum', 'UCA students and volunteers', 'Mentor camp teams, help build activities and gain teaching experience.', 'Volunteer with us', 'volunteer'),
           ('sponsor', 'gift', 'p-life', 'Sponsors and partners', 'Fund scholarships, equipment or events and help more students take part.', 'Become a sponsor', 'sponsor')]
    ac = ''.join(f'<article class="card hover reveal {c}" id="{i}"><div class="tile">{icon(ic)}</div><h3>{t}</h3><p class="muted">{d}</p><a class="link-arrow" href="get-involved.html?topic={tp}#contact">{b}{icon("arrow")}</a></article>' for i, ic, c, t, d, b, tp in aud)
    form = f'''<form class="card reveal" id="contactForm" novalidate><div class="grid g2" style="gap:0 18px"><div class="field"><label for="fName">Your name</label><input type="text" id="fName" name="name" required autocomplete="name"></div><div class="field"><label for="fEmail">Email</label><input type="email" id="fEmail" name="email" required autocomplete="email"></div></div>
<div class="grid g2" style="gap:0 18px"><div class="field"><label for="fRole">I am a</label><select id="fRole" name="role"><option>Parent or guardian</option><option>Student</option><option>Teacher or school</option><option>UCA student or volunteer</option><option>Sponsor or partner</option><option>Other</option></select></div>
<div class="field"><label for="fTopic">Topic</label><select id="fTopic" name="topic"><option value="camp2027">Summer 2027 interest list</option><option value="workshop">Workshop for my school or group</option><option value="volunteer">Volunteering or mentoring</option><option value="sponsor">Sponsorship or partnership</option><option value="general">General question</option></select></div></div>
<div class="field"><label for="fMsg">Message</label><textarea id="fMsg" name="message" required placeholder="Tell us a little about what you are looking for."></textarea></div>
<div class="btn-row"><button class="btn" type="submit">{icon("mail")} Write the email</button><span class="muted" style="font-size:14px">This opens your own email app with the message ready to send. Nothing is stored on this website.</span></div>
<p class="readout" id="formNote" hidden style="margin-top:16px">Your email app should open now. If it does not, write to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p></form>'''
    body = hero('Get involved', 'There is a place for you here', 'Learn with us, teach with us, or help more young people discover AI, cybersecurity, quantum computing and life skills.', [('Get Involved', None)], 'p-cyber') + \
    sec(f'<div class="grid g4">{ac}</div>') + \
    sec(f'''<div class="split" style="align-items:start"><div class="reveal">{head("Contact", "Send us a message", "We read every message and reply as soon as we can.", cls="p-cyber")}<ul class="contact-list" style="gap:14px"><li>{icon("mail")}<a href="mailto:{EMAIL}">{EMAIL}</a></li><li>{icon("pin")}Department of Computer Science and Engineering, University of Central Arkansas, Conway, Arkansas</li></ul></div>{form}</div>''', 'tint', 'contact')
    page('get-involved.html', 'Get Involved', 'Join a camp, request a school workshop, volunteer as a mentor or sponsor the Quantum-AI Innovators Lab.', body)

def notfound():
    body = sec(f'<div class="narrow center" style="padding:40px 0"><p class="eyebrow">Error 404</p><h1>This page wandered off</h1><p class="lead">Even the best experiments sometimes take a wrong turn. Let\'s get you back on track.</p><div class="btn-row" style="justify-content:center"><a class="btn lg" href="index.html">Go home</a><a class="btn lg ghost" href="programs.html">See programs</a></div></div>')
    page('404.html', 'Page not found', 'Page not found.', body)

home(); about(); programs()
program_page('ai', demo_ai(), 'Teach the AI', 'Tap to add examples, then test the AI. Can you make it smarter, or trick it?')
program_page('cyber', demo_cyber(), 'Codes, ciphers and scams', 'Encode secret messages, crack a code and practice spotting phishing.')
program_page('quantum', demo_quantum(), 'Qubit Lab', 'Build a real two-qubit circuit and measure it. The math is the same one used by quantum computers.')
life_page(); camps(); camp2026(); camp2027(); resources(); projects(); team(); partners(); involved(); notfound()
with open(os.path.join(OUT, 'assets', 'favicon.svg'), 'w') as f:
    f.write(logo('i').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))
print('built', len([x for x in os.listdir(OUT) if x.endswith('.html')]), 'pages')
