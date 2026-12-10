export const chapters = [
  { label: 'PROLOGUE', title: 'Silver\nSrivani.', line: 'A mind full of dreams.\nA world waiting to be lived.', note: 'Every extraordinary life begins with a little wonder.', kind: 'intro' },
  { label: '01 · THE BEGINNING', title: 'Born ready.\nQuite literally.', line: "She wasn’t born crying.\nShe was born preparing for exams.", note: 'The doctor is still recovering.', kind: 'birth' },
  { label: '02 · LITTLE DREAMER', title: 'Playtime?\nPage time.', line: 'While everyone else chased butterflies,\nshe chased the next chapter.', note: 'One little girl. A very big imagination.', kind: 'childhood' },
  { label: '03 · THE GOLDEN GIRL', title: 'Top of\nthe class.', line: 'Exams, medals, and a crown\nthat fit a little too perfectly.', note: 'Another day. Another distinction.', kind: 'school' },
  { label: '04 · COLLEGE DAYS', title: 'B.Tech.\nB.Busy.', line: 'Friends: festival plans.\nSilver: assignment plans.', note: 'Four years. Approximately a million tabs open.', kind: 'college' },
  { label: '05 · THE PLOT TWIST', title: 'And then…\nmore studying.', line: 'Graduation was not the ending.\nIt was the entrance exam.', note: 'Plot twist: More studying.', kind: 'coaching' },
  { label: '06 · THE WORKING GIRL', title: 'New desk.\nSame Silver.', line: 'A job, a laptop, a new beginning.\nAnd yes. Another textbook.', note: 'Season 6 confirmed.', kind: 'job' },
  { label: '07 · REPEAT, REPEAT', title: 'The syllabus\nof life.', line: 'Eat. Study. Sleep. Study again.', note: 'Free time not found · Study mode permanently enabled', kind: 'loop' },
  { label: '08 · A QUIET QUESTION', title: 'But where\nare we going?', line: 'Everyone is running.\nNot everyone knows why.', note: 'Achievements. Expectations. Responsibilities. Repeat.', kind: 'race' },
  { label: '09 · OUTSIDE THE LINES', title: 'There is\nanother way.', line: 'One small step off the track.\nA whole world opens up.', note: 'Some pages were always meant to become wings.', kind: 'freedom' },
  { label: '10 · JUST FOR YOU', title: 'You are more\nthan your résumé.', line: 'Ambition is beautiful.\nBut so is a life that feels like yours.', note: 'Choose yourself, too.', kind: 'message' },
  { label: '11 · THE BEAUTIFUL NOW', title: 'Go. Laugh.\nGet a little lost.', line: 'Travel somewhere new. Laugh until it hurts.\nMake memories without a deadline.', note: 'The present is not a waiting room.', kind: 'travel' },
  { label: '12 · ONE MORE THING', title: 'Ohhh…\nWait.', line: 'Today isn’t another ordinary day.', note: 'Something wonderful is about to happen.', kind: 'countdown' },
  { label: '13 · YOUR MOMENT', title: 'Happy birthday,\nSilver!', line: 'S R I I I I V A N I I I I I I !', note: 'Here’s to your brightest, wildest, most beautiful year yet.', kind: 'birthday' },
  { label: '14 · LITTLE FOREVERS', title: 'The things\nworth keeping.', line: 'The people. The places. The ridiculously good days.', note: 'A lifetime is made of moments like these.', kind: 'gallery' },
  { label: '15 · A NEW CHAPTER', title: 'Make room\nfor magic.', line: 'This year, collect more memories\nthan certificates.', note: 'With love, for every version of you. ♡', kind: 'wish' },
] as const;
export const LAST_CHAPTER = chapters.length - 1;
export function chapterAt(progress: number) {
  return Math.min(LAST_CHAPTER, Math.max(0, Math.floor(progress * chapters.length)));
}
export function countdownAt(localProgress: number) {
  return Math.max(1, 3 - Math.floor(Math.min(0.999, Math.max(0, localProgress)) * 3));
}
export const MAX_VOLUME = 0.45;
export function safeVolume(volume: number) { return Math.max(0, Math.min(MAX_VOLUME, volume)); }
