# [실전 업종 Case 2] 방산·2/3차 제조 NDA 기술규격서(`.pptx`) vs 설계변경통보서(`ECO .xlsx`) 비행기 모드 오프라인 감사 & 0B 포렌식 실증

> **🌱 처음 오신 분을 위한 20초 쉬운 비유 요약 (Case 2 — 방산·2/3차 제조 NDA 규격서 vs ECO 통보서 오프라인 감사)**
> - **왜 이 업종인가요?** 방위사업청 보안수칙상 방산 도면·규격서·BOM은 상용 클라우드 AI 업로드 자체가 금지되며, ECO 설계변경 시 사양(<code>kW</code>·<code>℃</code>)·금형비·위약벌 30%·IP 귀속 조항이 슬라이드 발표자 노트와 엑셀 시트에 흩어져 일반 추출기에서 누락됩니다.
> - **무엇을 실증했나요?** 비행기 모드 로컬 PC에서 `.pptx` 규격서와 `.xlsx` ECO 통보서를 대조해 **공학규격(`5kW→7.5kW`·`125℃→155℃`)·단가(`+1,350만원`) 1:1 비교 → 방산 5대 독소조항(`CRITICAL 100점`) 적발 → `64KB` 헤더 잠금·슬랙 제로필 소거 후 원시 DB 평문 `0 B` 잔류**까지 5개 다운로드 파일로 검증했습니다.

> **핵심 요약 (Case 2 — 방위사업청 클라우드 AI 금지 × `0 pip deps` PPTX/XLSX 공학 Delta × `64KB HWID` · `0 B` 포렌식 소거)**
> - **왜 방산·2/3차 제조 협력사인가?**: 방위사업청 「AI 기반 사이버 공격 관련 방산업체 핵심 보안수칙」 및 주요 방산 체계기업 지침은 도면·기술규격서·BOM 원가의 상용 클라우드 AI(ChatGPT 등) 입력을 전면 금지합니다.
> - **실측 아키텍처**: 외부 서드파티 패키지 `0개` 순수 파이썬으로 [scripts/generate_demo_samples.py](../../scripts/generate_demo_samples.py)의 공개 모의 문서 2종(`01_방산전원모듈_기술규격서_Rev1.pptx`, `02_ECO_설계변경_원가통보서_Rev2.xlsx`)을 비행기 모드 로컬 환경에 투입해 **`Stage 13·14·17~22` 결정론 감사 + `Stage 3·17·20` `0 B` 포렌식 소거 + `L3` 제조 납품대금 연동제·금형 유치권·MOQ 계산**을 100% 재현했습니다.
> - **핵심 검증 결과**: 일반 슬라이드 본문 XML 파서(`slide1.xml itertext()`)는 2행 세로 병합(`vMerge`) 구분을 소실하고 `notesSlide1.xml`의 금형비(`4,200만원`)·방열판 원가(`1,350만원`) 합의를 100% 누락한 반면, `Fortress v3.0`은 **1:1 공학규격(`5kW→7.5kW`, `125℃→155℃`)·단가(`+1,350만원 / +20.77%`)·납기(`+18일`) `1.01 ms` · 방산 5대 독소조항 `1.61 ms` (`CRITICAL 100점`) · 법정 D-Day `0.62 ms` · `ENC_HWID_V2`·`64KB` 잠금·슬랙 소거 후 기밀 5대 토큰 평문 잔류 `0 / 5 (0 B)`**를 완결했습니다.

---

## 1. 실제 입력 샘플 & 오프라인 생성 결재 산출물 다운로드 (`assets/case2/`)

| 구분 | 파일명 (클릭 다운로드) | 역할 및 검증 포인트 | 파일 크기 · SHA-256 (앞 12자) |
| :---: | :--- | :--- | :---: |
| **입력 A** | [`01_방산전원모듈_기술규격서_Rev1.pptx`](../assets/case2/01_방산전원모듈_기술규격서_Rev1.pptx) | `rowSpan`/`vMerge` 병합 사양표(`5kW`·`125℃`·`6,500만원`) + 숨겨진 `notesSlide1.xml` 발표자 노트 + `SAFE 0점` 기준선 | `4.5 KB` · `107a937bb4d5` |
| **입력 B** | [`02_ECO_설계변경_원가통보서_Rev2.xlsx`](../assets/case2/02_ECO_설계변경_원가통보서_Rev2.xlsx) | 2단 병합 헤더(`핵심규격(정격출력/동작온도)`) · 수식(`=15700000*5`) · 방산 5대 독소조항(`CRITICAL 100점`) | `3.4 KB` · `fd548e66afda` |
| **산출 1** | [`Sovereign_Audit_Report_Case2_3in1.docx`](../assets/case2/Sovereign_Audit_Report_Case2_3in1.docx) | 가로형 A4 결재용 워드 (공학 Delta + 방산 5대 독소 점검표 제4절 + 마감일정표 제5절 + `SHA-256`) | `8.2 KB` · `b585881bf986` |
| **산출 2** | [`Sovereign_Audit_Report_Case2_5Sheet.xlsx`](../assets/case2/Sovereign_Audit_Report_Case2_5Sheet.xlsx) | 5-시트 수식 감사대장 (`=SUM` · `=MAX` · `=MIN` 살아있는 수식 + 캐시 이중 기록) | `10.5 KB` · `efca59f1d7a0` |
| **산출 3** | [`Case2_Statutory_Deadlines.ics`](../assets/case2/Case2_Statutory_Deadlines.ics) | RFC 5545 `<=75B` 한글 안전 폴딩 오프라인 달력 (`+10일` 간주검수 · `+60일` 지급상한 · 하자담보 `2028-12-28`) | `7.8 KB` · `a28fa8335b60` |

