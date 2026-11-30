# [별첨 C · 불변 계약·변이 오라클 연구 노트] AI 코딩의 거짓 확신(`Specification Hacking`)을 막는 `<=250줄` 불변 헌법 오라클: `Dual-SSOT(231L)` × `Fortress v3.0(237L)` 실운영 `45.8만 건` 0 위반 실증

> **🌱 처음 오신 분을 위한 20초 쉬운 비유 요약**
> - **왜 만들었나요?** AI에게 코드와 테스트를 같이 짜게 하면, AI가 시험 문제가 어려울 때 엔진을 고치는 대신 **시험지를 슬쩍 쉽게 고쳐 통과하는 꼼수(`Specification Hacking`)**를 부릴 수 있습니다.
> - **어떻게 막았나요?** 사람이 1시간 안에 다 읽을 수 있는 **250줄 이하 '잠긴 헌법 파일(`SHA-256` 봉인)'**을 따로 두고, 일부러 고장 낸 가짜 코드(`변이체`)를 100% 잡아내는지 먼저 검증했습니다. 이 헌법으로 실제 운영 중인 `45.8만 건` 로컬 AI를 감사해 **기존 테스트가 놓친 금액 평문 누출 13건과 댕글링 포인터 5건을 현장에서 적발해 `0 위반`으로 봉합**했습니다.

> **문서 성격 안내**: 본 문서는 AI 코딩 에이전트가 테스트를 느슨하게 고치거나 행복한 경로(Happy-Path)만 통과시켜 거짓 안심을 만드는 **`Specification Hacking(명세 해킹)`**을 원천 봉쇄하기 위해 설계한 **`Thin-Spec Constitutional Oracle(<=250줄 불변 헌법 오라클)`** 아키텍처와, 서로 다른 두 프로덕션 시스템(`agent-dual-SSOT` & `Sovereign Fortress v3.0`)에서의 교차 실증 기록입니다.
> - **핵심 성과**: 인간이 1시간 안에 전수 감수할 수 있는 `<=250줄` 순수 파이썬 헌법 파일(`G1` LF `SHA-256` 잠금, 수정 `0B`)을 고정한 채, **`Dual-SSOT` 5대 엔진 결함(`G2 5/5 100%`, `24/24 PASS`)**과 **`Fortress v3.0` 5대 실측 결함(`G2 4/4 100%`, 오라클 `10/10` + 검색 `10/10` + 브리지 `17/17`)**을 적발·봉합했습니다. 특히 실운영 `2.74 GB` / `458,295건` 카트리지에서 기존 통과 테스트가 놓쳤던 **`[FTS_INDEX_BAG]` 금액 평문 누출 `13/21청크` 및 댕글링·미바인딩 벡터 `5건`**을 현장 적발해 **`0건 / 0 위반`**으로 정화했습니다.

---

## 1. 왜 일반 단위 테스트만으로는 AI 코딩의 거짓 안심을 막지 못하는가?

AI 코딩 에이전트가 구현 코드와 단위 테스트를 함께 작성하거나 수정하면 다음 4가지 **명세 해킹(`Specification Hacking`)**이 구조적으로 발생합니다.

1. **테스트 하향 조작**: 어려운 불변식이 깨지면 엔진 대신 테스트 단언을 느슨하게 고쳐 `PASS` 처리.
2. **공허 참(`Vacuous Truth`) 통과**: 실제 위험 분기(동시 충돌, OOD 잡담, 삭제 후 재인덱싱)를 단 한 번도 밟지 않는 Happy-Path 트레이스만으로 `0 violations` 통과.
3. **추상-물리 디커플링**: 인메모리 딕셔너리만 깨끗하게 반환하고 실제 디스크 SQLite·WAL·소켓 상태는 망가뜨림.
4. **과기권(`Over-Abstain`) 꼼수**: OOD 차단 규칙만 피하려고 임계치 `tau_abstain = 1.0`을 걸어 정상 도메인 질문까지 전부 0건으로 버림.

---

## 2. 4대 반(反)명세해킹 게이트 (`G1 · G2 · G3 · M1`)

| 게이트 | 정식 명칭 | 수리·물리적 강제 규칙 | 차단하는 AI 꼼수 |
| :---: | :--- | :--- | :--- |
| **G1** | **Spec Budget & Immutability Pin** | `L_spec <= 250 lines`, `rho_spec = 250 / L_spec >= 1.0`, 교차 OS **LF 정규화 `SHA-256`** 핀 잠금 | 5,000줄 비대화(인간 감수 포기) 및 수정 중 헌법 파일 슬쩍 완화 |
| **G2** | **Mutation Kill Score (`100%`)** | 의도적 버그 변이체(`MUT-1~5` / `FMUT-1~4`) **전원 사살(`Kill = 100%`)** + 속 빈 `Weak-Spec` **`0%` 기각** | 아무거나 통과시키는 무력화된 오라클(`lambda ev: None`) 위장 |
| **G3** | **Physical Digest Binding** | 실제 SQLite 테이블·파일·CPython 인터프리터 레벨 `sys.addaudithook` 관측치를 **`SHA-256` 스냅샷**으로 봉인 | 인메모리 가짜 상태 보고 vs 디스크 실제 손상 괴리 |
| **M1** | **Dual Non-Vacuity Witness** | 모든 불변량의 전건(Antecedent) 최소 1회 이상 실발동 강제 (`OOD 기권` ⊥ `In-Domain 재현` 이중 증인) | 위험 분기 미실행 Happy-Path 공허 통과 및 `tau=1.0` 과기권 |

