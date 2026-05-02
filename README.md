# 천문학 심화 사전

심화 독자를 위한 한국어 천문학 웹 사전입니다. 천문학 용어 500개를 한영 병기로 수록하고, 검색, 분야 필터, 상세 설명, 관련 용어 탐색을 제공합니다.

## 실행

```bash
npm install
npm run dev
```

## 검사

```bash
npm run validate:data
npm run build
```

`validate:data`는 용어 수, 필수 필드, 분야 값, 난이도 값, 관련 용어 링크를 확인합니다.

## Vercel 게시

이 프로젝트는 Vite 정적 사이트로 설정되어 있어 Vercel에 바로 배포할 수 있습니다.

Vercel 프로젝트 설정값:

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

가장 쉬운 방법:

1. 이 폴더를 GitHub 저장소로 올립니다.
2. Vercel에서 `Add New Project`를 누릅니다.
3. GitHub 저장소를 선택합니다.
4. 위 설정값이 자동으로 잡히는지 확인합니다.
5. `Deploy`를 누릅니다.

CLI로 배포할 때:

```bash
npx vercel
npx vercel --prod
```
