# [실전 업종 Case 1] 중소 건설·B2B 하도급 견적서(`.xlsx`) vs 수정계약서(`.docx`) 비행기 모드 오프라인 감사 실증

> **🌱 처음 오신 분을 위한 20초 쉬운 비유 요약 (Case 1 — 중소 건설·B2B 하도급 오프라인 감사)**
> - **왜 이 업종인가요?** 중소 건설·설비 하도급 현장에서는 단가표·견적서(`.xlsx`)와 수정계약서(`.docx`)가 기밀이라 ChatGPT에 올릴 수 없고, 일반 텍스트 파서로 읽으면 협상 중 취소선으로 지운 구단가(`4,200만원`)와 삭제 품목(`9,900만원`)이 그대로 섞여 치명적 오답이 납니다.
> - **무엇을 실증했나요?** 비행기 모드 로컬 PC에서 실제 샘플 파일 2종을 넣어 **`0.12초` 암호화 색인 → `0.005초` 단가(`+600만 원/+14.29%`)·납기(`+15일`) 1:1 비교 → `0.004초` 하도급법 5대 독소조항(`CRITICAL 100점`) 적발 → `0.01초` 결재용 워드·5시트 엑셀·달력(`.ics`) 생성**까지 5개 다운로드 파일로 검증했습니다.

> **핵심 요약 (Case 1 — 관통 플랫폼 공백 × 실행원가 NDA × `0 pip deps` 결정론 파이프라인)**
> - **왜 중소 건설·설비·B2B 하도급 공무인가?**: 세무(더존 `WEHAGO`)·변호사(엘박스/슈퍼로이어)와 달리 중소 전문건설·설비 하도급 현장에는 엑셀 내역서·변경추적 워드 계약서·한글 공문을 한 번에 대조·검증하는 관통 플랫폼이 없으며, **실행원가·단가표·하도급 단가는 외부 클라우드 AI(`ChatGPT`/`NotebookLM`) 업로드 시 영업비밀 유출 리스크**가 큽니다.
> - **실측 아키텍처**: 외부 서드파티 패키지 `0개` 순수 파이썬으로 [scripts/generate_demo_samples.py](../../scripts/generate_demo_samples.py)의 공개 모의 문서 2종(`01_구버전_견적서_v1.xlsx`, `02_수정합의_계약서_v2.docx`)을 비행기 모드 로컬 환경에 투입해 **`Stage 14~22` 결정론 감사 + `Stage 23` 4-Way 로컬 LLM 실측**을 100% 재현했습니다.
> - **핵심 검증 결과**: 일반 XML 텍스트 파서(`ET.itertext()`)는 삭제된 취소선 구단가(`4,200만원4,800만원`)와 삭제 행(`DEMO-OLD-999`, `9,900만원`)을 그대로 유출하고 `[각주 #1]`을 누락한 반면, `Fortress v3.0`은 **`<w:del>` 유출 `0건` · 1:1 Delta `6.11 ms` (`+600만 원 / +14.29%`, `+15일`) · 하도급법 5대 독소조항 `2.61 ms` (`CRITICAL 100점`) · 법정 D-Day `3.82 ms` · 3-in-1 결재 산출물(`.docx`/`.xlsx`/`.ics`) `~14 ms`**로 완결했습니다.

---

## 1. 실제 입력 샘플 & 오프라인 생성 결재 산출물 다운로드 (`assets/case1/`)

| 구분 | 파일명 (클릭 다운로드) | 역할 및 검증 포인트 | 파일 크기 · SHA-256 (앞 12자) |
| :---: | :--- | :--- | :---: |
| **입력 A** | [`01_구버전_견적서_v1.xlsx`](../assets/case1/01_구버전_견적서_v1.xlsx) | 2단 병합 헤더 · 수식(`=D4*E4=42,000,000`) · Excel 1900 날짜(`46343`) · `제3조` 30일/15.5% | `2.9 KB` · `75dfd804e995` |
| **입력 B** | [`02_수정합의_계약서_v2.docx`](../assets/case1/02_수정합의_계약서_v2.docx) | 변경추적 `<w:del>` 구단가 & 삭제 행(`DEMO-OLD-999`) · 확정 `4,800만원` · 5대 독소조항 · `[각주 #1]` | `2.7 KB` · `fd9ea0a38353` |
| **산출 1** | [`Sovereign_Audit_Report_Case1_3in1.docx`](../assets/case1/Sovereign_Audit_Report_Case1_3in1.docx) | 가로형 A4 결재용 워드 (1:1 Delta + 법령 점검표 제4절 + 마감일정표 제5절 + `SHA-256`) | `7.4 KB` · `a0ea110804d8` |
| **산출 2** | [`Sovereign_Audit_Report_Case1_5Sheet.xlsx`](../assets/case1/Sovereign_Audit_Report_Case1_5Sheet.xlsx) | 5-시트 수식 감사대장 (`=SUM` · `=MAX` · `=MIN` 살아있는 수식 + 캐시 이중 기록) | `9.9 KB` · `bee9285dffc6` |
| **산출 3** | [`Case1_Statutory_Deadlines.ics`](../assets/case1/Case1_Statutory_Deadlines.ics) | RFC 5545 `<=75B` 한글 안전 폴딩 오프라인 달력 (`+10일` 간주검수 · `+60일` 지급상한 · `VALARM`) | `12.7 KB` · `3372a3f5cc57` |

