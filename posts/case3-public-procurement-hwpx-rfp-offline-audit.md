# [실전 업종 Case 3] 공공 조달·SW/SI 입찰 RFP(`.hwpx` 중첩표) vs 내부 입찰원가(`.xlsx`) 비행기 모드 오프라인 감사 실증

> **🌱 처음 오신 분을 위한 20초 쉬운 비유 요약 (Case 3 — 공공 조달·SW/SI 입찰 RFP `.hwpx` vs 내부 입찰원가 `.xlsx` 오프라인 감사)**
> - **왜 이 업종인가요?** 국정원 AI 보안 가이드북(2025.12)과 국가 망 보안체계(N²SF)상 비공개 공공 RFP와 내부 입찰원가표는 외부 상용 AI에 올릴 수 없고, 한국 공공 문서 고유의 **한글(`.hwpx`) 표 안의 중첩표**는 일반 변환기에서 셀이 뒤섞입니다.
> - **무엇을 실증했나요?** 비행기 모드 로컬 PC에서 `.hwpx` 중첩표와 2-시트 `.xlsx` 원가표를 대조해 **원가 초과(`+3,840만원/+16%`)·인력단가(`+25%`)·지연(`+20일`) 1:1 비교 → 지체상한 30%·3.3% 파견법·SW 하자 2년(제60조)·ESC 배제 특약 포함 8대 독소조항(`CRITICAL 100점`) + 공공 14일 검사·5영업일 지급 마일스톤 적발 → `L3` 공공 ESC(`+1,152만원`)·5인 상전이 3년 소급(`1.24억`) 정밀 산출**까지 5개 파일로 검증했습니다.

> **핵심 요약 (Case 3 — 국정원 AI 보안 가이드북(2025.12)·N²SF × `KS X 6101` 중첩 `<hp:tbl>` 파싱 × 공공 ESC·5인 상전이/3.3% 3년 소급)**
> - **왜 공공 조달·SW/SI 입찰인가?**: 국정원 「국가·공공기관 AI 보안 가이드북」(2025.12 개정, 15대 위협·30대 대책·57개 체크리스트)과 국가 망 보안체계(`N²SF`)는 비공개 공공 제안요청서(RFP)와 입찰사 내부 실행원가표의 외부 클라우드 AI 업로드를 금지하며, 기관 표준 포맷인 한글(`.hwpx`) 표·레이아웃의 무손실 파싱을 요구합니다.
> - **실측 아키텍처**: 외부 서드파티 패키지 `0개` 순수 파이썬으로 [scripts/generate_demo_samples.py](../../scripts/generate_demo_samples.py)의 공개 모의 문서 2종(`01_공공AI플랫폼_제안요청서_RFP.hwpx`, `02_내부_입찰원가산출서_v2.xlsx`)을 로컬 환경에 투입해 **`Stage 12·14·17~22` 결정론 감사 + `0 B` 포렌식 소거 + `L3` 공공 ESC(`국가계약법 제64조`)·지체상금(`제74조`)·5인 상전이/3.3% 3년 소급 계산**을 100% 재현했습니다.
> - **핵심 검증 결과**: 일반 XML 추출기(`section0.xml itertext()`)는 셀 내부 중첩표(`<hp:tbl>`) 텍스트를 상위 행과 뒤섞어 열 구조를 무너뜨린 반면, `Fortress v3.0`은 **중첩표 2표 무손실 분리 · 1:1 원가/납기/인력단가 Delta `1.49 ms` (`PUB-SW-01 +3,840만원/+16%`, `+20일`, `ROLE-FR-03 +130만원/+25%`) · 공공 8대 독소조항 `0.76 ms` (`RFP CRITICAL 100점` vs `내부안 SAFE 0점`, SW진흥법 제50·59·60조·파견법 제5·6조의2·국가계약법 제5·19조) · 공공 14일 검사·5영업일 지급 포함 법정 D-Day `0.47 ms` · `ENC_HWID_V2`·`64KB` 잠금·슬랙 소거 후 5대 기밀 토큰 평문 잔류 `0 / 5 (0 B)`**를 완결했습니다.

---

## 1. 실제 입력 샘플 & 오프라인 생성 결재 산출물 다운로드 (`assets/case3/`)

| 구분 | 파일명 (클릭 다운로드) | 역할 및 검증 포인트 | 파일 크기 · SHA-256 (앞 12자) |
| :---: | :--- | :--- | :---: |
| **입력 A** | [`01_공공AI플랫폼_제안요청서_RFP.hwpx`](../assets/case3/01_공공AI플랫폼_제안요청서_RFP.hwpx) | `KS X 6101` OWPML (`mimetype ZIP_STORED`) · 셀 내 중첩표(`<hp:tbl>`) · 8대 공공 독소조항(`CRITICAL 100점`) | `3.5 KB` · `b56e39137c3c` |
| **입력 B** | [`02_내부_입찰원가산출서_v2.xlsx`](../assets/case3/02_내부_입찰원가산출서_v2.xlsx) | 2-시트 병합 헤더·수식(`=D4*E4=278,400,000`, `+16%` 적자)·인력단가 시트 · 법무 협상안(`SAFE 0점`) | `4.1 KB` · `86fb4aada07b` |
| **산출 1** | [`Sovereign_Audit_Report_Case3_3in1.docx`](../assets/case3/Sovereign_Audit_Report_Case3_3in1.docx) | 가로형 A4 결재용 워드 (중첩표 교차 Delta + 8대 독소 점검표 제4절 + 공공 14일/5영업일 마감일정표 제5절 + `SHA-256`) | `9.6 KB` · `e2175836665e` |
| **산출 2** | [`Sovereign_Audit_Report_Case3_5Sheet.xlsx`](../assets/case3/Sovereign_Audit_Report_Case3_5Sheet.xlsx) | 5-시트 수식 감사대장 (`=SUM` · `=MAX` · `=MIN` 살아있는 수식 + 캐시 이중 기록) | `12.1 KB` · `c4fe36ff2b5e` |
| **산출 3** | [`Case3_Statutory_Deadlines.ics`](../assets/case3/Case3_Statutory_Deadlines.ics) | RFC 5545 `<=75B` 한글 안전 폴딩 오프라인 달력 (납품 `2027-04-30` · 공공 `+14일` 검사 `2027-05-14` · `+5영업일` 지급 `2027-05-21` · 하도급 `+10/+60일` · 하자 `2029-04-30`) | `13.5 KB` · `2e97e616d3a9` |

