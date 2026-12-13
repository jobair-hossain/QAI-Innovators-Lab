/* Choice Island: everything children read.
   Story node: { s: scene, t: text, n: next node }  or  { s, t, q: question, ch: [[label, node, good]] }
   or an ending { s, t, end: 'good' | 'oops' }.
   Scene: { bg, c: [[person, mood, x]], p: [[thing, x, y, size]] }
   Quiz option: [text, points (2 best, 1 okay, 0 not good), what happens] */
const ADVENTURES = [
  {
    id: 'snowball', title: 'The Snowball Lie', place: 'Snowy Hill', topic: 'Lying', color: '#3A9BDC', soft: '#DDF1FF',
    short: 'Why one little lie keeps growing.',
    hello: 'A lie starts tiny, like a little snowball. But watch what happens when it starts to roll!',
    lesson: 'A lie is like a snowball. The longer it rolls, the bigger it gets. The truth stops it while it is still small.',
    badge: 'Truth Teller',
    story: {
      start: 's1', nodes: {
        s1: { s: { bg: 'home', c: [['leo', 'happy', 150]], p: [['ball', 250, 170, 40]] }, t: 'Leo loved soccer. Mom always said, "No ball games in the house!" But it was raining, and Leo was SO bored.', n: 's2' },
        s2: { s: { bg: 'home', c: [['leo', 'surprised', 70]], p: [['brokenPot', 230, 150, 80], ['ball', 330, 170, 34]] }, t: 'CRASH! Leo kicked the ball, and it hit Mom\'s favorite flower pot. It broke into pieces!', n: 's3' },
        s3: { s: { bg: 'home', c: [['leo', 'worried', 60]], p: [['brokenPot', 200, 150, 80], ['cat', 290, 150, 80]] }, t: 'Leo heard Mom coming. Whiskers the cat was sitting right next to the mess...', q: 'What should Leo do?', ch: [['Tell Mom the truth', 't1', 1], ['Say Whiskers did it', 'l1', 0]] },
        l1: { s: { bg: 'home', c: [['leo', 'sneaky', 40], ['mom', 'angry', 230]], p: [['cat', 150, 160, 70]] }, t: '"Whiskers knocked it over!" said Leo. Mom frowned. "Bad kitty! Whiskers sleeps in the garage tonight."', n: 'l2' },
        l2: { s: { bg: 'night', c: [['leo', 'sad', 150]] }, t: 'That night Leo couldn\'t sleep. Whiskers was cold and alone in the garage. And it was because of Leo\'s lie.', n: 'l3' },
        l3: { s: { bg: 'kitchen', c: [['mom', 'neutral', 230], ['leo', 'worried', 60]] }, t: 'In the morning Mom asked, "Did you SEE Whiskers do it?" Leo had to tell a second lie: "Yes, I saw her jump!" The lie was getting bigger, like a snowball.', n: 'l4' },
        l4: { s: { bg: 'kitchen', c: [['ava', 'surprised', 30], ['leo', 'worried', 140], ['mom', 'surprised', 250]] }, t: 'But Leo\'s sister Ava had seen everything. "That\'s not true! Leo was kicking his ball inside!"', n: 'l5' },
        l5: { s: { bg: 'kitchen', c: [['leo', 'sad', 70], ['mom', 'sad', 230]] }, t: 'Mom looked sad, not angry. "I\'m not upset about the pot. I\'m sad that you didn\'t tell me the truth. Now how will I know when you are telling the truth?"', end: 'oops', what: 'One lie needed another lie. Whiskers was punished for nothing. Leo still had to help pay for the pot, and now he also had to win back Mom\'s trust.' },
        t1: { s: { bg: 'home', c: [['leo', 'worried', 60], ['mom', 'surprised', 230]], p: [['brokenPot', 150, 160, 70]] }, t: '"Mom... I was kicking my ball inside. I broke your pot. I\'m really sorry."', n: 't2' },
        t2: { s: { bg: 'home', c: [['leo', 'worried', 60], ['mom', 'happy', 230]] }, t: 'Mom took a deep breath. "Thank you for telling me the truth. I know that was hard. That was brave."', n: 't3' },
        t3: { s: { bg: 'home', c: [['leo', 'happy', 60], ['mom', 'happy', 230]], p: [['pot', 160, 150, 70]] }, t: '"Let\'s clean it up together. And ball games stay outside, okay?" Leo helped sweep, and he saved his pocket money to buy Mom a new pot.', n: 't4' },
        t4: { s: { bg: 'home', c: [['leo', 'proud', 150]], p: [['cat', 260, 160, 70], ['pot', 50, 150, 70]] }, t: 'Leo felt light and happy inside. Whiskers purred on the sofa, safe and warm.', end: 'good', what: 'Leo still had a consequence. But it stayed small, Whiskers was safe, and Mom trusts Leo even more now.' },
      }
    },
    quiz: [
      { who: 'ben', q: 'You spill juice on the couch. Nobody saw. What do you do?', o: [
        ['Tell a grown-up and help clean it', 2, 'Brave and honest! Stains are easier to clean right away, too.'],
        ['Flip the cushion over', 0, 'Hiding it is a kind of lie. Someone will find the stain later, and then there are two problems.'],
        ['Say your little brother did it', 0, 'That lie hurts someone else. Your brother would get in trouble for nothing.']] },
      { who: 'lily', q: 'Your friend asks if you like her drawing. You think it is just okay.', o: [
        ['"I love the colors you used!"', 2, 'You can be honest AND kind. Find something true that you really like.'],
        ['"It\'s ugly."', 0, 'That might be honest, but it isn\'t kind. Honesty doesn\'t mean being mean.'],
        ['"It\'s the best drawing in the whole world!"', 1, 'Kind, but not quite true. Try finding something you really do like about it.']] },
      { who: 'sam', q: 'You told a lie yesterday. Today you feel bad about it.', o: [
        ['Go and tell the truth now', 2, 'It\'s never too late! The truth stops the snowball from growing.'],
        ['Hope nobody finds out', 0, 'Worry keeps growing while a lie stays hidden. Telling the truth makes you feel lighter.'],
        ['Tell another lie so the first one seems true', 0, 'A second lie makes the snowball bigger. Now there are two lies to remember.']] },
      { who: 'zoe', q: 'Mom asks, "Did you brush your teeth?" You didn\'t.', o: [
        ['"Not yet! I\'ll do it now."', 2, 'Honest and responsible. Easy!'],
        ['"Yes!"', 0, 'A tiny lie... but tiny lies grow. And your teeth still aren\'t brushed!'],
        ['Run away and don\'t answer', 0, 'Running away doesn\'t fix it. Just tell the truth and go brush.']] },
    ],
    talk: ['Why do you think people sometimes lie?', 'How does your body feel when you are hiding something?', 'What could a grown-up say that makes it easier to tell the truth?'],
    pledges: ['I will tell the truth, even when it is hard.', 'If I tell a lie, I will fix it quickly.', 'I will be honest AND kind.'],
  },
  {
    id: 'bridge', title: 'The Shortcut Bridge', place: 'Rushing River', topic: 'Cheating', color: '#F08A24', soft: '#FFEBD6',
    short: 'Why copying answers is a broken bridge.',
    hello: 'Cheating looks like a shortcut. But is it a bridge you can really walk on?',
    lesson: 'Cheating might look like a shortcut. But you skip the learning, and what you didn\'t learn is waiting for you later.',
    badge: 'Bridge Builder',
    story: {
      start: 'a1', nodes: {
        a1: { s: { bg: 'home', c: [['amir', 'happy', 150]], p: [['gamepad', 260, 150, 60]] }, t: 'Amir had a spelling test on Friday. But all week he played games instead of practicing.', n: 'a2' },
        a2: { s: { bg: 'school', c: [['amir', 'worried', 60], ['jay', 'neutral', 230]], p: [['paper', 150, 170, 50]] }, t: 'During the test, Amir didn\'t know how to spell "because". He could see Jay\'s paper. Jay always gets them right.', q: 'What should Amir do?', ch: [['Try his best on his own', 'h1', 1], ['Copy Jay\'s answers', 'c1', 0]] },
        c1: { s: { bg: 'school', c: [['amir', 'sneaky', 60], ['jay', 'neutral', 230]], p: [['paper', 160, 170, 50]] }, t: 'Amir peeked and copied. He got 10 out of 10! The teacher put a gold star on his paper.', n: 'c2' },
        c2: { s: { bg: 'school', c: [['amir', 'worried', 60], ['teacher', 'happy', 230]], p: [['star', 160, 120, 50]] }, t: '"Wonderful, Amir! You\'re moving up to the Super Spellers group!" Amir smiled. But his tummy felt funny.', n: 'c3' },
        c3: { s: { bg: 'school', c: [['amir', 'sad', 150]], p: [['paper', 260, 170, 50]] }, t: 'In Super Spellers, the words were even harder. Amir didn\'t know them, and now there was no one to copy.', n: 'c4' },
        c4: { s: { bg: 'school', c: [['amir', 'sad', 30], ['jay', 'angry', 130], ['teacher', 'sad', 250]] }, t: 'Then the teacher noticed that Amir\'s and Jay\'s tests had the same mistakes. Both boys had to miss recess to explain. Jay was really upset.', end: 'oops', what: 'Copying got Amir a good grade for one day. But he didn\'t learn the words, his friend got in trouble too, and the teacher trusted him less.' },
        h1: { s: { bg: 'school', c: [['amir', 'worried', 150]], p: [['paper', 260, 170, 50]] }, t: 'Amir covered his eyes from Jay\'s paper and sounded out the word. "B-e-c-u-z?" He wasn\'t sure.', n: 'h2' },
        h2: { s: { bg: 'school', c: [['amir', 'sad', 60], ['teacher', 'happy', 230]] }, t: 'He got 6 out of 10. Amir was disappointed. But the teacher said, "Thank you for your honest work. Now I know exactly which words to help you with."', n: 'h3' },
        h3: { s: { bg: 'home', c: [['amir', 'happy', 60], ['dad', 'happy', 220]], p: [['book', 150, 160, 60]] }, t: 'At home, Amir practiced with Dad for 10 minutes every day. Dad turned it into a game!', n: 'h4' },
        h4: { s: { bg: 'school', c: [['amir', 'proud', 150]], p: [['paper', 50, 160, 60], ['star', 270, 110, 60]] }, t: 'The next Friday, Amir got 9 out of 10. Every single word was his own. That felt AMAZING.', end: 'good', what: 'Honest work was slower, but Amir really learned. His 9 belonged to him. That is a bridge strong enough to walk on.' },
      }
    },
    quiz: [
      { who: 'amir', q: 'During a test, you can see a classmate\'s answers.', o: [
        ['Look away and do your own work', 2, 'Your answers show what YOU know, so your teacher can help you.'],
        ['Copy just one answer', 0, 'Even one copied answer is cheating, and it doesn\'t help you learn.'],
        ['Ask your friend to whisper the answer', 0, 'Now you\'re both cheating, and both of you could get in trouble.']] },
      { who: 'jay', q: 'You are losing a board game. You could secretly move your piece.', o: [
        ['Keep playing fair', 2, 'Winning by cheating isn\'t really winning. Fair play keeps games fun for everyone.'],
        ['Move it when no one is looking', 0, 'If the others find out, they won\'t want to play with you anymore.'],
        ['Quit the game', 1, 'Quitting isn\'t cheating, but it isn\'t much fun either. It\'s okay to lose; you can try again!']] },
      { who: 'mia', q: 'Your friend wants to copy your homework.', o: [
        ['Offer to explain how you did it', 2, 'Helping your friend learn is real friendship.'],
        ['Let them copy', 0, 'Your friend doesn\'t learn, and you could both get in trouble.'],
        ['Say "No!" and walk away', 1, 'Saying no is right! Offering to help would be even kinder.']] },
      { who: 'ben', q: 'An app could do your whole homework for you.', o: [
        ['Try it yourself first, then check your work', 2, 'Smart! Tools can help you learn, as long as YOU do the thinking.'],
        ['Copy all its answers', 0, 'Copied answers don\'t put anything in your brain. The test will show it.'],
        ['Skip the homework', 0, 'Skipping means missing the practice you need.']] },
    ],
    talk: ['Why do you think some kids cheat?', 'How would you feel if someone cheated to beat you in a game?', 'What can you do when something feels too hard?'],
    pledges: ['I will do my own work, even when it is hard.', 'I will ask for help instead of copying.', 'I will play fair, even when I am losing.'],
  },
  {
    id: 'heart', title: 'The Crumpled Heart', place: 'Paper Village', topic: 'Mean words and not listening', color: '#E8476B', soft: '#FFE3EA',
    short: 'What mean words do to the people we love.',
    hello: 'Hearts are a bit like paper. Let\'s see what happens when mean words crumple them.',
    lesson: 'Angry feelings are okay. Mean words are not. Every mean word leaves a mark on someone\'s heart.',
    badge: 'Kind Words Hero',
    story: {
      start: 'n1', nodes: {
        n1: { s: { bg: 'living', c: [['nora', 'happy', 150]], p: [['couch', 120, 160, 150], ['tablet', 250, 150, 50]] }, t: 'Nora was watching her favorite show on the tablet. It was the best part!', n: 'n2' },
        n2: { s: { bg: 'living', c: [['nora', 'neutral', 60], ['momN', 'neutral', 230]], p: [['tablet', 150, 160, 50]] }, t: '"Nora, time to turn it off and set the table," said Mom. "Dinner is ready."', n: 'n3' },
        n3: { s: { bg: 'living', c: [['nora', 'angry', 150]], p: [['tablet', 260, 160, 50]] }, t: 'Nora felt a big, hot, angry feeling. She wanted to finish her show!', q: 'What should Nora do?', ch: [['Shout something mean', 'm1', 0], ['Take a deep breath first', 'k1', 1]] },
        m1: { s: { bg: 'living', c: [['nora', 'angry', 60], ['momN', 'sad', 230]] }, t: '"You\'re the WORST mom ever! I hate you!" Nora shouted. Then she stomped away and slammed the door.', n: 'm2' },
        m2: { s: { bg: 'kitchen', c: [['momN', 'sad', 150]], p: [['heart', 270, 90, 50]] }, t: 'Mom sat quietly at the table. Her eyes looked sad. Nora\'s words had crumpled her heart.', n: 'm3' },
        m3: { s: { bg: 'night', c: [['nora', 'sad', 150]] }, t: 'Later, Nora felt bad. She didn\'t really mean it. She had just been so angry.', n: 'm4' },
        m4: { s: { bg: 'kitchen', c: [['nora', 'sad', 60], ['momN', 'happy', 220]] }, t: '"Mom, I\'m sorry I said that. I was angry, but it wasn\'t okay." Mom hugged her. "Thank you for saying sorry. Those words really hurt me."', end: 'oops', what: 'Saying sorry helped a lot! But the hurt didn\'t disappear right away. Mean words are like crumpling a paper heart: you can smooth it out, but some lines stay.' },
        k1: { s: { bg: 'living', c: [['nora', 'worried', 150]] }, t: 'Nora took a big, slow breath. In... and out. The angry feeling got a little smaller.', n: 'k2' },
        k2: { s: { bg: 'living', c: [['nora', 'neutral', 60], ['momN', 'neutral', 230]] }, t: '"Mom, can I please finish this show? It ends in 5 minutes. Then I\'ll set the table super fast."', n: 'k3' },
        k3: { s: { bg: 'living', c: [['nora', 'happy', 60], ['momN', 'happy', 230]] }, t: 'Mom smiled. "Thank you for asking so nicely. Okay, 5 minutes!"', n: 'k4' },
        k4: { s: { bg: 'kitchen', c: [['nora', 'proud', 60], ['momN', 'happy', 230]], p: [['pan', 160, 140, 60]] }, t: 'Nora set the table, and they had a cozy dinner together.', end: 'good', what: 'Nora still felt angry for a moment, but she used calm words. Calm words solve problems. Mean words make new ones.' },
      }
    },
    quiz: [
      { who: 'max', q: 'Your little brother breaks your toy by accident. You feel angry.', o: [
        ['Say "I\'m really upset" and take a breath', 2, 'You named your feeling without hurting anyone. That\'s strong!'],
        ['Yell "You ruin everything!"', 0, 'Those words crumple his heart, and it was an accident.'],
        ['Break one of his toys back', 0, 'Now two toys are broken and two people are sad.']] },
      { who: 'nora', q: 'Dad says it\'s bedtime. You want to stay up.', o: [
        ['Ask nicely for 5 more minutes', 2, 'Asking calmly shows respect. Sometimes the answer is yes!'],
        ['Roll your eyes and stomp off', 0, 'Eye-rolling says "I don\'t respect you" without any words.'],
        ['Pretend you didn\'t hear', 0, 'Ignoring someone makes them feel like they don\'t matter.']] },
      { who: 'ben', q: 'You said something mean to a friend.', o: [
        ['Say sorry and what you\'ll do differently', 2, 'A real sorry names what you did and how you\'ll fix it.'],
        ['Pretend it never happened', 0, 'Your friend still remembers. Pretending doesn\'t smooth the heart.'],
        ['Say "It was just a joke!"', 0, 'If it hurt, it wasn\'t a joke to them. A real sorry helps.']] },
      { who: 'priya', q: 'Mom is talking to you, but you are watching a video.', o: [
        ['Pause it and look at her', 2, 'Looking at someone when they talk shows you care.'],
        ['Say "uh-huh" without listening', 0, 'She can tell you aren\'t listening, and it makes her feel ignored.'],
        ['Turn the volume up', 0, 'That tells Mom the video matters more than she does.']] },
    ],
    talk: ['What are some words that feel like a hug?', 'What can you do with a big angry feeling instead of shouting?', 'Has anyone ever said something that crumpled YOUR heart? How did you feel?'],
    pledges: ['When I am angry, I will breathe before I speak.', 'I will listen when my family talks to me.', 'If I hurt someone, I will say a real sorry.'],
  },
  {
    id: 'garden', title: 'The Promise Garden', place: 'Sunny Garden', topic: 'Keeping promises', color: '#3FA34D', soft: '#E2F6DF',
    short: 'Why a promise needs care every day.',
    hello: 'A promise is like a seed. Let\'s see what grows when you take care of it.',
    lesson: 'A promise is like a seed. It only grows if you take care of it every single day.',
    badge: 'Promise Keeper',
    story: {
      start: 'g1', nodes: {
        g1: { s: { bg: 'garden', c: [['sam', 'happy', 60], ['grandma', 'happy', 220]], p: [['plant', 150, 130, 70]] }, t: 'Grandma was going away for one week. "Sam, will you water my tomato plants every day?" "I promise!" said Sam.', n: 'g2' },
        g2: { s: { bg: 'garden', c: [['sam', 'proud', 60]], p: [['can', 170, 140, 60], ['plant', 260, 130, 70]] }, t: 'On Day 1 and Day 2, Sam watered the plants. Easy!', n: 'g3' },
        g3: { s: { bg: 'park', c: [['sam', 'neutral', 60], ['jay', 'happy', 230]], p: [['ball', 170, 180, 40]] }, t: 'On Day 3, Jay knocked on the door. "Come play soccer! Everyone is at the park!"', q: 'What should Sam do?', ch: [['Go play, and water the plants later', 'b1', 0], ['Water the plants first, then play', 'k1', 1]] },
        b1: { s: { bg: 'park', c: [['sam', 'happy', 80], ['jay', 'happy', 220]], p: [['ball', 170, 180, 40]] }, t: 'Sam played until it was dark. He forgot all about the plants.', n: 'b2' },
        b2: { s: { bg: 'park', c: [['sam', 'neutral', 150]], p: [['ball', 260, 180, 40]] }, t: 'The next day was very hot. "I\'ll water them tomorrow, for sure," Sam said. Then he forgot again.', n: 'b3' },
        b3: { s: { bg: 'garden', c: [['sam', 'sad', 40], ['grandma', 'sad', 240]], p: [['wilted', 150, 130, 80]] }, t: 'When Grandma came home, her tomato plants were brown and droopy. "Oh no... you promised, Sam."', n: 'b4' },
        b4: { s: { bg: 'garden', c: [['sam', 'sad', 150]], p: [['wilted', 260, 140, 60]] }, t: 'Sam felt terrible. Grandma said gently, "Next time, I\'m not sure I can ask you to help."', end: 'oops', what: 'One "later" became two, then three. Breaking the promise hurt the plants AND Grandma\'s trust in Sam.' },
        k1: { s: { bg: 'garden', c: [['sam', 'happy', 60]], p: [['can', 170, 140, 60], ['plant', 260, 130, 70]] }, t: '"Give me 5 minutes!" Sam watered the plants quickly, then ran to the park.', n: 'k2' },
        k2: { s: { bg: 'park', c: [['sam', 'proud', 80], ['jay', 'happy', 220]], p: [['ball', 170, 180, 40]] }, t: 'He still had lots of time to play soccer. He even scored a goal!', n: 'k3' },
        k3: { s: { bg: 'garden', c: [['sam', 'proud', 40], ['grandma', 'happy', 240]], p: [['plant', 130, 120, 80]] }, t: 'When Grandma came home, the plants were full of red tomatoes! "You kept your promise every single day!"', end: 'good', what: 'Keeping the promise took just 5 minutes a day. Now Grandma knows Sam\'s "I promise" really means something. Next summer she wants him to help plant a whole garden!' },
      }
    },
    quiz: [
      { who: 'sam', q: 'You promised to feed the fish, but your friend calls you to play.', o: [
        ['Feed the fish first, then play', 2, 'Promise first, fun second, and you still get both!'],
        ['Play, and hope you remember', 0, 'Hoping isn\'t a plan. The fish might go hungry.'],
        ['Tell your sister to do it, without asking her', 1, 'Asking for help is okay if they really agree. Pushing it on them isn\'t keeping your promise.']] },
      { who: 'lily', q: 'You promised to sit with a friend at lunch. Then other kids invite you.', o: [
        ['Keep your promise to your friend', 2, 'Your friend can count on you. That\'s what makes a good friend.'],
        ['Go with the other kids', 0, 'Your friend waits alone and feels forgotten.'],
        ['Ask if your friend wants to join everyone together', 1, 'Nice idea! Just make sure your friend is happy with it.']] },
      { who: 'amir', q: 'You find out you can\'t keep a promise after all.', o: [
        ['Tell the person early and say sorry', 2, 'Telling them early gives them time to make a new plan.'],
        ['Say nothing', 0, 'They will keep waiting for you, and feel let down.'],
        ['Make up an excuse', 0, 'Now it\'s a broken promise AND a lie.']] },
      { who: 'zoe', q: 'What is the best way to make a promise?', o: [
        ['Only promise what you really can do', 2, 'Small promises you keep are worth more than big ones you break.'],
        ['Promise lots of things so everyone is happy', 0, 'Too many promises are hard to keep, and broken promises hurt.'],
        ['Never promise anything', 1, 'Promises can be wonderful! Just make ones you can keep.']] },
    ],
    talk: ['What is a promise you kept that you are proud of?', 'How do you feel when someone breaks a promise to you?', 'What can help you remember a promise?'],
    pledges: ['I will only make promises I can keep.', 'I will do my promise first, and play after.', 'If I can\'t keep a promise, I will say so early.'],
  },
  {
    id: 'piggy', title: 'The Trust Piggy Bank', place: 'Coin Cove', topic: 'Honesty and trust', color: '#E9A400', soft: '#FFF3C4',
    short: 'How honest choices earn more freedom.',
    hello: 'Trust works like a piggy bank. Every honest choice drops in a coin!',
    lesson: 'Trust grows slowly, one coin at a time. A dishonest choice can empty it fast.',
    badge: 'Trust Builder',
    story: {
      start: 'p1', nodes: {
        p1: { s: { bg: 'home', c: [['priya', 'happy', 60], ['momP', 'neutral', 230]] }, t: '"Mom, can I walk to Lily\'s house by myself? It\'s just around the corner!"', n: 'p2' },
        p2: { s: { bg: 'home', c: [['priya', 'neutral', 60], ['momP', 'happy', 230]], p: [['piggy', 150, 150, 70]] }, t: 'Mom smiled. "Trust is like a piggy bank. Every honest, responsible choice adds a coin. When there are enough coins, you get more freedom."', n: 'p3' },
        p3: { s: { bg: 'store', c: [['priya', 'surprised', 140], ['cashier', 'happy', 280]], p: [['coin', 90, 160, 40]] }, t: 'At the store, the cashier gave Priya too much change. Nobody noticed.', q: 'What should Priya do?', ch: [['Keep it and buy candy', 'x1', 0], ['Give the extra money back', 'h1', 1]] },
        x1: { s: { bg: 'store', c: [['priya', 'happy', 150]], p: [['candy', 260, 150, 60]] }, t: 'Priya bought candy with the extra money. Yum!', n: 'x2' },
        x2: { s: { bg: 'home', c: [['priya', 'worried', 60], ['momP', 'surprised', 230]], p: [['candy', 160, 160, 40]] }, t: 'But at home, Mom looked at the receipt. "Priya, where did the candy money come from?"', n: 'x3' },
        x3: { s: { bg: 'home', c: [['priya', 'sad', 60], ['momP', 'sad', 230]], p: [['piggy', 150, 160, 60]] }, t: 'Priya told the truth at last. Mom said, "Thank you for telling me now. Tomorrow we\'ll go back and return the money. But today, some coins came out of the trust bank."', end: 'oops', what: 'Priya had to wait longer before walking to Lily\'s house alone. Rebuilding trust takes time, one honest choice after another.' },
        h1: { s: { bg: 'store', c: [['priya', 'neutral', 140], ['cashier', 'surprised', 280]], p: [['coin', 90, 160, 40]] }, t: '"Excuse me, I think you gave me too much change," Priya said.', n: 'h2' },
        h2: { s: { bg: 'store', c: [['priya', 'happy', 140], ['cashier', 'happy', 280]] }, t: 'The cashier smiled. "Wow, thank you! Not everyone is that honest."', n: 'h3' },
        h3: { s: { bg: 'home', c: [['priya', 'proud', 60], ['momP', 'proud', 230]], p: [['piggy', 150, 150, 70], ['coin', 175, 110, 30]] }, t: 'When Mom heard, she dropped a big coin in the trust bank. "That is exactly the kind of choice that builds trust."', n: 'h4' },
        h4: { s: { bg: 'park', c: [['priya', 'proud', 60], ['lily', 'happy', 230]] }, t: 'Two weeks later, Priya walked to Lily\'s house all by herself!', end: 'good', what: 'Honest choices filled Priya\'s trust bank, and trust brings freedom.' },
      }
    },
    quiz: [
      { who: 'priya', q: 'You find a wallet on the playground.', o: [
        ['Give it to a teacher', 2, 'The owner gets it back, and everyone learns they can trust you.'],
        ['Keep the money', 0, 'That is taking something that isn\'t yours. Someone is missing their money.'],
        ['Leave it there', 1, 'Better than taking it, but the owner might never find it.']] },
      { who: 'jay', q: 'You broke a rule at a friend\'s house. Your mom asks how it went.', o: [
        ['Tell her what happened', 2, 'Honest about a mistake? That adds a big trust coin.'],
        ['Say it was perfect', 0, 'If she finds out later, a lot of coins come out.'],
        ['Quickly change the subject', 0, 'Avoiding the truth is a kind of hiding.']] },
      { who: 'ben', q: 'You are allowed 1 hour of games. Nobody is checking.', o: [
        ['Stop when the hour is up', 2, 'Doing the right thing when nobody is watching builds the most trust of all.'],
        ['Play for 2 hours', 0, 'When it\'s discovered, the rules will get stricter, not looser.'],
        ['Play until someone notices', 0, 'That shows you only follow rules when someone is watching.']] },
      { who: 'zoe', q: 'You lost some trust by lying. How do you build it back?', o: [
        ['Tell the truth every day, even about small things', 2, 'Yes! Trust comes back one honest coin at a time.'],
        ['Say "Trust me!" really loudly', 0, 'Words alone don\'t refill the bank. Actions do.'],
        ['Wait and do nothing', 0, 'The bank doesn\'t refill by itself. Honest choices fill it.']] },
    ],
    talk: ['What is something you would like more freedom to do?', 'What could you do this week to add coins to your trust bank?', 'Who do you trust the most? Why?'],
    pledges: ['I will be honest even when nobody is watching.', 'I will return things that aren\'t mine.', 'I will earn trust one coin at a time.'],
  },
  {
    id: 'ripple', title: 'The Ripple Pond', place: 'Ripple Pond', topic: 'How actions affect others', color: '#14A3A3', soft: '#D6F5F2',
    short: 'How one choice spreads to everyone around you.',
    hello: 'Drop a pebble in a pond and the ripples spread far. Our choices do the same!',
    lesson: 'Every choice you make spreads out to other people, like ripples in a pond. You choose which ripple to start.',
    badge: 'Kindness Ripple',
    story: {
      start: 'r1', nodes: {
        r1: { s: { bg: 'lunch', c: [['lily', 'surprised', 150]], p: [['tray', 250, 150, 90]] }, t: 'At lunch, Lily tripped. Her tray flew, and spaghetti went everywhere!', n: 'r2' },
        r2: { s: { bg: 'lunch', c: [['ben', 'neutral', 40], ['jay', 'happy', 150], ['lily', 'sad', 270]] }, t: 'Some kids started to laugh. Jay pointed. "Ha! Spaghetti head!"', q: 'What should Ben do?', ch: [['Laugh along with Jay', 'l1', 0], ['Help Lily pick up her lunch', 'k1', 1]] },
        l1: { s: { bg: 'lunch', c: [['ben', 'happy', 40], ['jay', 'happy', 150], ['lily', 'sad', 270]] }, t: 'Ben laughed too. Then more kids laughed. The laughing spread around the room like ripples in a pond.', n: 'l2' },
        l2: { s: { bg: 'library', c: [['lily', 'sad', 150]] }, t: 'Lily\'s face turned red. She didn\'t want to go to lunch the next day. Or the next. She ate alone in the library.', n: 'l3' },
        l3: { s: { bg: 'library', c: [['ben', 'worried', 60], ['lily', 'sad', 230]] }, t: 'Ben saw her there and felt a heavy feeling inside. One laugh had spread so far.', end: 'oops', what: 'Ben\'s laugh joined others and became a big wave. It made Lily feel small for many days. But Ben can still start a new ripple: he can say sorry and sit with her.' },
        k1: { s: { bg: 'lunch', c: [['ben', 'neutral', 100], ['lily', 'worried', 230]], p: [['tray', 30, 160, 70]] }, t: 'Ben grabbed some napkins. "Are you okay? I\'ll help you."', n: 'k2' },
        k2: { s: { bg: 'lunch', c: [['ben', 'happy', 20], ['jay', 'neutral', 140], ['lily', 'happy', 270]] }, t: 'Jay stopped laughing. Then he came over to help too! Another kid shared her cookies with Lily.', n: 'k3' },
        k3: { s: { bg: 'lunch', c: [['ben', 'proud', 20], ['lily', 'happy', 150], ['jay', 'happy', 270]] }, t: 'Lily smiled. "Thanks, Ben." Now they sit together at lunch every day.', end: 'good', what: 'One kind choice spread too! Kindness is a ripple, and so is unkindness. You choose which one you start.' },
      }
    },
    quiz: [
      { who: 'lily', q: 'A new kid at school is sitting alone.', o: [
        ['Say hi and invite them to play', 2, 'One small "hi" can change someone\'s whole day.'],
        ['Stare and whisper about them', 0, 'Whispering makes them feel even more alone, and others might copy you.'],
        ['Ignore them', 1, 'Not mean, but they stay lonely. A tiny "hi" would make a happy ripple.']] },
      { who: 'jay', q: 'Someone shares a mean joke about a classmate in a group chat.', o: [
        ['Don\'t laugh or share it, and tell a grown-up', 2, 'You stopped the ripple. That takes courage!'],
        ['Send a laughing face', 0, 'A laughing face tells everyone that the joke is okay, and the ripple grows.'],
        ['Share it with more friends', 0, 'Now it spreads even further, and your classmate is hurt even more.']] },
      { who: 'zoe', q: 'You are in a grumpy mood. Your sister asks you to play.', o: [
        ['"I\'m grumpy. Can we play a bit later?"', 2, 'Naming your mood stops it from spreading to her.'],
        ['Shout "Go away!"', 0, 'Now your grumpy ripple has made her sad too.'],
        ['Play, but be mean the whole time', 0, 'She will end up feeling grumpy too.']] },
      { who: 'sam', q: 'Your team loses because a teammate made a mistake.', o: [
        ['"Good try! We\'ll get it next time."', 2, 'Kind words help the whole team feel stronger.'],
        ['Blame them loudly', 0, 'They feel terrible, and the whole team feels worse.'],
        ['Stop passing the ball to them', 0, 'Leaving someone out spreads unkindness across the team.']] },
    ],
    talk: ['Can you remember a time when someone\'s kindness spread to you?', 'What could you do if you see someone being laughed at?', 'What is one kind ripple you could start tomorrow?'],
    pledges: ['I will start kind ripples.', 'I won\'t laugh when someone is hurt.', 'I will include kids who are alone.'],
  },
  {
    id: 'later', title: 'Now or Later?', place: 'Clock Tower', topic: 'Fun now vs. your future', color: '#7B4FD6', soft: '#EBE1FF',
    short: 'Why a little work first makes fun even better.',
    hello: 'Some fun can happen now, and some is worth waiting for. Can you plan for both?',
    lesson: 'Fun now feels great. But a little effort now makes tomorrow much easier, and the fun even better.',
    badge: 'Future Planner',
    story: {
      start: 'z1', nodes: {
        z1: { s: { bg: 'living', c: [['zoe', 'proud', 150]], p: [['gamepad', 260, 150, 60]] }, t: 'Zoe got a brand-new video game! It was SO much fun.', n: 'z2' },
        z2: { s: { bg: 'school', c: [['zoe', 'neutral', 60], ['teacher', 'happy', 230]], p: [['volcano', 150, 150, 60]] }, t: 'On Monday, the teacher said, "Your science project is due on Friday. Let\'s make volcanoes!"', n: 'z3' },
        z3: { s: { bg: 'living', c: [['zoe', 'worried', 150]], p: [['gamepad', 50, 160, 50], ['book', 270, 160, 50]] }, t: 'After school, Zoe had a choice to make.', q: 'What should Zoe do?', ch: [['Play now, project later', 'p1', 0], ['Do a little project first, then play', 'w1', 1]] },
        p1: { s: { bg: 'night', c: [['zoe', 'happy', 150]], p: [['gamepad', 260, 160, 50]] }, t: 'Monday: play. Tuesday: play. Wednesday: "Still lots of time!" Play.', n: 'p2' },
        p2: { s: { bg: 'night', c: [['zoe', 'sad', 60], ['mom', 'worried', 220]], p: [['alarm', 160, 150, 50]] }, t: 'Thursday night: "Oh no! It\'s due TOMORROW!" Zoe worked until very late. She cried. Mom had to stay up too.', n: 'p3' },
        p3: { s: { bg: 'school', c: [['zoe', 'sad', 150]], p: [['volcano', 260, 160, 50]] }, t: 'On Friday, Zoe was so tired. Her volcano was messy and only half finished.', end: 'oops', what: 'Fun now turned into stress later. Putting things off doesn\'t make them go away. It makes them bigger.' },
        w1: { s: { bg: 'living', c: [['zoe', 'neutral', 150]], p: [['book', 260, 160, 50]] }, t: 'Monday: 20 minutes of project, then play. Tuesday: 20 minutes, then play.', n: 'w2' },
        w2: { s: { bg: 'living', c: [['zoe', 'proud', 150]], p: [['gamepad', 260, 150, 60], ['volcano', 40, 150, 60]] }, t: 'Wednesday: done! And Zoe still played her game every single day.', n: 'w3' },
        w3: { s: { bg: 'school', c: [['zoe', 'proud', 60], ['teacher', 'happy', 230]], p: [['volcano', 150, 140, 70]] }, t: 'On Friday, Zoe was rested and proud. Her volcano even erupted! WHOOSH!', end: 'good', what: 'A little work first made the fun even better, with no worry hanging over it. "Work first, play after" is a superpower.' },
      }
    },
    quiz: [
      { who: 'amir', q: 'You get home from school. You have homework and a new game.', o: [
        ['Homework first, then the game', 2, 'Now you can play with no worries hanging over you!'],
        ['Game first, homework "later"', 0, '"Later" often turns into "too late" or "too tired".'],
        ['Do both at the same time', 0, 'Your brain can\'t focus on two things, so both get worse.']] },
      { who: 'mia', q: 'It\'s bedtime, but you want to watch one more video.', o: [
        ['Go to sleep', 2, 'Sleep gives your brain and body power for tomorrow.'],
        ['Watch under the blanket', 0, 'That\'s hiding, and tomorrow you\'ll be tired.'],
        ['Watch five more', 0, 'One more often becomes five more. Tomorrow-you will be grumpy!']] },
      { who: 'sam', q: 'You have some birthday money. Candy now, or save for a bike?', o: [
        ['Save most of it, maybe buy a little treat', 2, 'Great balance! Saving gets you the bigger dream.'],
        ['Spend it all on candy today', 0, 'The candy is gone in a day. The bike dream has to wait much longer.'],
        ['Spend it on something you don\'t really want', 0, 'Then neither now-you nor future-you is happy.']] },
      { who: 'priya', q: 'Your project is due in 2 weeks.', o: [
        ['Do a little bit every day', 2, 'Small steps make a big job easy. No panic!'],
        ['Wait until the night before', 0, 'That turns a fun project into a stressful night.'],
        ['Forget about it', 0, 'It doesn\'t disappear. It\'s still due!']] },
    ],
    talk: ['What is something you are looking forward to that is worth waiting for?', 'What makes it hard to do homework first?', 'What is a fun reward for after your work is done?'],
    pledges: ['I will do my work first, and play after.', 'I will go to bed on time.', 'I will break big jobs into small steps.'],
  },
  {
    id: 'glasses', title: 'The Fair Glasses', place: 'Lookout Point', topic: 'Comparing and fairness', color: '#E85D3A', soft: '#FFE4DA',
    short: 'Why "No fair!" sometimes misses the whole picture.',
    hello: 'Before you shout "No fair!", put on the Fair Glasses and see the whole picture.',
    lesson: 'Before you say "No fair!", look at the whole picture. Fair does not always mean the same.',
    badge: 'Fair Thinker',
    story: {
      start: 'f1', nodes: {
        f1: { s: { bg: 'living', c: [['mia', 'angry', 30], ['dadM', 'happy', 230]], p: [['couch', 190, 150, 120], ['tv', 120, 110, 60]] }, t: '"No fair!" said Mia. "Dad gets to watch TV, but I have to do homework!"', n: 'f2' },
        f2: { s: { bg: 'living', c: [['mia', 'surprised', 60]], p: [['owl', 220, 100, 110], ['glasses', 170, 60, 50]] }, t: 'Ollie the Owl flew in. "Try my Fair Glasses! They show the whole picture, not just one part."', n: 'f3' },
        f3: { s: { bg: 'kitchen', c: [['dadM', 'neutral', 150]], p: [['pan', 270, 130, 60], ['alarm', 40, 60, 50]] }, t: 'Mia put them on. WHOA! She could see Dad\'s whole day. He woke up at 6 o\'clock to make breakfast.', n: 'f4' },
        f4: { s: { bg: 'office', c: [['dadM', 'worried', 150]], p: [['briefcase', 40, 160, 50]] }, t: 'He worked hard all day long.', n: 'f5' },
        f5: { s: { bg: 'kitchen', c: [['dadM', 'neutral', 150]], p: [['groceries', 40, 140, 60], ['pan', 270, 130, 60]] }, t: 'Then he bought groceries, cooked dinner, and washed the dishes. NOW his jobs were done.', n: 'f6' },
        f6: { s: { bg: 'living', c: [['mia', 'worried', 150]], p: [['glasses', 260, 60, 50], ['book', 40, 160, 50]] }, t: 'Mia took off the glasses and looked at her homework.', q: 'What should Mia do?', ch: [['Keep saying "No fair!"', 'x1', 0], ['Finish her homework, then ask to watch together', 'y1', 1]] },
        x1: { s: { bg: 'living', c: [['mia', 'angry', 30], ['dadM', 'sad', 230]] }, t: 'Mia kept complaining. Dad sighed. "Mia, I\'ve done my work. Your homework still needs to be done." Everyone felt grumpy, and the homework took even longer.', end: 'oops', what: 'Mia only looked at one part of the picture. When we compare only the fun parts, things can seem unfair when they really aren\'t.' },
        y1: { s: { bg: 'living', c: [['mia', 'neutral', 150]], p: [['book', 260, 160, 50]] }, t: 'Mia finished her homework, and checked it too.', n: 'y2' },
        y2: { s: { bg: 'living', c: [['mia', 'proud', 80], ['dadM', 'happy', 210]], p: [['tv', 30, 110, 60]] }, t: '"Dad, can I watch with you now?" "Of course! You pick the show!"', end: 'good', what: 'Dad had already done his jobs. When Mia finished hers, she got her fun too. Fair doesn\'t always mean the same at the same time.' },
      }
    },
    quiz: [
      { who: 'max', q: 'Your older brother gets to stay up later than you.', o: [
        ['Ask calmly why the rule is different', 2, 'Asking helps you understand. Maybe it\'s because he is older and needs less sleep.'],
        ['Yell "No fair!"', 0, 'Yelling stops you from hearing the reason.'],
        ['Sneak and stay up anyway', 0, 'Tomorrow you\'ll be tired, and it shows you aren\'t ready for a later bedtime yet.']] },
      { who: 'lily', q: 'A classmate gets extra time on tests because reading is hard for her.', o: [
        ['Understand that she needs it to learn', 2, 'Yes! Fair means everyone gets what THEY need.'],
        ['Say it isn\'t fair', 0, 'Giving everyone the same help wouldn\'t be fair to someone who needs more.'],
        ['Tease her about it', 0, 'Teasing makes people afraid to ask for help they need.']] },
      { who: 'jay', q: 'Your friend has a newer phone than you.', o: [
        ['Remember that every family is different', 2, 'Families have different money, rules and reasons. That\'s okay.'],
        ['Tell your parents they don\'t love you', 0, 'A phone isn\'t a measure of love. Many parents say "not yet" because they care.'],
        ['Stop being friends', 0, 'Your friend didn\'t do anything wrong.']] },
      { who: 'ava', q: 'Your little sister gets help putting her shoes on, and you don\'t.', o: [
        ['That\'s fair, she\'s little and needs help', 2, 'Exactly! Fair means everyone gets what they need.'],
        ['Demand help too', 0, 'You can already do it yourself. That\'s something to be proud of!'],
        ['Hide her shoes', 0, 'That just makes everyone late and upset.']] },
    ],
    talk: ['When did something feel unfair to you? Was there a part you couldn\'t see?', 'What jobs do grown-ups in your home do that kids might not notice?', 'Can you think of a time when "fair" and "the same" are different?'],
    pledges: ['Before I say "No fair!", I will ask why.', 'I will notice what other people do for me.', 'I will remember that fair means everyone gets what they need.'],
  },
];