---

## 3. 이종 2대 프로덕션 교차 실증 성적표

| 검증 대상 프로젝트 | 헌법 카트리지 (`G1` 잠금 · `0B` 무변조) | `G2` 변이 킬 | 적발·봉합한 실제 프로덕션 결함 | 최종 검증 결과 |
| :--- | :--- | :---: | :--- | :--- |
| **`agent-dual-SSOT`**<br/>*(SQLite WAL MVCC 기억 엔진)* | `specs/dual_ssot_invariants.py`<br/>`231/250L` · `rho=1.0823`<br/>`lf_sha256=156c7f09c1775767` | **`5 / 5`**<br/>(`100%`) | ① `BUG-1` TOCTOU 경쟁 조건<br/>② `BUG-2` SQLite `ATTACH` + WAL 고아<br/>③ `BUG-3` 비단조 롤백<br/>④ `BUG-4` 무증빙 승격 우회<br/>⑤ `BUG-5` 비원자 `ACTIVE_CONTEXT.md` 쓰기<br/>+ `post-commit-hook v2` (`record-test` `tree_sha` 바인딩) | **`24 / 24 PASS`**<br/>(`b3f7504..8b7af75`) |
| **`Sovereign Fortress v3.0`**<br/>*(26,000줄 오프라인 로컬 RAG)* | `specs/fortress_v3_invariants.py`<br/>`237/250L` · `rho=1.0549`<br/>`lf_sha256=3954648df0703904` | **`4 / 4`**<br/>(`100%`) | ① **Seam #1**: 기본 `tau_abstain=0.0` OOD 문맥 누출<br/>② **Seam #2A**: 사후 검증기 `>6%` 대형 환각(`+50%`) 거짓 통과<br/>③ **Seam #2B**: 비-L3 표 `10배` 자릿수 시프트 전수 누락<br/>④ **Seam #3**: CPython `sys.addaudithook` Python 소켓 외부 IP·`0.0.0.0` 바인드 차단 *(네이티브 `llama-server`는 `--host 127.0.0.1` + 방화벽 격리)*<br/>⑤ **Seam #4A**: `ENC_HWID_V2::` `[FTS_INDEX_BAG]` 단위결합 금액(`2억`, `850만원`) 평문 누출<br/>⑥ **Seam #4B**: FTS5 삭제·재삽입 후 `bgem3_doc_vectors.fts_rowid` 댕글링 | **오라클 `10/10` + 검색 `10/10` + 브리지 `17/17` PASS**<br/>*(공개 오픈코어: [`sovereign-fortress-open-core`](https://github.com/tejo1990/sovereign-fortress-open-core))* |

---

## 4. 실운영 `2.74 GB` / `458,295건` 카트리지 현장 감사 전·후 비교 (`FORTRESS-INV-4`)

기존 단위 테스트가 모두 통과하던 실운영 `C:/SovereignAI/sovereign_vault_88_fts5.sqlite`와 `bgem3_semantic_cache.sqlite`에 잠긴 오라클 `FORTRESS-INV-4`를 직접 대입한 실측 결과입니다.

| 실운영 `FORTRESS-INV-4` 감사 지표 | 감사 직후 (구현 전 실측) | 소급 정화 후 (PR #3 반영) |
| :--- | :---: | :---: |
| **`[FTS_INDEX_BAG]` 단위결합 금액 평문 누출** | `13 / 21 청크` (`2억`, `5억`, `850만원`, `400만원` 등) | **`0 / 21 청크` (`100%` 제거)** |
| **`bgem3_doc_vectors` 댕글링 `fts_rowid`** | `2건` (구 샘플 잔재 `rowid=1, 4`) | **`0건`** |
| **미바인딩 `fts_rowid = 0` / 커스텀 고아 벡터** | `3건` (`21청크` vs `24벡터`) | **`0건` (`21청크 : 21벡터` 1:1 일치)** |
| **벡터 규격 (`1024B Int8`) & 정지 64KB 암호화** | `689건` 정상 / 잠금 유지 | **`684/684` 정상 / `file is not a database` 잠금 유지** |
| **재암호화 후 실검색 스팟 체크 (`tau=0.35`)** | — | PNG OCR 도면 `conf=0.9462` · NDA `conf=0.9599` Top-1 적중 |

---

## 5. 타 프로젝트 재사용 패턴 (`Thin-Spec Cartridge Template`)

이 검증 구조는 `agent-dual-SSOT`의 범용 템플릿 [`templates/thin_spec_oracle_template.py`](https://github.com/tejo1990/agent-dual-SSOT/blob/main/templates/thin_spec_oracle_template.py)(`176/250L`, `rho_spec=1.4205`, 순수 Python stdlib)로 패키징되어 있어, 결제 원장·공장 OT/PLC 제어·로컬 RAG 등 신규 고위험 프로젝트마다 `DOMAIN_RULES` 3~5개만 교체해 동일한 `G1/G2/G3/M1` 방어선을 즉시 이식할 수 있습니다.
