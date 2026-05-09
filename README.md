# Claude Invest Skills

Claude Code용 투자/주식 분석 스킬 모음

## 스킬 목록

| 스킬 | 설명 |
|------|------|
| [claude-trading-skills](./claude-trading-skills) | 기술분석, 차트, CANSLIM/VCP 스크리너, 매매전략, 백테스팅, 옵션 |
| [invest-skill](./invest-skill) | 기본분석, DCF 밸류에이션, 재무제표, 기업리포트 |
| [toss-portfolio-analyzer](./toss-portfolio-analyzer) | 토스증권 포트폴리오 수집→분석→HTML 리포트 자동화 |

## 설치 방법

```bash
# 1. 클론
git clone https://github.com/Song1-ops/claude-invest-skills ~/Desktop/Workspace/skills/invest

# 2. Claude Code 심볼릭 링크 생성
ln -sf ~/Desktop/Workspace/skills/invest/claude-trading-skills ~/.claude/skills/claude-trading-skills
ln -sf ~/Desktop/Workspace/skills/invest/invest-skill ~/.claude/skills/invest-skill
ln -sf ~/Desktop/Workspace/skills/invest/toss-portfolio-analyzer ~/.claude/skills/toss-portfolio-analyzer
```

## 사용법

Claude Code에서 투자/주식 관련 질문 시 자동으로 스킬이 활성화됩니다.

- 기술적 분석, 차트 → `claude-trading-skills`
- 기업 기본분석, DCF → `invest-skill`
- 토스증권 포트폴리오 리포트 → `toss-portfolio-analyzer`
