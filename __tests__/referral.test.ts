import { decodeReferral, encodeReferral } from '../src/utils/referral';

describe('referral encoding', () => {
  test('round-trips URL-safe referral values', () => {
    const value = 'GANTABYAA-2026';
    expect(decodeReferral(encodeReferral(value))).toBe(value);
  });

  test('rejects malformed referral values', () => {
    expect(() => decodeReferral('!invalid')).toThrow('Invalid invite link');
  });
});
