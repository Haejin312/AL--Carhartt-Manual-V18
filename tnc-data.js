// ================================================================
// STANDARD TERMS AND CONDITIONS OF PURCHASE — CARHARTT, INC.
// 출처: Standard Terms and Conditions of Purchase (Finished Goods)
// 문서번호: 070314v1 / 발효일: 2014-07-03
// ================================================================
const TNC_CATS = [
  'All','계약·공급','배송·납기·결제','품질·검사·불량','지재권·기밀','법적의무·안전','일반조항'
];

const TNC_DATA = [
  // ── 계약·공급 ──
  { id:'01', num:'1', title:'Vendor Agreement', cat:'계약·공급',
    pts:[
      '본 T&C는 Carhartt, Inc.가 Vendor에게 발행하는 모든 PO에 적용되며, PO와 함께 단일 계약("Agreement")을 구성',
      'Vendor의 PO 수락은 ① PO 서명 반환 또는 ② 작업 착수(생산 시작 또는 물품 제공) 중 먼저 발생한 시점',
      'Carhartt는 Vendor의 판매 확인서(Sale Confirmation) 또는 추가·변경 조건을 명시적으로 거부',
      'Vendor의 어떠한 추가·상이한 조건 제안도 PO 거부로 간주되지 않으며, 해당 조건 없이 수락한 것으로 처리'
    ]
  },
  { id:'02', num:'2', title:'Supplies', cat:'계약·공급',
    pts:[
      'Vendor: PO 이행에 필요한 모든 노동·공정·자재 조달 책임',
      'Carhartt가 "Nominated Supplier" 지정 시 → Vendor는 해당 공급사 사용 의무',
      '⭐ Nominated 자재라도 공급사 관계 관리·품질 모니터링·법규 준수·인보이스 지급 책임은 모두 완제품 Vendor에 있음',
      '로컬 소싱은 Carhartt의 서면 승인 없이 불가'
    ]
  },
  { id:'03', num:'3', title:'Term', cat:'계약·공급',
    pts:[
      '계약 시작: Vendor 수락(PO 서명 또는 작업 착수) 시점',
      '계약 종료: PO상 지정 납기일 또는 제11조 해지 시점 중 먼저 발생한 날'
    ]
  },
  { id:'33', num:'33', title:'General Terms', cat:'계약·공급',
    pts:[
      '본 계약은 파트너십·대리점·합작투자 관계를 설정하지 않음',
      'Carhartt의 독점 구매 의무 없음 (타 공급사 병행 구매 가능)',
      '조항 제목은 편의상 삽입 — 계약 내용의 일부 아님',
      '일부 조항 무효 시 나머지 조항 효력 유지 (분리 가능성)',
      '준거 언어: 영어'
    ]
  },

  // ── 배송·납기·결제 ──
  { id:'04', num:'4', title:'Shipping', cat:'배송·납기·결제',
    pts:[
      'Vendor: 포장·표기·보관 — Carhartt Product Specification Package 및 DC Vendor Compliance Manual 기준',
      '모든 물품·컨테이너: 원산지(COO) + 법규·Carhartt 요구 정보 표기 의무',
      'PO에 명시된 Carhartt 지정 운송사·브로커·루팅 사용 필수',
      '출하 시 적하목록(Packing Slip): Vendor명·오더 번호·수량 포함',
      '⚠️ 부적절한 포장·표기·보관으로 발생하는 손해·비용: 전액 Vendor 부담',
      '납기 미준수 시 Carhartt가 항공 특송 지시 가능 — 비용 Vendor 부담'
    ]
  },
  { id:'05', num:'5', title:'Invoices and Payment', cat:'배송·납기·결제',
    pts:[
      '인보이스 2부 제출 (Carhartt 수락 형식) — 미국 내 운송: 출하 물품 동봉 또는 출하 다음날까지 우편',
      '국제 출하: 원본 상업 인보이스를 물품과 동봉 + 출하 시 팩스·이메일 사본 발송',
      '인보이스 필수 기재: 오더 번호·플랜트·기타 식별 정보 / BOL·특송 영수증(서명 첨부)',
      '⭐ 결제 조건: 인보이스 수령일로부터 Net 60일',
      '⚠️ 추가 수수료(세금·VAT 등) 일체 청구 불가 — PO 가격이 최종',
      'Carhartt: 정확·완전한 인보이스 수령 전까지 결제 보류 가능',
      'Carhartt: 채무·크레딧을 인보이스에서 상계 처리 가능 (추가 통보 없이)'
    ]
  },
  { id:'06', num:'6', title:'Time and Quantity', cat:'배송·납기·결제',
    pts:[
      '납기 준수는 계약의 본질 (Time is of the Essence)',
      '⭐ SKU별 수량 허용 범위: 1등품 기준 (+)5% 또는 (-)2% 이내 — 이 범위 내에서만 완납 인정',
      '지정 납기일 외 또는 불완전 출하 시 → Carhartt가 PO 전체 취소 가능',
      '수량·납기 변경: 반드시 Carhartt의 서면 승인 필요'
    ]
  },
  { id:'07', num:'7', title:'Late Deliveries', cat:'배송·납기·결제',
    pts:[
      'PO상 합의 납기 미준수 시 Carhartt 선택지:',
      '① 늦은 출하 전부 또는 일부 거부',
      '② 항공 특송 지시 (증분 비용 Vendor 부담)',
      '③ 할인된 가격으로 조건부 수락',
      '어느 선택이든 Carhartt 단독 재량'
    ]
  },

  // ── 품질·검사·불량 ──
  { id:'08', num:'8', title:'Inspecting Goods; Auditing Vendor; Other Information', cat:'품질·검사·불량',
    pts:[
      '[ 검사권 ] Carhartt는 Vendor 시설 방문·물품 검사 권한 보유 — 운송 중 또는 인도 후 합리적 시간 내',
      '검사 미실시 또는 불합격 검사가 완성품 수락으로 간주되지 않음',
      '[ 감사권 ] Carhartt: 수출입·관세·COO·원산지 우대(NAFTA·DR-CAFTA 등) 관련 기록 감사 권한',
      '⭐ Vendor: Carhartt 요청 시 기록 제공 의무',
      '[ 무단 하청 금지 ] Carhartt VP of Supply Chain 또는 Director of Sourcing의 서면 승인 없이 하청 불가',
      '무단 하청 = Vendor Default → 모든 미결 PO 즉시 취소·미지급 가능',
      '[ 재무 정보 ] Carhartt 요청 시 재무제표·감사보고서·보험 서류 제출 의무',
      '[ 기록 보관 ] Vendor: PO 이행 관련 기록을 계약 종료 후 7년간 보관 의무'
    ]
  },
  { id:'09', num:'9', title:'Changes', cat:'품질·검사·불량',
    pts:[
      'Vendor: Carhartt의 서면 승인 + 승인된 Product Specification Package 없이 디자인·원단·트림·화학 마감·구성품 변경 불가',
      '모든 생산 요소(로컬 소싱 부품 포함)에 변경 승인 프로세스 적용',
      'Carhartt가 서면 통보로 디자인·스펙·포장·배송 방법 변경 가능 — Vendor는 즉시 준수 의무',
      '변경이 비용·납기에 영향 시 → 양사 협의하여 가격·납기 조정'
    ]
  },
  { id:'10', num:'10', title:'Warranties; Recalls', cat:'품질·검사·불량',
    pts:[
      'Vendor 보증 내용: ① Carhartt 스펙·샘플·Product Specification Package 적합 ② 최고 품질·워크맨십 ③ 결함 없음 ④ 상품성 ⑤ Carhartt 의도 용도에 적합 ⑥ 적용 법규 전면 준수',
      'Vendor는 Carhartt가 의도한 용도를 알고 있으며 해당 용도에 적합함을 보증',
      'Carhartt 스펙·도면의 오류 발견 즉시 Carhartt에 통보 의무',
      '⭐ 리콜 발생 시: Carhartt 지출 환불·제품 리콜 비용·기타 모든 비용 Vendor 부담 — 요청 후 30일 내 지급'
    ]
  },
  { id:'11', num:'11', title:'Cancellation and Termination', cat:'품질·검사·불량',
    pts:[
      '[ 편의 해지 ] Carhartt: 30일 전 서면 통보로 이유 없이 PO 취소 가능',
      '[ 즉시 해지 사유 (Vendor Default) ]',
      '① 납기·품질 불이행 / ② 10일 내 미치유 계약 위반 / ③ 파산·지급불능·청산',
      '④ Force Majeure 30일 초과 / ⑤ 기타 적용법 해지 사유 / ⑥ Code of Conduct 위반 / ⑦ 무단 하청',
      '[ 해지 시 Vendor 조치 ] ① 완성 물품 인도 ② 추가 구매·생산 중단 ③ Carhartt 재산 반환 ④ 질서 있는 해지 협력',
      '[ Carhartt 보상 한도 ] ① 완성된 적합 물품 가격 ② 실제 재공품·원자재 비용 ③ Carhartt 재산 보호·반환 비용',
      '⚠️ 표준 재고품·시장 판매 가능 원자재는 Carhartt 보상 없음',
      'Vendor Default 시 Carhartt 추가 옵션: 수량 축소·PO 전부 취소·손해배상·기타 법적 구제 병행 가능'
    ]
  },
  { id:'12', num:'12', title:'Quality; Nonconforming Goods', cat:'품질·검사·불량',
    pts:[
      'Carhartt 브랜드 품질·이미지 유지·향상 최우선 원칙',
      'Carhartt는 불합격 물품에 대해 ① 전부 또는 일부 거부 ② Chargeback·비용 상계 ③ "불량품(Irregular)"으로 조건부 수락 선택 가능',
      '⭐ Carhartt 상표 부착 물품 중 Carhartt가 수락하지 않은 불합격품 → Vendor가 전량 폐기 의무',
      '폐기 시: Carhartt에 10일 전 통보 + 폐기 증빙 제공 / Carhartt 참관 기회 제공',
      '2nd Quality 물품도 Carhartt 승인 없이 외부 판매·처분 절대 금지'
    ]
  },

  // ── 지재권·기밀 ──
  { id:'13', num:'13', title:'Proprietary Rights', cat:'지재권·기밀',
    pts:[
      'Vendor: CARHARTT 상표·C 로고·기타 지재권(특허·저작권·디자인권 등) Carhartt 독점 소유 인정',
      'PO 이행 과정에서 개발·제작된 모든 스펙·디자인·지재권: Carhartt 소유',
      '⭐ Vendor: 제3자의 Carhartt 상표 침해 발견 즉시 통보 의무 — 단독 법적 조치 불가 (Carhartt 사전 승인 필수)',
      'Vendor: Carhartt IP를 PO 이행 목적 외 어떠한 용도로도 사용 불가',
      'Carhartt 기밀정보: 임직원 need-to-know 기반으로만 내부 공유 (주주·계열사·임직원 포함)',
      '⚠️ PO 커버 물품 및 불량·과잉 생산 물량을 Carhartt 이외에 판매·처분 절대 금지'
    ]
  },
  { id:'27', num:'27', title:'Advertising; Publicity', cat:'지재권·기밀',
    pts:[
      'Vendor: Carhartt의 사전 서면 동의 없이 Carhartt 상표를 광고·홍보 자료에 사용 불가',
      'Vendor: Carhartt와의 계약 사실 자체도 사전 동의 없이 공표 불가',
      '본 계약이 Carhartt 상표에 대한 라이선스 부여가 아님을 Vendor가 인정'
    ]
  },

  // ── 법적의무·안전 ──
  { id:'14', num:'14', title:'Indemnification', cat:'법적의무·안전',
    pts:[
      'Vendor: 다음 사유로 발생하는 Carhartt 및 임직원·주주·고객의 모든 손해·소송·비용(변호사 비용 포함) 배상 의무',
      '① Vendor의 계약 위반 / ② Vendor의 과실·부작위 / ③ 물품 결함 / ④ 디자인 결함 / ⑤ 법규 위반 / ⑥ IP 침해',
      'Carhartt: 방어 통제권 보유 — Vendor가 방어 비용 전액 부담 (Carhartt 승인 변호인 사용)',
      'Vendor: Carhartt 서면 동의 없이 합의 불가 (Carhartt 이익에 불리한 합의 금지)'
    ]
  },
  { id:'15', num:'15', title:'Insurance', cat:'법적의무·안전',
    pts:[
      'Vendor 필수 보험 유지 의무:',
      '① 산재·직업병 보험 (Statutory Limit)',
      '② 사용자 배상책임 $2,000,000/인',
      '③ 상업 종합배상책임 $3,000,000/사고 (Products·Completed Operations·Contractor 포함)',
      '④ 자동차 배상책임 $2,000,000 (신체·재산 통합)',
      '⑤ 필요 시 E&O/전문직 배상책임 $3,000,000',
      '모든 보험증권: "Carhartt, Inc., 계열사 및 피양도인" 추가 피보험자로 지정 + 대위권 포기',
      '보험증서: 작업 착수 7일 전 Carhartt에 제출 (취소 10일 전 통보 조건)',
      '보험증서 발송처: Peter Paluzi, Carhartt, Inc., 5750 Mercury Drive, Dearborn, MI 48126'
    ]
  },
  { id:'21', num:'21', title:'Apparel Industry Guidelines', cat:'법적의무·안전',
    pts:[
      'Vendor: Carhartt Code of Conduct (COC, Exhibit B) 전면 준수 의무',
      'COC는 ILO 핵심 협약·세계인권선언 기반 — Carhartt 재량으로 수시 업데이트',
      'Carhartt 요청 시 준수 증빙 서류 제출 의무'
    ]
  },
  { id:'22', num:'22', title:'Consumer Product Safety', cat:'법적의무·안전',
    pts:[
      'Vendor: 물품이 적용 소비자 제품 안전법규 전면 준수 보증 (국가·주·지방 수준)',
      'Carhartt 요청 시 General Conformity Certification 및 테스트 결과 제출',
      '⭐ 준수 테스트 비용 전액 Vendor 부담',
      '적용 법규: CPSIA(2008), CPSC 규정, 캐나다·EU·기타 글로벌 시장 유사 법규',
      '테스트: Carhartt 지정 또는 적절히 인증된 시설에서 수행'
    ]
  },
  { id:'23', num:'23', title:'Compliance With Laws', cat:'법적의무·안전',
    pts:[
      'Vendor: PO 이행 관련 모든 적용 법규 및 행정 요건 준수 의무',
      '적용 범위: 환경·노동·임금·근로시간·하청 선정·차별·산업보건안전·자동차 안전',
      '물품 납품 국가 및 제조·라벨링·운송·수출입·인허가 관련 모든 법규 포함'
    ]
  },
  { id:'24', num:'24', title:'Special Warnings', cat:'법적의무·안전',
    pts:[
      '위험 물질 함유 물품 출하 전: 적절한 경고 라벨(물품·컨테이너·포장) + 특수 취급 지시사항 서면 제공',
      '목적: 운송사·Carhartt 임직원의 취급·운반·처리·폐기 시 신체 상해 및 재산 손해 예방'
    ]
  },
  { id:'25', num:'25', title:'Customs Matters', cat:'법적의무·안전',
    pts:[
      'Vendor: PO 관련 수출입·통관 법규 전면 준수 및 Carhartt 지원 의무',
      '⭐ 무역 우대(NAFTA·DR-CAFTA 등) 관련 모든 혜택·크레딧·관세 환급은 Carhartt 귀속',
      'Carhartt 요청 시: COO·부가가치·관세 분류 확인에 필요한 모든 서류 제출',
      '원산지 검증·관세 기록 감사: Carhartt 권한 (제8조 감사권과 연계)'
    ]
  },
  { id:'26', num:'26', title:'Bailed Property', cat:'법적의무·안전',
    pts:[
      'Carhartt가 Vendor에 제공한 원단·트림·패턴·스크린·아트웍 등 모든 재산: Carhartt 소유 유지',
      'Vendor: 해당 재산을 PO 이행 목적으로만 사용, Carhartt 사전 서면 동의 없이 이전 불가',
      'Vendor: 분실·손상 위험 부담 — 합리적 주의 의무 및 보험 가입 필수',
      'Carhartt 요청 시 즉시 반환 또는 Carhartt 지정 장소로 인도 (운송비 Carhartt 부담)'
    ]
  },

  // ── 일반조항 ──
  { id:'16', num:'16', title:'Entire Agreement; Modifications', cat:'일반조항',
    pts:[
      'PO + 본 T&C + Exhibit = 완전한 단일 계약 (prior oral/written 협의 모두 대체)',
      'PO 변경·보완: 양사 서면 서명 문서로만 가능',
      'Carhartt의 물품 수령·대금 지급은 Vendor 제안 변경 수락이 아님'
    ]
  },
  { id:'17', num:'17', title:'Governing Law; Dispute Resolution', cat:'일반조항',
    pts:[
      '준거법: 미시간 주법 (저촉법 원칙 제외) — UN CISG 적용 제외',
      '미국 내 Vendor: 미시간 주 법원 및 미연방법원 전속 관할',
      '미국 외 Vendor: 해결 불가 분쟁 → AAA 국제중재 (디트로이트·미시간, 영어, 단독 중재인)',
      '중재 비용: 각자 부담 / Carhartt의 금지명령 등 임시 구제 신청권은 별도 유지'
    ]
  },
  { id:'18', num:'18', title:'Limitation of Liability', cat:'일반조항',
    pts:[
      'Carhartt: 간접손해·우발적 손해·결과적 손해·징벌적 손해 (이익 상실·영업 손실·신용 손실 포함) 배상 책임 없음',
      'Carhartt의 PO 관련 총 누적 배상 책임: 해당 PO 지급 금액 초과 불가',
      'Vendor의 구제 수단: 본 T&C에 명시된 내용이 전부 (exclusive remedy)'
    ]
  },
  { id:'19', num:'19', title:'No Implied Waiver', cat:'일반조항',
    pts:[
      '일방이 조항 이행을 요구하지 않더라도 추후 이행 요구 권리 포기가 아님',
      '특정 위반에 대한 포기는 동일하거나 다른 조항의 이후 위반에 대한 포기가 아님'
    ]
  },
  { id:'20', num:'20', title:'Force Majeure', cat:'일반조항',
    pts:[
      '불이행 면제 요건: 전쟁·폭동·파업·화재·홍수·천재지변·정부 명령 등 합리적 통제 불가 사유',
      '⚠️ 경제적 불황·재정적·운영상 제약은 Force Majeure 사유 불인정',
      'Force Majeure 발생 시: ① 상대방 즉시 통보 ② 적절한 임시 대안 협의 ③ 원인 제거 즉시 이행 재개',
      'Vendor Force Majeure가 30일 초과 시 → Carhartt가 PO 해지 가능'
    ]
  },
  { id:'28', num:'28', title:'Assignment', cat:'일반조항',
    pts:[
      'Vendor: Carhartt 사전 서면 승인 없이 권리·의무 양도·질권·하청 불가',
      'Vendor 의결권 50% 초과 지배권 변동 (단일 거래 또는 연속 거래) → 양도로 간주',
      'Carhartt: Vendor 동의 없이 제3자에게 PO 양도 가능'
    ]
  },
  { id:'29', num:'29', title:'Survival', cat:'일반조항',
    pts:[
      'PO 취소·해지 후에도 존속하는 조항:',
      '제5조 (인보이스·결제), 제8조 (검사·감사), 제10조 (보증·리콜),',
      '제11조 (취소·해지), 제12조 (품질·불합격품), 제13조 (지재권),',
      '제14조 (배상책임), 제15조 (보험), 제17조 (준거법·분쟁해결),',
      '제18조 (책임 제한), 제32조 (준거 언어), 본 제29조'
    ]
  },
  { id:'30', num:'30', title:'Notices', cat:'일반조항',
    pts:[
      '모든 통지: 영어, 서면으로 ① 직접 전달 ② 우편 ③ 상업용 택배 ④ 전자 팩시밀리',
      'Carhartt 통지 수신처: 5750 Mercury Drive, Dearborn, Michigan 48126 USA',
      'Attn: President (사본: Director of Legal Affairs)'
    ]
  },
  { id:'31', num:'31', title:'Equal Employment Opportunity', cat:'일반조항',
    pts:[
      '41 CFR Chapter 60 기반 EEO 조항 PO에 통합 적용',
      'PO 수락 = 차별 없는 고용 관행 준수 인증'
    ]
  },
  { id:'32', num:'32', title:'Prevailing Language', cat:'일반조항',
    pts:[
      '본 T&C는 영어로 작성 — 영어본이 준거 언어'
    ]
  },

  // ── 부록 ──
  { id:'A', num:'Exhibit A', title:'최소 보험 요건 (Insurance Requirements)', cat:'법적의무·안전',
    pts:[
      '보험증서 발송처: Peter Paluzi, Carhartt, Inc., 5750 Mercury Drive, Dearborn, MI 48126',
      '① 산재보험 및 직업병 보험: Statutory Limit',
      '② 사용자 배상책임: $2,000,000 / 인',
      '③ 상업 종합배상책임: $3,000,000 / 사고 (Products·Completed Operations·하청 포함)',
      '④ 자동차 배상책임: 신체손해 $2,000,000/인, 재산손해 $2,000,000/사고, 또는 통합한도 $2,000,000',
      '⑤ 해당 시 E&O/전문직 배상책임: $3,000,000',
      '보험증서: 작업 착수 최소 7일 전 Carhartt에 제출 / 취소 시 10일 전 통보',
      'Umbrella/초과 배상책임 보험: 개별 보험이 최소 한도 미달 시 필수',
      '모든 보험에 Carhartt Inc. 및 계열사·피양도인을 추가 피보험자(ISO CG2026)로 지정 + 대위권 포기'
    ]
  }
];
