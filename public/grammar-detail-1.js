/* Giải thích chi tiết ngữ pháp – phần 1 (sơ cấp 1).
   k: cách kết hợp · u: khi nào dùng · w: lưu ý, dễ nhầm · x: ví dụ [tiếng Hàn, tiếng Việt] */
window.GRAMMAR_DETAIL = Object.assign(window.GRAMMAR_DETAIL || {}, {
"이에요/예요": {
  k: "Gắn sau danh từ. Danh từ kết thúc bằng phụ âm (có patchim) + 이에요; kết thúc bằng nguyên âm + 예요. Câu hỏi giữ nguyên, chỉ lên giọng: 이에요? / 예요?",
  u: "Nói “A là B” trong giao tiếp hằng ngày, lịch sự nhưng thân mật: giới thiệu tên, nghề, quốc tịch, gọi tên đồ vật.",
  w: "Không dùng với động từ hay tính từ. Trong phát biểu, phỏng vấn hoặc văn viết trang trọng thì dùng 입니다. Đọc nối âm: 학생이에요 → [학생이에요], 책이에요 → [채기에요].",
  x: [["저는 베트남 사람이에요.", "Tôi là người Việt Nam."], ["이거는 제 가방이에요.", "Cái này là túi của tôi."], ["직업이 뭐예요?", "Nghề nghiệp của bạn là gì?"]]
},
"은/는": {
  k: "Gắn sau danh từ. Có patchim + 은; không patchim + 는. 저는, 이름은, 오늘은.",
  u: "Đánh dấu chủ đề câu (“còn về… thì”). Dùng để giới thiệu chủ đề, so sánh, đối chiếu hai đối tượng, hoặc nhấn mạnh điều đã biết.",
  w: "Dễ nhầm với 이/가. 은/는 nói về chủ đề hoặc đối chiếu (저는 커피를 좋아해요, 동생은 차를 좋아해요); 이/가 giới thiệu thông tin mới, trả lời câu hỏi “ai/cái gì” (누가 왔어요? → 친구가 왔어요).",
  x: [["저는 대학원생이에요.", "Tôi là học viên cao học."], ["오늘은 날씨가 좋아요.", "Hôm nay thì trời đẹp."], ["형은 키가 크고 저는 작아요.", "Anh tôi cao, còn tôi thì thấp."]]
},
"이/가 아니에요": {
  k: "Danh từ có patchim + 이 아니에요; không patchim + 가 아니에요. Trang trọng: 이/가 아닙니다.",
  u: "Phủ định của 이에요/예요: “không phải là…”.",
  w: "Không dùng 안 이에요. Muốn nói “không có” thì dùng 없어요, không dùng 아니에요.",
  x: [["저는 한국 사람이 아니에요.", "Tôi không phải người Hàn."], ["이건 제 우산이 아니에요.", "Đây không phải ô của tôi."], ["오늘은 일요일이 아니에요.", "Hôm nay không phải Chủ nhật."]]
},
"이/가 있어요/없어요": {
  k: "Danh từ + 이/가 + 있어요 (có, ở) / 없어요 (không có). Vị trí: Nơi chốn + 에 + Danh từ + 이/가 있어요.",
  u: "Nói sở hữu (“tôi có…”) hoặc sự tồn tại, vị trí (“…ở…”).",
  w: "Hai cấu trúc hay gặp: 책이 책상 위에 있어요 (cuốn sách ở trên bàn) và 책상 위에 책이 있어요 (trên bàn có cuốn sách). Kính ngữ chỉ người: 계세요.",
  x: [["저는 동생이 있어요.", "Tôi có em."], ["오늘은 시간이 없어요.", "Hôm nay tôi không có thời gian."], ["은행 옆에 편의점이 있어요.", "Bên cạnh ngân hàng có cửa hàng tiện lợi."]]
},
"아요/어요": {
  k: "Gốc động từ/tính từ có nguyên âm cuối ㅏ, ㅗ + 아요 (가다 → 가요, 보다 → 봐요); nguyên âm khác + 어요 (먹다 → 먹어요, 마시다 → 마셔요); 하다 → 해요.",
  u: "Đuôi câu phổ biến nhất trong hội thoại: lịch sự, thân mật. Dùng cho câu kể, câu hỏi, đề nghị, mệnh lệnh nhẹ tùy ngữ điệu.",
  w: "Rút gọn nguyên âm: 오다 → 와요, 배우다 → 배워요, 기다리다 → 기다려요, 되다 → 돼요. Gốc kết thúc bằng ㅏ/ㅓ thì lược bớt: 가 + 아요 → 가요.",
  x: [["매일 아침을 먹어요.", "Mỗi sáng tôi ăn sáng."], ["지금 뭐 해요?", "Bây giờ bạn làm gì?"], ["같이 가요.", "Cùng đi nhé."]]
},
"에 가다/오다 · 에서": {
  k: "Nơi chốn + 에 + 가다/오다/다니다 (đi đến, đến). Nơi chốn + 에서 + động từ hành động (làm gì ở đâu).",
  u: "에 chỉ đích đến hoặc nơi tồn tại (있다/없다/살다). 에서 chỉ nơi diễn ra hành động (공부하다, 일하다, 먹다…). 에서 còn có nghĩa “từ” (nơi xuất phát).",
  w: "Lỗi phổ biến của người Việt: 도서관에 공부해요 là sai, phải là 도서관에서 공부해요. Với 살다 dùng được cả hai: 서울에 살아요 / 서울에서 살아요.",
  x: [["주말에 시장에 가요.", "Cuối tuần tôi đi chợ."], ["식당에서 일해요.", "Tôi làm việc ở nhà hàng."], ["베트남에서 왔어요.", "Tôi đến từ Việt Nam."]]
},
"안 / 지 않다": {
  k: "안 + động từ/tính từ (안 가요, 안 바빠요). Gốc + 지 않아요 (가지 않아요). Với 명사+하다: 공부 안 해요 (đặt 안 trước 하다).",
  u: "Phủ định ý chí hoặc sự thật: “không làm”, “không…”. 안 dùng nhiều trong văn nói; 지 않다 trang trọng hơn và dùng nhiều trong văn viết.",
  w: "Sai: 안 공부해요 → đúng: 공부 안 해요. Không dùng 안 với 있다/알다: dùng 없다, 모르다. Phân biệt với 못 (không thể).",
  x: [["오늘은 커피를 안 마셔요.", "Hôm nay tôi không uống cà phê."], ["별로 춥지 않아요.", "Trời không lạnh lắm."], ["주말에는 일 안 해요.", "Cuối tuần tôi không làm việc."]]
},
"았/었어요": {
  k: "Gốc có ㅏ, ㅗ + 았어요 (갔어요, 봤어요); nguyên âm khác + 었어요 (먹었어요, 마셨어요); 하다 → 했어요. Danh từ: 이었어요/였어요.",
  u: "Thì quá khứ: hành động đã xảy ra, trạng thái trong quá khứ.",
  w: "Cách chia giống 아요/어요, chỉ thêm ㅆ. Trang trọng: 았습니다/었습니다. Bất quy tắc theo cùng quy luật: 듣다 → 들었어요, 춥다 → 추웠어요.",
  x: [["어제 친구를 만났어요.", "Hôm qua tôi đã gặp bạn."], ["작년에 한국에 왔어요.", "Năm ngoái tôi đã đến Hàn Quốc."], ["어릴 때 선생님이었어요?", "Hồi trước bạn từng là giáo viên à?"]]
},
"고 싶다": {
  k: "Gốc động từ + 고 싶어요 (가고 싶어요, 먹고 싶어요). Phủ định: 고 싶지 않아요 / 안 -고 싶어요.",
  u: "Diễn tả mong muốn của người nói (câu kể) hoặc người nghe (câu hỏi).",
  w: "Với ngôi thứ ba phải dùng 고 싶어 하다 (동생이 가고 싶어 해요). Không gắn với danh từ: muốn có cái gì → 가 갖고 싶어요 / 이/가 필요해요.",
  x: [["파리에 가고 싶어요.", "Tôi muốn đi Paris."], ["뭐 먹고 싶어요?", "Bạn muốn ăn gì?"], ["오늘은 아무것도 하고 싶지 않아요.", "Hôm nay tôi chẳng muốn làm gì cả."]]
},
"(으)세요 · 지 마세요": {
  k: "Gốc có patchim + 으세요 (앉으세요); không patchim + 세요 (가세요). Cấm: gốc + 지 마세요 (가지 마세요).",
  u: "Yêu cầu, mời, khuyên một cách lịch sự: “hãy…”, “mời…”. 지 마세요: “đừng…”.",
  w: "Một số động từ có dạng kính ngữ riêng: 먹다 → 드세요, 자다 → 주무세요, 있다 → 계세요, 말하다 → 말씀하세요. ㄹ bị lược: 만들다 → 만드세요.",
  x: [["여기 앉으세요.", "Mời ngồi đây."], ["천천히 말씀해 주세요.", "Xin nói chậm giúp tôi."], ["걱정하지 마세요.", "Đừng lo."]]
},
"입니다/입니까": {
  k: "Danh từ + 입니다 (câu kể), 입니까? (câu hỏi). Động từ/tính từ: gốc có patchim + 습니다/습니까, không patchim + ㅂ니다/ㅂ니까.",
  u: "Văn phong trang trọng: phát biểu, thuyết trình, phỏng vấn xin việc, tin tức, nói với cấp trên hoặc khách hàng.",
  w: "TOPIK câu 51 (email, thông báo) thường dùng văn phong này. Khi đi phỏng vấn, mở đầu bằng 안녕하십니까? 저는 까오 비엣 아인입니다.",
  x: [["저는 베트남에서 온 아인입니다.", "Tôi là Anh, đến từ Việt Nam."], ["회의는 세 시에 시작합니다.", "Cuộc họp bắt đầu lúc 3 giờ."], ["질문 있습니까?", "Có câu hỏi nào không ạ?"]]
},
"이/가": {
  k: "Danh từ có patchim + 이, không patchim + 가. 저/나/누구 + 가 → 제가, 내가, 누가.",
  u: "Đánh dấu chủ ngữ, nhất là khi giới thiệu thông tin mới, trả lời câu hỏi “ai/cái gì”, hoặc với 있다/없다, 되다, 아니다, tính từ chỉ cảm giác.",
  w: "누가 왔어요? → 친구가 왔어요 (không nói 친구는). Trong mệnh đề phụ thường dùng 이/가: 제가 만든 음식.",
  x: [["날씨가 좋아요.", "Thời tiết đẹp."], ["누가 전화했어요?", "Ai đã gọi điện vậy?"], ["제가 할게요.", "Để tôi làm."]]
},
"도": {
  k: "Gắn sau danh từ, thay cho 이/가, 은/는, 을/를: 저도, 커피도. Gắn sau tiểu từ khác: 한국에도, 친구한테도.",
  u: "“Cũng”: thêm một đối tượng giống với điều đã nói.",
  w: "Không viết 저는도 hay 커피를도. Với phủ định mang nghĩa “cũng không / ngay cả… cũng không”: 아무도 없어요.",
  x: [["저도 학생이에요.", "Tôi cũng là sinh viên."], ["김치도 좋아해요.", "Tôi cũng thích kim chi."], ["주말에도 일해요.", "Cuối tuần tôi cũng làm việc."]]
},
"의": {
  k: "Danh từ 1 + 의 + Danh từ 2: “N2 của N1”. Đọc thường là [에]. Rút gọn: 저의 → 제, 나의 → 내, 너의 → 네.",
  u: "Chỉ sở hữu hoặc quan hệ.",
  w: "Trong văn nói thường bỏ 의: 친구 가방, 회사 동료. Câu ví dụ đọc: 친구의 [친구에].",
  x: [["친구의 생일이에요.", "Là sinh nhật của bạn tôi."], ["제 이름은 아인이에요.", "Tên tôi là Anh."], ["한국의 수도는 서울이에요.", "Thủ đô của Hàn Quốc là Seoul."]]
},
"와/과 · 하고 · (이)랑": {
  k: "와 (không patchim) / 과 (có patchim): văn viết. 하고: văn nói, mọi danh từ. 랑 (không patchim) / 이랑 (có patchim): văn nói thân mật.",
  u: "Nối hai danh từ (“và”) hoặc “cùng với ai” (thường đi với 같이/함께).",
  w: "Không dùng để nối hai câu hay hai động từ, khi đó dùng 고. Văn viết TOPIK dùng 와/과.",
  x: [["빵하고 우유를 샀어요.", "Tôi đã mua bánh mì và sữa."], ["친구랑 같이 영화를 봤어요.", "Tôi đã xem phim cùng bạn."], ["한국과 베트남은 가까운 나라입니다.", "Hàn Quốc và Việt Nam là hai nước gần gũi."]]
},
"에게/한테 · 께": {
  k: "Danh từ chỉ người/động vật + 에게 (văn viết) / 한테 (văn nói) / 께 (kính ngữ).",
  u: "“Cho, tới, với (ai)”: đi với 주다, 보내다, 전화하다, 말하다, 묻다, 가르치다…",
  w: "Với nơi chốn, sự vật dùng 에: 회사에 전화했어요 (gọi tới công ty). 께 đi với động từ kính ngữ: 선생님께 드렸어요.",
  x: [["친구에게 선물을 줬어요.", "Tôi đã tặng quà cho bạn."], ["엄마한테 전화했어요.", "Tôi đã gọi điện cho mẹ."], ["할머니께 편지를 드렸어요.", "Tôi đã gửi thư cho bà."]]
},
"에게서/한테서": {
  k: "Danh từ chỉ người + 에게서 (văn viết) / 한테서 (văn nói). Kính ngữ: 께.",
  u: "“Từ (ai)”: đi với 받다, 듣다, 배우다, 빌리다…",
  w: "Với nơi chốn dùng 에서: 회사에서 연락이 왔어요. Trong văn nói, 한테 cũng hay dùng thay 한테서: 친구한테 들었어요.",
  x: [["친구한테서 편지를 받았어요.", "Tôi nhận thư từ bạn."], ["선생님에게서 한국어를 배워요.", "Tôi học tiếng Hàn từ thầy cô."], ["그 소식을 동료한테서 들었어요.", "Tôi nghe tin đó từ đồng nghiệp."]]
},
"부터 ~까지": {
  k: "Thời gian + 부터 … Thời gian + 까지.",
  u: "“Từ… đến…” về thời gian. Có thể dùng riêng: 내일부터 (từ mai), 금요일까지 (đến thứ Sáu, hạn chót).",
  w: "Với nơi chốn dùng 에서 ~까지. 까지 còn có nghĩa “đến cả, ngay cả”: 주말까지 일해요.",
  x: [["아홉 시부터 여섯 시까지 일해요.", "Tôi làm việc từ 9 giờ đến 6 giờ."], ["시험은 내일부터예요.", "Kỳ thi bắt đầu từ ngày mai."], ["금요일까지 보고서를 내야 해요.", "Phải nộp báo cáo trước thứ Sáu."]]
},
"에서 ~까지": {
  k: "Nơi chốn + 에서 … Nơi chốn + 까지.",
  u: "“Từ (nơi)… đến (nơi)…”: hỏi đường, khoảng cách, thời gian di chuyển.",
  w: "Hay đi với 걸리다 (mất thời gian): 집에서 회사까지 얼마나 걸려요?",
  x: [["집에서 학교까지 멀어요.", "Từ nhà đến trường xa."], ["서울에서 부산까지 KTX로 세 시간쯤 걸려요.", "Từ Seoul đến Busan đi KTX mất khoảng 3 tiếng."], ["강남역에서 여기까지 걸어왔어요.", "Tôi đi bộ từ ga Gangnam đến đây."]]
},
"(으)로": {
  k: "Danh từ có patchim + 으로 (손으로, 현금으로); không patchim hoặc patchim ㄹ + 로 (버스로, 지하철로, 칼로).",
  u: "(1) Phương tiện, công cụ: “bằng”. (2) Hướng di chuyển: “về phía”. (3) Chọn lựa: 이걸로 주세요. (4) Thay đổi: 바꾸다/갈아타다 (으)로.",
  w: "Hướng: 에 nhấn đích đến, (으)로 nhấn hướng đi: 오른쪽으로 가세요. Patchim ㄹ chỉ thêm 로: 지하철로, 연필로.",
  x: [["버스로 회사에 가요.", "Tôi đi làm bằng xe buýt."], ["오른쪽으로 가세요.", "Hãy đi về bên phải."], ["이걸로 주세요.", "Cho tôi cái này."]]
},
"만": {
  k: "Gắn sau danh từ: 물만, 저만. Thay 이/가, 을/를; đi sau 에, 에서: 집에서만.",
  u: "“Chỉ”: giới hạn duy nhất một đối tượng.",
  w: "Phân biệt với 밖에 (“ngoài… ra không”) luôn đi với phủ định: 천 원만 있어요 = 천 원밖에 없어요.",
  x: [["물만 마셨어요.", "Tôi chỉ uống nước."], ["주말에만 운동해요.", "Tôi chỉ tập thể dục vào cuối tuần."], ["저만 몰랐어요.", "Chỉ mình tôi không biết."]]
},
"입니다 · 아요/어요 · 했어요": {
  k: "Ba mức đuôi câu: 합니다 (trang trọng) – 해요 (lịch sự thân mật) – 해 (thân mật, với bạn bè, người nhỏ tuổi).",
  u: "Chọn đuôi theo người nghe và hoàn cảnh: phỏng vấn, phát biểu → 합니다; đồng nghiệp, người lạ → 해요; bạn thân → 해 (반말).",
  w: "Người nước ngoài nên dùng 해요 làm mặc định. Dùng 반말 với người lớn tuổi hơn là bất lịch sự.",
  x: [["감사합니다. / 고마워요. / 고마워.", "Cảm ơn (trang trọng / lịch sự / thân mật)."], ["내일 회의에 참석합니다.", "Ngày mai tôi tham dự cuộc họp."], ["어제 뭐 했어요?", "Hôm qua bạn đã làm gì?"]]
},
"고 있다": {
  k: "Gốc động từ + 고 있어요. Kính ngữ: 고 계세요. Quá khứ: 고 있었어요.",
  u: "Hành động đang diễn ra (đang làm) hoặc hành động lặp lại kéo dài một thời gian (dạo này đang…).",
  w: "Với động từ mặc, mang (입다, 신다, 쓰다, 끼다) 고 있다 chỉ trạng thái đang mặc. Phân biệt với 아/어 있다 (trạng thái kết quả): 앉아 있어요.",
  x: [["지금 공부하고 있어요.", "Bây giờ tôi đang học."], ["요즘 한국어를 배우고 있어요.", "Dạo này tôi đang học tiếng Hàn."], ["아버지는 신문을 읽고 계세요.", "Bố đang đọc báo."]]
},
"(으)ㄹ 거예요": {
  k: "Gốc có patchim + 을 거예요 (먹을 거예요); không patchim + ㄹ 거예요 (갈 거예요); ㄹ giữ nguyên (만들 거예요).",
  u: "(1) Dự định, kế hoạch tương lai của người nói. (2) Phỏng đoán: “chắc là…”.",
  w: "Phát âm 갈 거예요 → [갈 꺼예요]. Hỏi kế hoạch người khác: 주말에 뭐 할 거예요?",
  x: [["주말에 집에서 쉴 거예요.", "Cuối tuần tôi sẽ nghỉ ở nhà."], ["내일은 비가 올 거예요.", "Ngày mai chắc trời sẽ mưa."], ["언제 고향에 갈 거예요?", "Khi nào bạn sẽ về quê?"]]
},
"겠": {
  k: "Gốc động từ/tính từ + 겠어요 / 겠습니다.",
  u: "(1) Ý chí, quyết tâm của người nói (trang trọng). (2) Phỏng đoán dựa trên tình huống trước mắt. (3) Các câu cố định lịch sự: 알겠습니다, 모르겠어요, 잘 먹겠습니다.",
  w: "Phỏng đoán bằng 겠 thường dựa vào điều thấy ngay: 맛있겠어요! (trông ngon quá). (으)ㄹ 거예요 dựa vào suy luận chung hơn.",
  x: [["열심히 하겠습니다.", "Tôi sẽ cố gắng hết sức."], ["와, 맛있겠어요!", "Ôi, trông ngon quá!"], ["잘 모르겠어요.", "Tôi không rõ lắm."]]
},
"(으)ㅂ시다": {
  k: "Gốc có patchim + 읍시다 (먹읍시다); không patchim + ㅂ시다 (갑시다).",
  u: "Rủ rê, đề nghị cùng làm: “chúng ta hãy…”.",
  w: "Không dùng với người lớn tuổi hoặc cấp trên (nghe như ra lệnh). Thay bằng (으)시지요 hoặc (으)ㄹ까요?",
  x: [["같이 점심 먹읍시다.", "Chúng ta cùng ăn trưa nhé."], ["오늘은 여기까지 합시다.", "Hôm nay dừng ở đây nhé."], ["조금 쉽시다.", "Nghỉ một chút đi."]]
},
"지만": {
  k: "Gốc động từ/tính từ + 지만. Danh từ: 이지만/지만. Quá khứ: 았/었지만.",
  u: "“Nhưng”: nối hai vế trái ngược.",
  w: "Hai câu riêng thì dùng 하지만 ở đầu câu sau. TOPIK I đọc thường hỏi chọn từ nối 지만 / 아서 / 고.",
  x: [["한국어는 어렵지만 재미있어요.", "Tiếng Hàn khó nhưng thú vị."], ["비싸지만 맛있어요.", "Đắt nhưng ngon."], ["어제는 바빴지만 오늘은 한가해요.", "Hôm qua bận nhưng hôm nay rảnh."]]
},
"못": {
  k: "못 + động từ (못 가요). Gốc + 지 못해요 (가지 못해요). Với N+하다: 운전 못 해요.",
  u: "Không thể làm (do năng lực hoặc hoàn cảnh), khác với 안 (không muốn làm).",
  w: "못 không dùng với tính từ. Phát âm: 못 해요 → [모태요], 못 먹어요 → [몬머거요]. TOPIK nghe hay dùng để giải thích lý do từ chối.",
  x: [["수영을 못 해요.", "Tôi không biết bơi."], ["어제 바빠서 숙제를 못 했어요.", "Hôm qua bận nên tôi không làm được bài tập."], ["매운 음식은 못 먹어요.", "Tôi không ăn được đồ cay."]]
},
"(으)러 가다/오다": {
  k: "Gốc có patchim + 으러 (먹으러); không patchim hoặc ㄹ + 러 (보러, 놀러). Chỉ đi với 가다, 오다, 다니다 và các từ di chuyển.",
  u: "Đi/đến để làm gì (mục đích của việc di chuyển).",
  w: "Mục đích chung (không đi kèm di chuyển) dùng (으)려고. Không dùng: 공부하러 열심히 해요 (sai).",
  x: [["밥 먹으러 가요.", "Tôi đi ăn cơm."], ["친구가 놀러 왔어요.", "Bạn tôi đến chơi."], ["한국에 공부하러 왔어요.", "Tôi đến Hàn Quốc để học."]]
},
"ㅂ 불규칙": {
  k: "Gốc kết thúc bằng ㅂ, gặp nguyên âm thì ㅂ → 우: 덥다 → 더워요, 쉽다 → 쉬워요, 춥다 → 추운. Riêng 돕다, 곱다 → 도와요, 고와요.",
  u: "Áp dụng phần lớn tính từ cảm giác: 맵다, 덥다, 춥다, 어렵다, 무겁다, 가볍다, 귀엽다…",
  w: "Ngoại lệ chia bình thường: 입다 → 입어요, 좁다 → 좁아요, 잡다 → 잡아요.",
  x: [["김치가 매워요.", "Kim chi cay."], ["오늘 너무 추워요.", "Hôm nay lạnh quá."], ["친구를 도와줬어요.", "Tôi đã giúp bạn."]]
},
"ㄷ 불규칙": {
  k: "Gốc kết thúc bằng ㄷ, gặp nguyên âm thì ㄷ → ㄹ: 듣다 → 들어요, 걷다 → 걸어요, 묻다 (hỏi) → 물어요.",
  u: "Áp dụng với một số động từ: 듣다, 걷다, 묻다, 싣다, 깨닫다.",
  w: "Ngoại lệ chia bình thường: 닫다 → 닫아요, 받다 → 받아요, 믿다 → 믿어요.",
  x: [["음악을 들어요.", "Tôi nghe nhạc."], ["매일 삼십 분 걸어요.", "Mỗi ngày tôi đi bộ 30 phút."], ["길을 물어봤어요.", "Tôi đã hỏi đường."]]
},
"ㄹ 탈락": {
  k: "Gốc kết thúc bằng ㄹ, gặp ㄴ, ㅂ, ㅅ thì ㄹ bị lược: 살다 → 사세요, 삽니다, 사는; 만들다 → 만드는, 만드세요. Không thêm 으: 만들 거예요, 만들면.",
  u: "Mọi động từ/tính từ gốc kết thúc bằng ㄹ: 알다, 놀다, 팔다, 열다, 길다, 멀다…",
  w: "Mẹo “ㄴ, ㅂ, ㅅ rơi ㄹ”. Định ngữ hiện tại: 아는 사람 (người quen), 먼 곳 (nơi xa).",
  x: [["어디에 사세요?", "Bạn sống ở đâu?"], ["그 사람을 아는 사람이 없어요.", "Không ai biết người đó."], ["집이 멀어요.", "Nhà xa."]]
},
"으 탈락": {
  k: "Gốc kết thúc bằng nguyên âm ㅡ, gặp 아/어 thì ㅡ biến mất. Nguyên âm trước ㅡ là ㅏ/ㅗ → 아: 바쁘다 → 바빠요; còn lại → 어: 예쁘다 → 예뻐요. Gốc một âm tiết → 어: 쓰다 → 써요, 크다 → 커요.",
  u: "바쁘다, 아프다, 기쁘다, 슬프다, 예쁘다, 쓰다, 크다, 끄다, 고프다…",
  w: "Khác với 르 불규칙 (모르다 → 몰라요).",
  x: [["요즘 너무 바빠요.", "Dạo này bận quá."], ["머리가 아파요.", "Tôi đau đầu."], ["불을 껐어요.", "Tôi đã tắt đèn."]]
},
"르 불규칙": {
  k: "Gốc kết thúc bằng 르, gặp 아/어 thì ㅡ biến mất và thêm ㄹ: 모르다 → 몰라요, 빠르다 → 빨라요, 부르다 → 불러요, 다르다 → 달라요.",
  u: "모르다, 빠르다, 부르다, 다르다, 고르다, 자르다, 기르다, 마르다…",
  w: "Ngoại lệ: 따르다 → 따라요, 치르다 → 치러요 (theo 으 탈락).",
  x: [["길을 몰라요.", "Tôi không biết đường."], ["지하철이 버스보다 빨라요.", "Tàu điện nhanh hơn xe buýt."], ["노래를 불렀어요.", "Tôi đã hát."]]
}
});