---

## 2. 일반 파서·순정 `Qwen3-14B` 실패 로그 vs `Fortress v3.0` 정면 대조

| 검증 단계 | ❌ 일반 XML 파서 / 순정 `Qwen3-14B` (Track A · C) | ✅ `Fortress v3.0` (`L1 ⊥ L2·L3·Stage 10`) |
| :--- | :--- | :--- |
| **변경추적(`.docx`) 해독** | `ET.itertext()`가 `<w:del>`을 그대로 이어붙여 `4,200만원4,800만원` 충돌 및 삭제된 행 `DEMO-OLD-999(9,900만원, 2026-10-01)` 유령 품목 유출 + `footnotes.xml` `[각주 #1]` 누락 | `Stage 15` 파서가 `del`/`delText`/`moveFrom`/`trPr>del` 서브트리를 원천 절단해 삭제 텍스트 유출 **`0건`**, `[각주 #1]` 완전 복원 |
| **이종 포맷 1:1 대조** | 엑셀(`42000000`, `46343`)과 워드(`4,800만원`, `2026년 12월 2일`)를 프롬프트에 통째로 넣으면 중간 품목 누락·단위 혼동 | `Stage 17` 순수 파이썬 비교기가 **`6.11 ms`** 만에 `DEMO-PLC-100 +600만원(+14.29%)`, `+15일 연기`, `제3조 30일→90일(+200%)·15.5%→5%(-10.5%p)` 확정 |
| **하도급법 실정법 판정** | `Stage 23` RTX 3060 실측: **Bare `14B` `35.0/100`(`49.9s`)**, 블라인드 2단계 `Track C` **`2.7/100`**(없는 `"민법 제415조"`·`192억` 환각) | **`4B --no-think`(`2.33 GB`) `95.0/100`(`15.1s`, `Stage 10 100%`)** · **`14B Thinking ON` `94.0/100`** (전체 20건 `86.50`, `19W/1L`, `p=0.000040`) |
| **강행법규·기한 역산** | 계약서에 적힌 `30일 검수`·`90일 지급`·`연 5%`·`일 0.5% 무제한`을 그대로 수용하거나 60일 유예 공제 누락 | `Stage 19` `CRITICAL 100점`(5개 강행법규 적발) + `Stage 21` `2026-12-12(+10d)`·`2027-01-31(+60d)` 법정 마감일 자동 역산 |

---

## 3. 순수 파이썬 재현 검증 코드 (`<w:del>` 절단 + 하도급법 제13조 지연이자 0% 오차)

```python
import xml.etree.ElementTree as ET


def strip_docx_redlines_pure_stdlib(doc_xml: str) -> str:
    """<w:del>, <w:delText>, 및 삭제된 표 행(<w:trPr>/<w:del>)을 원천 절단해 확정 본문만 복원한다."""
    root = ET.fromstring(doc_xml)
    blocked = {"del", "delText", "moveFrom", "instrText"}
    out = []

    def local(tag: str) -> str:
        return tag.rsplit("}", 1)[-1] if "}" in tag else tag

    def walk(node: ET.Element) -> None:
        tag = local(node.tag)
        if tag in blocked:
            return
        if tag == "tr":
            for ch in node:
                if local(ch.tag) == "trPr" and any(local(sub.tag) == "del" for sub in ch):
                    return
        if tag == "t" and node.text:
            out.append(node.text)
        for ch in node:
            walk(ch)

    walk(root)
    return "".join(out)


def compute_subcontract_statutory_claim(contract_krw: int, elapsed_days: int) -> dict:
    """하도급법 제9조(10일 간주검수) · 제13조(60일 지급상한 초과분 연 15.5% 일할 지연이자) 결정론 계산."""
    overdue_days = max(0, elapsed_days - 60)
    delay_interest_krw = round(contract_krw * 0.155 * (overdue_days / 365.0))
    return {
        "deemed_inspection_passed": elapsed_days > 10,
        "statutory_overdue_days": overdue_days,
        "statutory_delay_interest_krw": delay_interest_krw,
        "total_claim_krw": contract_krw + delay_interest_krw,
    }


if __name__ == "__main__":
    sample_xml = (
        '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
        '<w:p><w:r><w:t>확정가 </w:t></w:r><w:del><w:r><w:delText>4,200만원</w:delText></w:r></w:del>'
        '<w:ins><w:r><w:t>4,800만원</w:t></w:r></w:ins></w:p>'
        '<w:tbl><w:tr><w:trPr><w:del/></w:trPr><w:tc><w:p><w:r><w:t>DEMO-OLD-999 9,900만원</w:t></w:r></w:p></w:tc></w:tr></w:tbl>'
        '</w:body></w:document>'
    )
    naive = "".join(ET.fromstring(sample_xml).itertext())
    clean = strip_docx_redlines_pure_stdlib(sample_xml)
    assert "4,200만원" in naive and "DEMO-OLD-999" in naive
    assert clean == "확정가 4,800만원" and "DEMO-OLD-999" not in clean

    c1 = compute_subcontract_statutory_claim(48_000_000, 90)
    assert c1["statutory_overdue_days"] == 30 and c1["statutory_delay_interest_krw"] == 611_507
    v06 = compute_subcontract_statutory_claim(100_000_000, 120)
    assert v06["statutory_overdue_days"] == 60 and v06["total_claim_krw"] == 102_547_945
```