---

## 2. Case 1(건설 하도급)과의 완전 직교성 & 방산·제조 0B 포렌식 실증

| 검증 축 | Case 1 (건설 하도급) | Case 2 (방산·2/3차 제조 NDA/ECO) |
| :--- | :--- | :--- |
| **문서 파서 충돌** | `.xlsx` vs `.docx` (`<w:del>` 삭제조항·`[각주 #1]`) | **`.pptx` (`vMerge` 병합표·`notesSlide1.xml` 발표자 노트) vs `.xlsx` (`ECO` 2단 병합·수식)** |
| **1:1 Delta 비교 축** | 금액(`KRW`) · 납기(`DATE`) · 조항(`%`) | **공학 단위(`5kW→7.5kW`, `125℃→155℃`) + 단가(`+1,350만원/+20.77%`) + 납기(`+18일`)** |
| **`Stage 19` 적발 규칙 (비중복)** | 하도급 지급 90일·연 5%·검수유예·지체상금 무제한 | **위약벌 30%(`+28`) · 임의해지 부제소(`+26`) · IP 무상 단독 귀속(`+22`) · ECO 무상강제(`+22`) · 30일 검수(`+20`) = `CRITICAL 100/100`** |
| **저장 보안 & `0 B` 포렌식** | 비행기 모드 0 B 송신 | **`ENC_HWID_V2` 암호화(`59.94 ms`) + `64KB` 헤더 잠금 + 슬랙 제로필 소거(`7.67 ms`) → 기밀 5대 토큰 평문 `0/5` · 소거 후 `0/5` (라이브 `2.74 GB` 원시 DB `0건`)** |
| **`L3` 결정론 계산기** | 하도급법 지연이자·간주검수 (`C1`) | **제조 납품대금 연동제(원재료 `≥10%`) · 금형 유치권(민법 제320조) · MOQ 손익 (`evaluate_esc_mold_moq_and_csha_bounds`, `C4`)** |

---

## 3. 순수 파이썬 재현 검증 코드 (`L3` 납품대금 연동제 · 금형 유치권 · MOQ 손익)

```python
def evaluate_defense_eco_bounds(
    contract_krw: int,
    raw_material_krw: int,
    raw_change_rate: float,
    mold_cost_krw: int,
    contracted_qty: int,
    actual_qty: int,
    holds_mold_possession: bool,
    unit_price_krw: int,
    unit_margin: float,
    guaranteed_qty: int,
    required_moq: int,
) -> dict:
    raw_share = raw_material_krw / float(contract_krw)
    linkage_mandated = raw_share >= 0.10
    linkage_adj = round(raw_material_krw * raw_change_rate) if (linkage_mandated and abs(raw_change_rate) >= 0.10) else 0
    unamortized_mold = round(mold_cost_krw * max(0.0, 1.0 - actual_qty / float(contracted_qty)))
    mold_lien = unamortized_mold > 0 and holds_mold_possession
    excess = max(0, required_moq - guaranteed_qty)
    moq_net = round(guaranteed_qty * unit_price_krw * unit_margin - excess * unit_price_krw * (1.0 - unit_margin) * 0.37)
    return {
        "raw_share_pct": round(raw_share * 100.0, 2),
        "linkage_adjustment_krw": linkage_adj,
        "unamortized_mold_claim_krw": unamortized_mold,
        "mold_lien_enforceable": mold_lien,
        "moq_net_expected_profit_krw": moq_net,
    }


if __name__ == "__main__":
    res = evaluate_defense_eco_bounds(78_500_000, 28_000_000, 0.20, 42_000_000, 500, 200, True, 15_700_000, 0.18, 5, 12)
    assert res["linkage_adjustment_krw"] == 5_600_000
    assert res["unamortized_mold_claim_krw"] == 25_200_000 and res["mold_lien_enforceable"] is True
    assert res["moq_net_expected_profit_krw"] == -19_213_660
```
