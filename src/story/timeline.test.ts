import { describe, expect, it } from 'vitest';
import { chapters, chapterAt, countdownAt, safeVolume } from './timeline';
describe('Silver story rules', () => {
  it('contains the 15 requested story chapters after the opening', () => expect(chapters).toHaveLength(16));
  it('counts down 3, 2, then 1', () => expect([countdownAt(0), countdownAt(.4), countdownAt(.8)]).toEqual([3, 2, 1]));
  it('reaches the final wish chapter at the end of scroll', () => expect(chapters[chapterAt(1)]?.kind).toBe('wish'));
  it('limits the reveal volume to 45 percent', () => expect(safeVolume(1)).toBe(.45));
});