---

## 2. Case 1 · Case 2 · Case 3 완전 직교 포트폴리오 매트릭스

| 검증 축 | Case 1 (건설 하도급) | Case 2 (방산·2/3차 제조) | Case 3 (공공 조달·SW/SI 입찰) |
| :--- | :--- | :--- | :--- |
| **이종 파일 쌍** | `.xlsx` vs `.docx` | `.pptx` vs `.xlsx` | **`.hwpx` (`KS X 6101`) vs `.xlsx` (2-시트)** |
| **고유 파싱 난제** | `<w:del>` 취소선 차단 · `[각주 #1]` | `vMerge` 병합표 · `[발표자노트]` | **셀 내 중첩표(`<hp:tbl>`) 재귀 리프팅 ↔ 2-시트 수식 교차 대조** |
| **`Stage 19` 적발 구조** | Rev.2 계약서 `CRITICAL 100` (5규칙) | Rev.2 ECO `CRITICAL 100` (5규칙) | **역방향: 발주처 RFP `CRITICAL 100` (8규칙: 상한 `30%` · `3.3%` 파견법 · SW 하자 `2년` · ESC 배제) vs 내부안 `SAFE 0`** |
| **저장 보안 & `0 B` 포렌식** | 비행기 모드 `0 B` 송신 | `ENC_HWID_V2` · `64KB` · 슬랙 `0 B` | **`ENC_HWID_V2`(46.16 ms) + `64KB` 잠금 + 슬랙 제로필(8.11 ms) → 5대 토큰 평문 `0 / 5`** |
| **`L3` 결정론 계산기** | 하도급 지연이자 (`C1`) | 민간 연동제·금형·MOQ (`C4`) | **공공 ESC(`90일·±3%`) · 지체상금(`0.125%` vs `0.25%`) + 5인 상전이·3.3% 3년 소급(`C4+C3`)** |

---

## 3. 순수 파이썬 재현 검증 코드 (`L3` 공공 ESC · 지체상금 · 5인 상전이/3.3% 3년 소급)

```python
def evaluate_public_rfp_and_labor_bounds(
    contract_krw: int,
    unexecuted_krw: int,
    days_elapsed: int,
    esc_index_rate: float,
    delay_days: int,
    rfp_daily_ld_rate: float,
    regular_staff: int,
    supervised_freelancer_33: int,
    avg_hourly_wage_krw: int,
    weekly_ot_hours: float = 6.0,
) -> dict:
    public_esc_ok = days_elapsed >= 90 and abs(esc_index_rate) >= 0.03
    esc_adj = round(unexecuted_krw * esc_index_rate) if public_esc_ok else 0
    statutory_ld = min(round(contract_krw * 0.00125 * delay_days), round(contract_krw * 0.30))
    rfp_ld = min(round(contract_krw * rfp_daily_ld_rate * delay_days), round(contract_krw * 0.30))
    eff_workers = regular_staff + supervised_freelancer_33
    lsa_ge_5 = eff_workers >= 5
    if lsa_ge_5:
        per_worker = (avg_hourly_wage_krw * 0.5 * weekly_ot_hours * 52.14) + (avg_hourly_wage_krw * 8 * 15)
        annual_jump = round(eff_workers * per_worker)
        retro_3yr = round(annual_jump * 3.0)
    else:
        annual_jump, retro_3yr = 0, 0
    return {
        "public_esc_eligible": public_esc_ok,
        "esc_adjustment_krw": esc_adj,
        "statutory_ld_krw": statutory_ld,
        "rfp_toxic_ld_krw": rfp_ld,
        "effective_workers": eff_workers,
        "lsa_5_or_more_active": lsa_ge_5,
        "annual_labor_jump_krw": annual_jump,
        "retroactive_3yr_risk_krw": retro_3yr,
    }


if __name__ == "__main__":
    res = evaluate_public_rfp_and_labor_bounds(360_000_000, 240_000_000, 120, 0.048, 20, 0.0025, 3, 3, 25_000, 6.0)
    assert res["esc_adjustment_krw"] == 11_520_000
    assert res["statutory_ld_krw"] == 9_000_000 and res["rfp_toxic_ld_krw"] == 18_000_000
    assert res["annual_labor_jump_krw"] == 41_463_000 and res["retroactive_3yr_risk_krw"] == 124_389_000
```
