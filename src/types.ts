export type Category =
  | '태양계와 천체'
  | '별과 항성진화'
  | '은하와 성간물질'
  | '우주론'
  | '관측천문학'
  | '천체물리 기본 개념';

export type Difficulty = '중급' | '고급' | '심화';

export type AstronomyTerm = {
  id: string;
  koName: string;
  enName: string;
  aliases: string[];
  category: Category;
  shortDefinition: string;
  deepExplanation: string;
  relatedTermIds: string[];
  tags: string[];
  difficulty: Difficulty;
};
