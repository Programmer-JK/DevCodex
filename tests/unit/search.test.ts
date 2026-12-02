import { describe, expect, it } from 'vitest';
import { search } from '../../src/services/search';
import type { Book, SearchEntry } from '../../src/services/types';

// Fixture data: independent of whichever books are currently imported.
const book = (id: string, title: string) => ({ id, title }) as Book;
const books = [book('spring', 'Java & Spring 요약'), book('sql', 'Oracle SQL 노트')];
const entry = (bookId: string, sectionId: string, heading: string, textSnippet: string, rankHint = 2): SearchEntry =>
  ({ bookId, sectionId, heading, textSnippet, rankHint, sourceUrl: '' });
const idx = [
  entry('spring', 's1', '트랜잭션 전파', 'REQUIRED는 기존 트랜잭션에 참여합니다.'),
  entry('spring', 's2', 'JWT 인증 흐름', 'JWT는 서명을 검증해 무상태 인증을 수행합니다.'),
  entry('sql', 's3', '격리수준', 'Oracle 기본 트랜잭션 격리수준은 READ COMMITTED입니다.'),
  entry('ghost', 's4', 'JWT', 'catalog에 없는 책'),
];

describe('search', () => {
  it('finds headings and skips books missing from the catalog', () => {
    const r = search('JWT', books, idx);
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ bookId: 'spring', sectionId: 's2', bookTitle: 'Java & Spring 요약' });
  });
  it('matches body text and ranks heading hits first', () => {
    const r = search('트랜잭션', books, idx);
    expect(r.map((x) => x.sectionId)).toEqual(['s1', 's3']);
  });
  it('requires all tokens and ignores case', () => {
    expect(search('jwt 서명', books, idx)).toHaveLength(1);
    expect(search('jwt 존재하지않는단어', books, idx)).toEqual([]);
  });
  it('returns nothing for empty queries', () => {
    expect(search('   ', books, idx)).toEqual([]);
  });
});
