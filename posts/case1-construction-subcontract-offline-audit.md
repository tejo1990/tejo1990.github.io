# [실전 업종 Case 1] 중소 건설·B2B 하도급 견적서(`.xlsx`) vs 수정계약서(`.docx`) 비행기 모드 오프라인 감사 실증

> **🌱 처음 오신 분을 위한 20초 쉬운 비유 요약 (Case 1 — 중소 건설·B2B 하도급 오프라인 감사)**
> - **왜 이 업종인가요?** 중소 건설·설비 하도급 현장에서는 단가표·견적서(`.xlsx`)와 수정계약서(`.docx`)가 기밀이라 ChatGPT에 올릴 수 없고, 일반 텍스트 파서로 읽으면 협상 중 취소선으로 지운 구단가(`4,200만원`)와 삭제 품목(`9,900만원`)이 그대로 섞여 치명적 오답이 납니다.
> - **무엇을 실증했나요?** 비행기 모드 로컬 PC에서 실제 샘플 파일 2종을 넣어 **`0.12초` 암호화 색인 → `0.005초` 단가(`+600만 원/+14.29%`)·납기(`+15일`) 1:1 비교 → `0.004초` 하도급법 5대 독소조항(`CRITICAL 100점`) 적발 → `0.01초` 결재용 워드·5시트 엑셀·달력(`.ics`) 생성**까지 5개 다운로드 파일로 검증했습니다.

> **핵심 요약 (Case 1 — 관통 플랫폼 공백 × 실행원가 NDA × `0 pip deps` 결정론 파이프라인)**
> - **왜 중소 건설·설비·B2B 하도급 공무인가?**: 세무(더존 `WEHAGO`)·변호사(엘박스/슈퍼로이어)와 달리 중소 전문건설·설비 하도급 현장에는 엑셀 내역서·변경추적 워드 계약서·한글 공문을 한 번에 대조·검증하는 관통 플랫폼이 없으며, **실행원가·단가표·하도급 단가는 외부 클라우드 AI(`ChatGPT`/`NotebookLM`) 업로드 시 영업비밀 유출 리스크**가 큽니다.
> - **실측 아키텍처**: 외부 서드파티 패키지 `0개` 순수 파이썬으로 [scripts/generate_demo_samples.py](../../scripts/generate_demo_samples.py)의 공개 모의 문서 2종(`01_구버전_견적서_v1.xlsx`, `02_수정합의_계약서_v2.docx`)을 비행기 모드 로컬 환경에 투입해 **`Stage 14~22` 결정론 감사 + `Stage 23` 4-Way 로컬 LLM 실측**을 100% 재현했습니다.
> - **핵심 검증 결과**: 일반 XML 텍스트 파서(`ET.itertext()`)는 삭제된 취소선 구단가(`4,200만원4,800만원`)와 삭제 행(`DEMO-OLD-999`, `9,900만원`)을 그대로 유출하고 `[각주 #1]`을 누락한 반면, `Fortress v3.0`은 **`<w:del>` 유출 `0건` · 1:1 Delta `11.56 ms` (`+600만 원 / +14.29%`, `+15일`) · 하도급법 5대 독소조항 `6.74 ms` (`CRITICAL 100점`) · 법정 D-Day `7.71 ms` · 3-in-1 결재 산출물(`.docx`/`.xlsx`/`.ics`) `~14 ms`**로 완결했습니다.

---

## 1. 실제 입력 샘플 & 오프라인 생성 결재 산출물 다운로드 (`assets/case1/`)

| 구분 | 파일명 (클릭 다운로드) | 역할 및 검증 포인트 | 파일 크기 · SHA-256 (앞 12자) |
| :---: | :--- | :--- | :---: |
| **입력 A** | [`01_구버전_견적서_v1.xlsx`](../assets/case1/01_구버전_견적서_v1.xlsx) | 2단 병합 헤더 · 수식(`=D4*E4=42,000,000`) · Excel 1900 날짜(`46343`) · `제3조` 30일/15.5% | `2.9 KB` · `75dfd804e995` |
| **입력 B** | [`02_수정합의_계약서_v2.docx`](../assets/case1/02_수정합의_계약서_v2.docx) | 변경추적 `<w:del>` 구단가 & 삭제 행(`DEMO-OLD-999`) · 확정 `4,800만원` · 5대 독소조항 · `[각주 #1]` | `2.7 KB` · `fd9ea0a38353` |
| **산출 1** | [`Sovereign_Audit_Report_Case1_3in1.docx`](../assets/case1/Sovereign_Audit_Report_Case1_3in1.docx) | 가로형 A4 결재용 워드 (1:1 Delta + 법령 점검표 제4절 + 마감일정표 제5절 + `SHA-256`) | `7.4 KB` · `74a3c74c42a5` |
| **산출 2** | [`Sovereign_Audit_Report_Case1_5Sheet.xlsx`](../assets/case1/Sovereign_Audit_Report_Case1_5Sheet.xlsx) | 5-시트 수식 감사대장 (`=SUM` · `=MAX` · `=MIN` 살아있는 수식 + 캐시 이중 기록) | `9.9 KB` · `94e7eacc19fc` |
| **산출 3** | [`Case1_Statutory_Deadlines.ics`](../assets/case1/Case1_Statutory_Deadlines.ics) | RFC 5545 `<=75B` 한글 안전 폴딩 오프라인 달력 (`+10일` 간주검수 · `+60일` 지급상한 · `VALARM`) | `12.7 KB` · `3372a3f5cc57` |

