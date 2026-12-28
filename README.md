# 보안 로그 — 강한의 보안·정책 노트

정보보안을 전공하는 학생기자 **강한**이 보안·IT·정책 이야기를 풀어 쓰는 개인 블로그입니다.
화담일보 학생기자단 2기(경제부)로 쓴 기사에서 확인한 사실을 바탕으로, 기사 뒤에 남은 질문과 맥락을 자기 언어로 정리합니다.

- 블로그: https://iveqw1.github.io/
- 소스: https://github.com/Iveqw1/Iveqw1.github.io
- 화담일보 기자 페이지: https://www.hwadamilbo.com/?r=s143924&m=news&mod=rid&id=kanghan1725
- GitHub: [@Iveqw1](https://github.com/Iveqw1)

## 구조

```
.
├── index.html                       # 홈 — 소개 + 글 목록 + 태그 필터
├── about.html                       # 소개 페이지
├── posts/
│   ├── 2026-12-28-everyone-ai-permissions.html # 글 5 (화담일보 636969 기반)
│   ├── 2026-12-28-privacy-fine-standards.html # 글 4 (화담일보 636962 기반)
│   ├── 2026-12-27-ahnlab-security-investment.html # 글 3 (화담일보 636965 기반)
│   ├── 2026-12-07-coupang-fine.html # 글 1 (화담일보 613068 기반)
│   └── 2026-11-30-zero-trust.html   # 글 2 (화담일보 604040 기반)
├── assets/
│   ├── style.css                    # 전체 스타일 (라이트/다크, 반응형)
│   ├── main.js                      # 테마 토글 + 태그 필터 (최소 JS)
│   ├── images/                      # 글 썸네일·차트 이미지 (02~06)
│   └── favicon.svg
├── data/
│   ├── posts.json                   # 게시글 메타데이터 목록
│   └── seen_articles.json           # 이미 다룬 화담일보 기사 ID 목록
├── .nojekyll                        # GitHub Pages에서 Jekyll 처리 생략
└── README.md
```

- 순수 정적 HTML/CSS + 최소 JS. Jekyll이나 빌드 도구 없이 `main` 브랜치 루트가 그대로 배포됩니다.
- 글 하나 = `posts/<날짜>-<슬러그>.html` 파일 하나. 메인 목록(`index.html`)과 `data/posts.json`에 항목을 추가합니다.

## 새 글 추가 방법

1. `posts/YYYY-MM-DD-slug.html` 파일을 기존 글 중 하나를 복사해 만든다.
   - `<title>`, `meta description`, `og:*`, `canonical`을 새 글에 맞게 고친다.
   - 목차(`nav.toc`)의 링크(`#id`)와 본문 `<h2 id="...">`를 일치시킨다.
   - 읽기 시간은 본문 글자 수 ÷ 약 500자/분으로 계산해 적는다.
   - 하단 `source-card`에 원문 기사 제목·게재 시각·URL을 넣는다.
2. `index.html`의 `#post-list` 맨 위에 새 `article.post-card`를 추가한다(최신 글이 위).
   - `data-tags`에 공백으로 구분한 태그를 넣고, 필터 버튼(`data-filter`)도 필요하면 추가한다.
   - 상단 개수 표시(`span.count`)를 갱신한다.
3. `data/posts.json`의 `posts` 배열 맨 앞에 항목을 추가한다.
4. `data/seen_articles.json`에 화담일보 기사 ID를 추가한다.
5. 이전/다음 글 링크(`nav.post-nav`)를 맞춘다.
6. 커밋 후 `main`에 푸시하면 Pages가 자동으로 다시 배포한다.

## 자동화 메모

- `data/seen_articles.json`은 이미 다룬 화담일보 기사 ID(URL의 `/news/<id>`) 목록이다.
  현재 값: `["636969", "636962", "636965", "613068", "604040"]`
- 주기적으로 화담일보 기자 페이지에서 새 기사 ID를 확인해, `seen_articles.json`에 없는 ID만 새 글로 작성·게시하면 중복을 피할 수 있다.

## 저작권·사실 원칙

- 화담일보 기사는 `무단 전재 및 재배포금지` 고지가 있다. **원문 전문을 복사하지 않는다.**
- 기사에서 확인한 사실·수치·법령·발언만 사용하고, 해석과 의견은 "내가 보는 쟁점" 같은 개인 코멘트로 분리한다.
- 각 글 하단에 화담일보 원문 링크 카드(`원문 전체 읽기`)를 둔다.
- 확인되지 않은 사실이나 지어낸 경험담은 쓰지 않는다.

## 개인정보 원칙

이 저장소에는 전화번호, 집 주소, 학번, 생년월일, 개인 이메일을 넣지 않는다.
필요한 작성자 표기는 `강한 · 정보보안 전공 · 화담일보 학생기자단 2기(경제부)`와 GitHub `@Iveqw1`, 화담일보 기자 페이지 링크뿐이다.
