// The Pix code takes people's money: a typo in it must not reach the page.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PIX_CODE, SPONSORS_URL } from '../src/lib/support.ts';

/** The checksum that ends a Pix code: CRC-16/CCITT-FALSE of everything before its last four characters. */
function checksum(code: string): string {
  let crc = 0xffff;
  for (const byte of Buffer.from(code.slice(0, -4), 'utf8')) {
    crc ^= byte << 8;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

const isPix = (code: string) => /^000201.*br\.gov\.bcb\.pix.*6304[0-9A-F]{4}$/i.test(code) && code.slice(-4).toUpperCase() === checksum(code);

// the example in the Central Bank's BR Code manual
const EXAMPLE = '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-4266554400005204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***63041D3D';

test('the check accepts a real Pix code and refuses one with a changed character', () => {
  assert.equal(isPix(EXAMPLE), true);
  assert.equal(isPix(EXAMPLE.replace('123e4567', '123e4568')), false);
});

test('the support addresses are empty or valid', () => {
  assert.ok(PIX_CODE === '' || isPix(PIX_CODE), 'PIX_CODE is not a valid Pix code');
  assert.match(SPONSORS_URL, /^(https:\/\/github\.com\/sponsors\/[\w-]+)?$/);
});