---

## 2. 실전 하도급 감사 4-Way 도입 대안 비교 (클라우드 AI · 보급형 로컬 RAG · 고가 AI PC 단독 · `Fortress v3.0`)

| 하도급 실전 감사 기준 (`01_견적.xlsx` vs `02_수정계약.docx`) | ☁️ ① 클라우드 AI (`ChatGPT`·`Claude`·`NotebookLM`) | 📦 ② 보급형 로컬 RAG (`Ollama` + `Open WebUI`·`AnythingLLM`) | 💎 ③ 1,000만 원대 AI PC 단독 (`DGX Spark 128GB` `~$6,950` + `31B+`) | 🏰 ④ `Sovereign Fortress v3.0` (`RTX 3060 12GB` `~$850` + `4B/14B` + `0-pip`) |
| :--- | :--- | :--- | :--- | :--- |
| **기밀·실행원가 NDA & 비행기 모드** | ❌ 외부 서버 전송 필수(실행원가·단가표 업로드 시 NDA 위반 리스크, 좌석당 월 구독) | ✅ 오프라인 로컬 실행 · API 비용 `$0` | ⚠️ 오프라인 가능하나 출시가 `$3,999` → 2026 시가 `~$6,950`+, 273 GB/s 대역폭 병목 | ✅ **완전 에어갭(`0 B` 송신)** · 보급형 PC `~$850` · `pip` 의존성 `0개` · 64KB HWID 잠금 |
| **변경추적(`<w:del>`) · 병합 엑셀 · `.hwp` 판독** | ⚠️ `ChatGPT`(네이티브 `.hwp`·Code Interpreter)·`NotebookLM`(`.docx` 변경추적) 부분 지원(매 세션 수동 지시 필요), `Claude` 웹 `.hwp` 미지원 | ⚠️ `.docx`/`.xlsx` 기본 텍스트 청킹 지원, `.hwp` v5(OLE2) 네이티브 미지원·병합 헤더/`<w:del>`/각주 분리 취약 | ❌ 가중치(`31B+`) 단독으로는 전용 `MS-CFB`·`OOXML` 파서 미장착으로 구조 보존 판독 불가 | ✅ **`Stage 15` 순수 파이썬 파서**: `<w:del>` 유출 **`0건`**, `[각주 #1]`·수식·병합셀·`.hwp` v5 네이티브 복원 |
| **1:1 Delta & 하도급법 5대 독소·1원 검증** | ⚠️ 확률적 채팅 응답(제3조 `90일·연 5%`에서 `60일 공제·연 15.5%` 강행법규 누락 및 매회 편차) | ❌ 요약형 RAG 중심으로 품목별 단가(`+600만원`)·납기(`+15일`) 1:1 대조 및 한국 강행법규 룰셋 미지원 | ⚠️ 일반 추론력은 높으나 한국 실정법 단서조항·1원 단위 일할 지연이자 암산 오차 잔존 | ✅ **결정론 파이프라인 + `L3` `164종`**: 1:1 Delta **`11.56 ms`** · 5대 독소 **`6.74 ms`**(`CRITICAL 100`) · D-Day **`7.71 ms`** · 1원 오차 `0.0%` + `Stage 10` 자릿수 검문 |
| **결재 산출물 패키징 & 확장성** | ⚠️ 채팅 텍스트 수동 편집 또는 매회 생성 스크립트 지시 필요 | ❌ 채팅 답변 출력에 한정(결재 워드·수식 엑셀·달력 동시 생성 미지원) | ⚠️ 전용 외골격 미장착 시 채팅 출력에 한정 | ✅ **원클릭 3-in-1(`~14 ms`)**: 결재 `.docx` · 5시트 수식 `.xlsx` · `.ics` + `SHA-256` 봉인 *(상위 장비 이전 시 `L2·L3` 수정 `0줄`)* |

> **통제변수 제거실험(`Controlled Ablation`) 별도 참조**: 동일 두뇌(`Qwen3-14B`)를 고정하고 외골격 유무만 대조한 RTX 3060 20건 실측(`Bare 14B Track A 49.42` · 실정법 `35.0` · `Track C v1.0` 실정법 `13.33` vs `Fortress 4B --no-think 78.08` · 실정법 `95.0` · `15.13s` vs `Fortress 14B Thinking ON 86.50` · 실정법 `94.0` · `19W/1L, p=0.000040`) 전문은 [23부 통제변수 제거실험 리포트](23-stage23-3track-live-qwen3-14b-eval-and-v11-calibration.md)에 분리 수록되어 있습니다.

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
