---
name: toss-portfolio-analyzer
description: "토스증권 포트폴리오 자동 분석 스킬. Playwright로 보유 종목 수집 → 실시간 시장 분석 → 손익분기 기간 계산 → HTML 리포트 생성. 주식/포트폴리오/토스증권/내 계좌 관련 질문 시 자동 활성화."
tags:
  - stock
  - portfolio
  - toss
  - investment
  - report
  - playwright
---

# Toss Portfolio Analyzer

토스증권 보유 종목을 수집하고 종합 투자 분석 리포트를 생성하는 통합 스킬.
`claude-trading-skills`(기술분석·매매전략)와 `invest-skill`(기본분석·밸류에이션)을 통합 활용.

## 워크플로우

### 1단계: 데이터 수집 (Playwright)
```bash
cd /tmp && node toss_collect.js
# 브라우저 열림 → 사용자 직접 로그인 → 보유 종목 화면 이동
# touch /tmp/toss_ready → 자동 수집
```

### 2단계: 시장 데이터 수집
- 보유 종목 현재가 WebSearch
- 애널리스트 목표가, 컨센서스
- 섹터 동향, 거시경제 지표

### 3단계: 손익분기 계산
```
평균매입가 = (현재평가금 + 평가손실) / 보유수량
손익분기가 = 평균매입가
필요상승률 = (손익분기가 - 현재가) / 현재가 × 100
예상기간 = log(손익분기가/현재가) / log(1 + 연간성장률예상)
```

### 4단계: 리포트 생성
```bash
node ~/.claude/skills/toss-portfolio-analyzer/scripts/generate_report.js
# → project/report_YYYY-MM-DD.html 생성
```

## 서브스킬 참조

| 분석 유형 | 참조 스킬 |
|-----------|-----------|
| 기술적 분석 | `claude-trading-skills/technical-analyst` |
| 기본적 분석 | `invest-skill/fundamental-analysis` |
| DCF 밸류에이션 | `invest-skill/dcf-valuation` |
| 종합 리포트 | `invest-skill/full-report` |
| 섹터 분석 | `claude-trading-skills/sector-analyst` |
| 매도 전략 | `claude-trading-skills/options-strategy-advisor` |
| 리스크 평가 | `claude-trading-skills/market-environment-analysis` |

## 트리거 조건
- "포트폴리오 분석해줘"
- "토스증권 내 주식 보여줘"
- "손익분기점 언제야"
- "지금 팔아야 해?"
- "내 계좌 리포트"
