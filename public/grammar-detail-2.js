/* Giải thích chi tiết ngữ pháp – phần 2 (sơ cấp 2). */
window.GRAMMAR_DETAIL = Object.assign(window.GRAMMAR_DETAIL || {}, {
"아서/어서": {
  k: "Gốc có ㅏ, ㅗ + 아서; nguyên âm khác + 어서; 하다 → 해서. Danh từ: 이라서/라서 (văn nói) hoặc 이어서/여서.",
  u: "(1) Nguyên nhân – kết quả: “vì… nên…”. (2) Trình tự gắn liền: làm A rồi làm B ở chính A đó (가서 만나다, 만들어서 먹다).",
  w: "Hai lỗi TOPIK hay bẫy: không gắn 았/었 trước 아서 (늦었어서 ✗ → 늦어서 ✓); vế sau không được là mệnh lệnh hay rủ rê (비가 와서 우산을 가져가세요 ✗ → 비가 오니까…). Lời xin lỗi, cảm ơn luôn dùng 아서: 늦어서 죄송합니다.",
  x: [["비가 와서 집에 있었어요.", "Vì trời mưa nên tôi đã ở nhà."], ["늦어서 죄송합니다.", "Xin lỗi vì đã đến muộn."], ["친구를 만나서 같이 밥을 먹었어요.", "Tôi gặp bạn rồi cùng ăn cơm."]]
},
"(으)니까": {
  k: "Gốc có patchim + 으니까 (먹으니까); không patchim hoặc ㄹ + 니까 (가니까, 머니까). Quá khứ: 았/었으니까. Danh từ: 이니까/니까.",
  u: "(1) Lý do, nhất là khi vế sau là đề nghị, mệnh lệnh, rủ rê. (2) Phát hiện sau khi làm gì: “khi… thì thấy…”.",
  w: "Khác 아서/어서: (으)니까 nhấn lý do chủ quan, dùng được với 았/었 và mệnh lệnh. Không dùng (으)니까 để xin lỗi, cảm ơn (늦으니까 죄송해요 ✗).",
  x: [["시간이 없으니까 택시를 탑시다.", "Không có thời gian nên đi taxi đi."], ["추우니까 코트를 입으세요.", "Trời lạnh, hãy mặc áo khoác."], ["집에 가니까 아무도 없었어요.", "Về đến nhà thì thấy không có ai."]]
},
"(으)려고 하다": {
  k: "Gốc có patchim + 으려고 하다 (먹으려고 해요); không patchim hoặc ㄹ + 려고 하다 (가려고 해요, 만들려고 해요).",
  u: "Dự định, ý định làm gì (chưa chắc chắn bằng (으)ㄹ 거예요). Dạng (으)려고 đứng giữa câu: “để…” (mục đích).",
  w: "(으)려고 không đi với mệnh lệnh/rủ rê ở vế sau. Với mục đích kèm di chuyển, dùng (으)러 가다 tự nhiên hơn.",
  x: [["주말에 영화를 보려고 해요.", "Cuối tuần tôi định đi xem phim."], ["한국 회사에 취직하려고 한국어를 공부해요.", "Tôi học tiếng Hàn để xin việc ở công ty Hàn."], ["내일부터 운동하려고 해요.", "Từ mai tôi định tập thể dục."]]
},
"는데": {
  k: "Động từ, 있다/없다 + 는데 (가는데, 맛있는데). Tính từ có patchim + 은데 (작은데), không patchim + ㄴ데 (바쁜데). Danh từ + 인데. Quá khứ: 았/었는데.",
  u: "(1) Đưa bối cảnh trước khi nói điều chính. (2) Đối lập nhẹ: “… nhưng mà”. (3) Đứng cuối câu (는데요) để nói mềm, chờ phản hồi.",
  w: "Rất hay dùng trong hội thoại tự nhiên. Chia sai dạng tính từ/động từ là lỗi phổ biến: 바쁘는데 ✗ → 바쁜데 ✓.",
  x: [["날씨가 추운데 창문을 닫을까요?", "Trời lạnh, mình đóng cửa sổ nhé?"], ["이 식당은 맛있는데 좀 비싸요.", "Nhà hàng này ngon nhưng hơi đắt."], ["내일 시간 있는데 같이 갈래요?", "Mai tôi rảnh, đi cùng không?"]]
},
"(으)ㄹ 때": {
  k: "Gốc có patchim + 을 때 (먹을 때); không patchim + ㄹ 때 (갈 때); ㄹ giữ nguyên (만들 때). Quá khứ: 았/었을 때. Danh từ + 때 (방학 때).",
  u: "“Khi…, lúc…”.",
  w: "Hoàn tất trước rồi mới tới thời điểm: 한국에 왔을 때 (khi đã đến Hàn). Không dùng 때 với 오늘, 어제: dùng 에.",
  x: [["한국에 처음 왔을 때 많이 힘들었어요.", "Khi mới đến Hàn, tôi đã rất vất vả."], ["밥을 먹을 때 휴대폰을 보지 마세요.", "Đừng xem điện thoại khi ăn."], ["시간이 있을 때 연락 주세요.", "Khi rảnh hãy liên lạc với tôi."]]
},
"(으)ㄹ 수 있다/없다": {
  k: "Gốc có patchim + 을 수 있다 (먹을 수 있다); không patchim + ㄹ 수 있다 (갈 수 있다).",
  u: "Khả năng hoặc khả năng xảy ra: “có thể / không thể”.",
  w: "Năng lực học được (biết cách) có thể dùng (으)ㄹ 줄 알다. 못 + động từ ngắn gọn hơn 을 수 없다 trong văn nói.",
  x: [["저는 한국어를 할 수 있어요.", "Tôi có thể nói tiếng Hàn."], ["내일은 갈 수 없어요.", "Ngày mai tôi không đi được."], ["누구나 실수할 수 있어요.", "Ai cũng có thể mắc lỗi."]]
},
"(으)ㄹ까요? · (으)ㄹ게요": {
  k: "Gốc có patchim + 을까요/을게요; không patchim hoặc ㄹ + ㄹ까요/ㄹ게요 (갈까요, 만들까요, 할게요).",
  u: "(으)ㄹ까요?: rủ rê (“mình… nhé?”), hỏi ý kiến (“tôi… nhé?”), phỏng đoán (“liệu…?”). (으)ㄹ게요: hứa hẹn, báo cho người nghe biết ý định có quan tâm đến họ.",
  w: "(으)ㄹ게요 chỉ dùng ngôi thứ nhất, không dùng câu hỏi. Phát âm: 할게요 → [할께요].",
  x: [["같이 점심 먹을까요?", "Mình cùng ăn trưa nhé?"], ["창문을 열까요?", "Tôi mở cửa sổ nhé?"], ["내일 다시 전화할게요.", "Mai tôi sẽ gọi lại."]]
},
"아야/어야 하다": {
  k: "Gốc ㅏ, ㅗ + 아야 하다; nguyên âm khác + 어야 하다; 하다 → 해야 하다. Có thể thay 하다 bằng 되다: 가야 돼요.",
  u: "Nghĩa vụ, sự cần thiết: “phải…”.",
  w: "Phủ định “không cần phải” là 지 않아도 되다, không phải 안 해야 해요. Văn nói rất hay dùng 아/어야 돼요.",
  x: [["내일까지 숙제를 내야 해요.", "Phải nộp bài tập trước ngày mai."], ["외국인등록증을 가져가야 돼요.", "Phải mang thẻ người nước ngoài."], ["일찍 자야 해요.", "Phải ngủ sớm."]]
},
"아/어 주다 · 아/어 드리다": {
  k: "Gốc + 아/어 주다 (도와주다, 사 주다). Kính ngữ người nhận: 아/어 드리다. Nhờ vả: 아/어 주세요 / 아/어 주시겠어요?",
  u: "Làm việc gì cho người khác; nhờ ai làm giúp mình.",
  w: "Nhờ lịch sự hơn: 좀 + 아/어 주시겠어요? Làm cho người trên dùng 드리다: 할머니께 길을 알려 드렸어요.",
  x: [["사진 좀 찍어 주세요.", "Chụp giúp tôi tấm ảnh."], ["친구가 저녁을 사 줬어요.", "Bạn đã mời tôi ăn tối."], ["제가 도와 드릴게요.", "Để tôi giúp ạ."]]
},
"아/어 보다": {
  k: "Gốc + 아/어 보다. Quá khứ: 아/어 봤어요 (đã từng thử). Rủ: 아/어 보세요.",
  u: "Thử làm gì; nói về trải nghiệm đã từng làm; khuyên ai thử.",
  w: "보다 + 아/어 보다 rút gọn: 봐 보세요 → thường nói 보세요. 아/어 봤어요 gần nghĩa với (으)ㄴ 적이 있다.",
  x: [["한복을 입어 봤어요.", "Tôi đã mặc thử hanbok."], ["이 음식 한번 먹어 보세요.", "Hãy ăn thử món này."], ["제주도에 가 봤어요?", "Bạn đã đi Jeju chưa?"]]
},
"(으)면": {
  k: "Gốc có patchim + 으면 (먹으면); không patchim hoặc ㄹ + 면 (가면, 만들면). Danh từ + (이)면.",
  u: "Điều kiện, giả định: “nếu…”, “khi…” (thói quen).",
  w: "Đi với mệnh lệnh, rủ rê được. Câu giả định không thật trong quá khứ dùng 았/었으면.",
  x: [["시간이 있으면 만나요.", "Nếu có thời gian thì gặp nhau nhé."], ["봄이 되면 꽃이 피어요.", "Khi xuân đến hoa nở."], ["모르면 물어보세요.", "Nếu không biết thì hãy hỏi."]]
},
"기 전에": {
  k: "Gốc động từ + 기 전에 (자기 전에). Danh từ + 전에 (식사 전에, 일주일 전에).",
  u: "“Trước khi…”.",
  w: "Không gắn thì quá khứ vào 기: 가기 전에, không 갔기 전에. Thì của câu thể hiện ở vế sau.",
  x: [["자기 전에 이를 닦아요.", "Đánh răng trước khi ngủ."], ["한국에 오기 전에 한국어를 조금 배웠어요.", "Trước khi đến Hàn, tôi đã học một chút tiếng Hàn."], ["수업 전에 단어를 외워요.", "Học thuộc từ trước giờ học."]]
},
"(으)ㄴ 후에": {
  k: "Gốc động từ có patchim + 은 후에 (먹은 후에); không patchim + ㄴ 후에 (간 후에); ㄹ lược (만든 후에). Danh từ + 후에. Có thể thay 후 bằng 다음.",
  u: "“Sau khi…”.",
  w: "Dùng định ngữ quá khứ (은/ㄴ), không dùng 는 후에.",
  x: [["밥을 먹은 후에 커피를 마셔요.", "Uống cà phê sau khi ăn cơm."], ["졸업한 후에 한국 회사에서 일하고 싶어요.", "Sau khi tốt nghiệp, tôi muốn làm ở công ty Hàn."], ["수업 후에 만나요.", "Gặp sau giờ học nhé."]]
},
"고 나서": {
  k: "Gốc động từ + 고 나서.",
  u: "Làm xong hẳn A rồi mới làm B: nhấn mạnh sự hoàn tất.",
  w: "Gần nghĩa (으)ㄴ 후에. Không dùng với động từ di chuyển như 가다, 오다 (dùng 아/어서: 학교에 가서).",
  x: [["숙제를 하고 나서 놀아요.", "Làm bài tập xong rồi chơi."], ["밥을 먹고 나서 약을 드세요.", "Ăn cơm xong rồi uống thuốc."], ["회의가 끝나고 나서 연락할게요.", "Họp xong tôi sẽ liên lạc."]]
},
"(으)면서": {
  k: "Gốc có patchim + 으면서 (먹으면서); không patchim hoặc ㄹ + 면서 (보면서, 만들면서).",
  u: "Hai hành động cùng lúc của cùng một người: “vừa… vừa…”.",
  w: "Chủ ngữ hai vế phải giống nhau. Còn dùng nghĩa đối lập: 알면서 모른 척해요 (biết mà giả vờ không biết).",
  x: [["음악을 들으면서 공부해요.", "Vừa nghe nhạc vừa học."], ["일하면서 대학원에 다녀요.", "Vừa đi làm vừa học cao học."], ["밥 먹으면서 이야기해요.", "Vừa ăn vừa nói chuyện."]]
},
"네요": {
  k: "Gốc + 네요 (좋네요, 맛있네요). ㄹ lược: 머네요. Danh từ + (이)네요. Quá khứ: 았/었네요.",
  u: "Cảm thán về điều vừa thấy, vừa biết: “… quá nhỉ”, “thì ra…”.",
  w: "Không dùng để nói điều mình đã biết từ trước. Đây là cách phản ứng tự nhiên rất hay gặp trong phần nghe.",
  x: [["날씨가 정말 좋네요!", "Thời tiết đẹp thật đấy!"], ["한국어를 잘하시네요.", "Bạn nói tiếng Hàn giỏi quá."], ["벌써 열두 시네요.", "Đã 12 giờ rồi nhỉ."]]
},
"지요(죠)": {
  k: "Gốc + 지요, văn nói rút thành 죠. Danh từ + (이)지요.",
  u: "Xác nhận điều người nói nghĩ người nghe cũng biết: “… đúng không?”, “… chứ”.",
  w: "Câu hỏi có từ để hỏi dùng 죠 làm nhẹ câu: 이름이 뭐죠?",
  x: [["한국 사람이지요?", "Bạn là người Hàn phải không?"], ["오늘 덥죠?", "Hôm nay nóng nhỉ?"], ["물론이죠.", "Tất nhiên rồi."]]
},
"(으)ㄴ/는/(으)ㄹ + danh từ": {
  k: "Động từ: quá khứ (으)ㄴ (본), hiện tại 는 (보는), tương lai (으)ㄹ (볼). Tính từ hiện tại: (으)ㄴ (작은, 큰). 있다/없다: 는 (맛있는). Danh từ: 인.",
  u: "Biến động từ, tính từ thành định ngữ bổ nghĩa cho danh từ, giống “mà” hay “đã/đang/sẽ” trong tiếng Việt.",
  w: "Xuất hiện ở hầu hết câu đọc TOPIK. Dễ sai: 맛있은 ✗ → 맛있는 ✓; 바쁘는 ✗ → 바쁜 ✓. ㄹ lược: 사는 곳, 만든 음식.",
  x: [["어제 본 영화가 재미있었어요.", "Bộ phim tôi xem hôm qua hay lắm."], ["제가 좋아하는 음식은 김치찌개예요.", "Món tôi thích là canh kim chi."], ["내일 할 일이 많아요.", "Ngày mai có nhiều việc phải làm."]]
},
"(으)시": {
  k: "Gốc có patchim + 으시 (읽으세요, 읽으셨어요); không patchim + 시 (가세요, 가셨어요).",
  u: "Kính ngữ chủ thể: tôn trọng người làm hành động (người lớn tuổi, cấp trên, khách).",
  w: "Không dùng cho bản thân. Từ kính ngữ riêng: 드시다, 주무시다, 계시다, 말씀하시다, 연세, 성함, 댁.",
  x: [["아버지께서 신문을 읽으세요.", "Bố đang đọc báo."], ["사장님은 회의 중이세요.", "Giám đốc đang họp."], ["어디 가세요?", "Anh/chị đi đâu ạ?"]]
},
"께서 · 께": {
  k: "께서: thay 이/가 (kính ngữ chủ ngữ). 께서는: thay 은/는. 께: thay 에게/한테.",
  u: "Dùng khi chủ ngữ hoặc người nhận là người cần tôn trọng.",
  w: "Đi cùng (으)시 ở vị ngữ: 할머니께서 주무세요. Trong văn nói hằng ngày nhiều người vẫn dùng 이/가 kèm (으)시.",
  x: [["선생님께서 말씀하셨어요.", "Thầy đã nói."], ["부모님께 전화를 드렸어요.", "Tôi đã gọi cho bố mẹ."], ["할아버지께서는 건강하세요.", "Ông vẫn khỏe."]]
},
"아도/어도 되다": {
  k: "Gốc ㅏ, ㅗ + 아도 되다; nguyên âm khác + 어도 되다; 하다 → 해도 되다.",
  u: "Xin phép, cho phép: “… được không?”, “… cũng được”.",
  w: "Trả lời phủ định bằng (으)면 안 되다. Câu hỏi xin phép lịch sự: 들어가도 될까요?",
  x: [["여기 앉아도 돼요?", "Tôi ngồi đây được không?"], ["사진을 찍어도 됩니까?", "Chụp ảnh được không ạ?"], ["내일 와도 괜찮아요.", "Mai đến cũng được."]]
},
"(으)면 안 되다": {
  k: "Gốc có patchim + 으면 안 되다; không patchim hoặc ㄹ + 면 안 되다.",
  u: "Cấm đoán, không được phép.",
  w: "TOPIK đọc hay ra biển báo, quy định. Đừng nhầm với 지 않으면 안 되다 (bắt buộc phải).",
  x: [["여기서 담배를 피우면 안 돼요.", "Không được hút thuốc ở đây."], ["수업 시간에 휴대폰을 쓰면 안 돼요.", "Không được dùng điện thoại trong giờ học."], ["늦으면 안 됩니다.", "Không được đến muộn."]]
},
"지 않아도 되다": {
  k: "Gốc + 지 않아도 되다. Văn nói: 안 + động từ + 아/어도 되다 (안 가도 돼요).",
  u: "Không cần, không bắt buộc phải làm.",
  w: "Là phủ định của 아/어야 하다.",
  x: [["내일은 오지 않아도 돼요.", "Mai không cần đến cũng được."], ["예약 안 해도 돼요.", "Không cần đặt trước."], ["걱정하지 않아도 돼요.", "Không cần lo đâu."]]
},
"(으)ㄴ 지 ~ 되다": {
  k: "Gốc động từ có patchim + 은 지; không patchim + ㄴ 지; ㄹ lược (산 지). + khoảng thời gian + 되다/지나다.",
  u: "Đã bao lâu kể từ khi làm gì.",
  w: "지 viết cách. Không nhầm với (으)ㄴ지 (có biết hay không) viết liền.",
  x: [["한국에 온 지 일 년 됐어요.", "Tôi đến Hàn được một năm rồi."], ["한국어를 배운 지 얼마나 됐어요?", "Bạn học tiếng Hàn được bao lâu rồi?"], ["밥 먹은 지 한 시간 지났어요.", "Đã một tiếng kể từ khi ăn cơm."]]
},
"게": {
  k: "Gốc tính từ + 게 (맛있게, 예쁘게, 빠르게).",
  u: "Biến tính từ thành trạng từ: “một cách…”.",
  w: "Một số trạng từ có sẵn: 빨리, 많이, 일찍. Kết hợp 게 하다 (làm cho), 게 되다 (trở nên) ở cấp cao hơn.",
  x: [["맛있게 드세요.", "Chúc ngon miệng."], ["좀 크게 말해 주세요.", "Nói to hơn một chút giúp tôi."], ["재미있게 놀았어요.", "Tôi đã chơi rất vui."]]
},
"아/어지다": {
  k: "Gốc tính từ ㅏ, ㅗ + 아지다; nguyên âm khác + 어지다; 하다 → 해지다.",
  u: "Sự thay đổi trạng thái: “trở nên…”.",
  w: "Dùng với tính từ. Với động từ thì dùng 게 되다.",
  x: [["날씨가 따뜻해졌어요.", "Thời tiết đã ấm lên."], ["한국어 실력이 좋아졌어요.", "Trình độ tiếng Hàn đã tốt lên."], ["요즘 물가가 비싸졌어요.", "Dạo này giá cả đắt lên."]]
},
"기로 하다": {
  k: "Gốc động từ + 기로 하다 (thường dùng ở quá khứ: 기로 했어요).",
  u: "Quyết định, hẹn với ai, hứa với bản thân.",
  w: "Hay nghe trong TOPIK: 만나기로 했어요 = đã hẹn gặp.",
  x: [["내일 만나기로 했어요.", "Chúng tôi đã hẹn gặp ngày mai."], ["올해부터 매일 운동하기로 했어요.", "Tôi đã quyết định tập thể dục mỗi ngày từ năm nay."], ["다음 달에 이사하기로 했어요.", "Tôi đã quyết định chuyển nhà tháng sau."]]
},
"(으)ㄹ래요": {
  k: "Gốc có patchim + 을래요; không patchim hoặc ㄹ + ㄹ래요.",
  u: "Hỏi hoặc nói ý muốn, lựa chọn của bản thân một cách thân mật.",
  w: "Không dùng với người trên. Lịch sự hơn: (으)실래요?",
  x: [["뭐 먹을래요?", "Bạn muốn ăn gì?"], ["저는 커피 마실래요.", "Tôi uống cà phê."], ["같이 영화 보실래요?", "Anh/chị xem phim cùng không ạ?"]]
},
"거나": {
  k: "Gốc động từ/tính từ + 거나. Danh từ dùng (이)나.",
  u: "“Hoặc”: liệt kê lựa chọn giữa các hành động, trạng thái.",
  w: "거나 하다 ở cuối: 주말에 책을 읽거나 해요.",
  x: [["주말에 책을 읽거나 영화를 봐요.", "Cuối tuần tôi đọc sách hoặc xem phim."], ["피곤하거나 아프면 쉬세요.", "Mệt hoặc ốm thì hãy nghỉ."], ["전화하거나 문자 주세요.", "Gọi điện hoặc nhắn tin cho tôi."]]
},
"(이)나": {
  k: "Danh từ có patchim + 이나, không patchim + 나.",
  u: "(1) “Hoặc” giữa danh từ. (2) Nhấn mạnh số lượng nhiều hơn mong đợi: “tận”. (3) “… hay gì đó”: 커피나 마실까요?",
  w: "Ngược nghĩa với 밖에 (chỉ có). 세 시간이나 기다렸어요 = chờ tận 3 tiếng.",
  x: [["커피나 차를 마셔요.", "Tôi uống cà phê hoặc trà."], ["세 시간이나 기다렸어요.", "Tôi đã chờ tận 3 tiếng."], ["주말에 영화나 볼까요?", "Cuối tuần mình xem phim hay gì đó nhé?"]]
},
"아/어야겠다": {
  k: "Gốc + 아/어야겠다.",
  u: "Quyết tâm của người nói sau khi nhận ra điều cần làm: “chắc phải…”.",
  w: "Chỉ dùng cho ngôi thứ nhất.",
  x: [["오늘은 일찍 자야겠어요.", "Hôm nay chắc phải ngủ sớm."], ["한국어를 더 열심히 공부해야겠어요.", "Phải học tiếng Hàn chăm hơn mới được."], ["우산을 사야겠어요.", "Chắc phải mua ô thôi."]]
},
"아/어 있다": {
  k: "Gốc động từ (thường là nội động từ) + 아/어 있다: 앉아 있다, 열려 있다, 서 있다, 켜져 있다.",
  u: "Trạng thái còn duy trì sau khi hành động kết thúc.",
  w: "Dùng với động từ không có tân ngữ (앉다, 서다, 눕다, 열리다, 닫히다). Kính ngữ: 아/어 계시다.",
  x: [["문이 열려 있어요.", "Cửa đang mở."], ["의자에 앉아 있어요.", "Đang ngồi trên ghế."], ["불이 켜져 있어요.", "Đèn đang bật."]]
},
"고 있다 vs 아/어 있다": {
  k: "고 있다: hành động đang diễn ra. 아/어 있다: trạng thái là kết quả của hành động.",
  u: "앉고 있어요 = đang trong lúc ngồi xuống; 앉아 있어요 = đang ngồi đó.",
  w: "Với 입다, 신다, 쓰다 (mặc, đeo) luôn dùng 고 있다 để nói trạng thái: 안경을 쓰고 있어요 (không nói 써 있어요). Đây là bẫy hay gặp trong câu đọc.",
  x: [["옷을 입고 있어요.", "Đang mặc áo (trạng thái)."], ["버스를 기다리고 있어요.", "Đang chờ xe buýt."], ["사람들이 서 있어요.", "Mọi người đang đứng."]]
},
"는데요 (phản hồi)": {
  k: "Chia như 는데: động từ + 는데요, tính từ + (으)ㄴ데요, danh từ + 인데요.",
  u: "Kết thúc câu mềm mỏng: đưa thông tin và chờ người nghe phản ứng, từ chối khéo, tỏ ý ngạc nhiên hoặc phản bác nhẹ.",
  w: "Rất hay gặp trong hội thoại điện thoại, công sở: 지금 자리에 안 계신데요.",
  x: [["지금 회의 중인데요.", "Bây giờ đang họp ạ."], ["저는 괜찮은데요.", "Tôi thì không sao mà."], ["아인 씨는 지금 없는데요.", "Anh Anh hiện không có ở đây ạ."]]
},
"(으)ㄹ 줄 알다/모르다": {
  k: "Gốc có patchim + 을 줄 알다; không patchim + ㄹ 줄 알다.",
  u: "Biết hoặc không biết cách làm (kỹ năng học được).",
  w: "Gần nghĩa (으)ㄹ 수 있다 nhưng chỉ về kỹ năng. Còn nghĩa “tưởng là” khi dùng (으)ㄴ/는/(으)ㄹ 줄 알았다 (cấp trung).",
  x: [["운전할 줄 알아요?", "Bạn biết lái xe không?"], ["김치를 만들 줄 몰라요.", "Tôi không biết làm kim chi."], ["수영할 줄 알아요.", "Tôi biết bơi."]]
},
"는 것 · 기": {
  k: "Gốc động từ + 는 것 (먹는 것), văn nói rút: 는 거, 는 게, 는 걸. Gốc + 기 (먹기).",
  u: "Danh từ hóa động từ: “việc…”. 기 hay đi với 좋다, 싫다, 어렵다, 쉽다, 편하다 và trong danh sách, khẩu hiệu.",
  w: "취미는 + 는 것이에요. 말하기, 듣기, 읽기, 쓰기 là các kỹ năng.",
  x: [["저는 요리하는 것을 좋아해요.", "Tôi thích nấu ăn."], ["한국어는 말하기가 어려워요.", "Tiếng Hàn thì phần nói khó."], ["제 취미는 사진 찍는 거예요.", "Sở thích của tôi là chụp ảnh."]]
},
"(으)ㄴ 것 같다 · 는 것 같다": {
  k: "Động từ: quá khứ (으)ㄴ 것 같다, hiện tại 는 것 같다, tương lai (으)ㄹ 것 같다. Tính từ hiện tại: (으)ㄴ 것 같다.",
  u: "Phỏng đoán dựa trên điều thấy/nghe; hoặc nói ý kiến một cách mềm mỏng: “hình như…”, “có vẻ…”.",
  w: "Người Hàn dùng rất nhiều để nói giảm: 좀 비싼 것 같아요 (hình như hơi đắt). Phân biệt thì quá khứ/hiện tại/tương lai.",
  x: [["밖에 비가 오는 것 같아요.", "Hình như ngoài trời đang mưa."], ["그 사람은 벌써 간 것 같아요.", "Có vẻ người đó đi rồi."], ["이 옷이 좀 작은 것 같아요.", "Cái áo này hình như hơi nhỏ."]]
},
"는 중이다": {
  k: "Gốc động từ + 는 중이다. Danh từ + 중이다 (회의 중, 통화 중).",
  u: "Đang trong quá trình làm gì.",
  w: "Gần nghĩa 고 있다 nhưng trang trọng hơn, hay dùng khi bận không tiếp được.",
  x: [["지금 회의하는 중이에요.", "Bây giờ đang họp."], ["통화 중이에요.", "Đang gọi điện (máy bận)."], ["집을 구하는 중이에요.", "Đang tìm nhà."]]
},
"밖에": {
  k: "Danh từ + 밖에 + phủ định (없다, 안, 못, 모르다).",
  u: "“Ngoài… ra không có”, “chỉ… thôi”, mang sắc thái ít ỏi.",
  w: "Luôn đi với phủ định: 천 원밖에 있어요 ✗ → 천 원밖에 없어요 ✓. Câu đọc TOPIK hay bẫy chỗ này.",
  x: [["천 원밖에 없어요.", "Tôi chỉ có 1.000 won thôi."], ["한국어를 조금밖에 못 해요.", "Tôi chỉ nói được chút tiếng Hàn."], ["두 시간밖에 안 잤어요.", "Tôi chỉ ngủ có 2 tiếng."]]
},
"마다": {
  k: "Danh từ + 마다.",
  u: "“Mỗi”, “cứ mỗi”.",
  w: "날 → 날마다; 매일 = 날마다. Không nói 매일마다 (thừa).",
  x: [["날마다 운동해요.", "Ngày nào tôi cũng tập thể dục."], ["주말마다 등산을 가요.", "Cuối tuần nào tôi cũng leo núi."], ["사람마다 생각이 달라요.", "Mỗi người nghĩ một khác."]]
},
"처럼 · 같이": {
  k: "Danh từ + 처럼 / 같이 (đứng sau danh từ, không cách).",
  u: "“Như”, “giống như”.",
  w: "같이 đứng riêng (cách) nghĩa là “cùng nhau”. Văn viết dùng 처럼 nhiều hơn.",
  x: [["가수처럼 노래를 잘해요.", "Hát hay như ca sĩ."], ["한국 사람처럼 말하고 싶어요.", "Tôi muốn nói như người Hàn."], ["오늘은 봄날같이 따뜻해요.", "Hôm nay ấm như ngày xuân."]]
},
"아/어 보이다": {
  k: "Gốc tính từ + 아/어 보이다.",
  u: "Nhận xét qua vẻ bề ngoài: “trông có vẻ…”.",
  w: "Với danh từ dùng 처럼 보이다: 학생처럼 보여요.",
  x: [["피곤해 보여요.", "Trông bạn có vẻ mệt."], ["이 음식이 맛있어 보여요.", "Món này trông ngon."], ["더 젊어 보여요.", "Trông trẻ hơn."]]
},
"고 싶어 하다 · 아/어하다": {
  k: "Gốc + 고 싶어 하다. Tính từ cảm xúc + 아/어하다 (좋아하다, 무서워하다, 기뻐하다).",
  u: "Diễn tả mong muốn, cảm xúc của người thứ ba (người nói chỉ thấy qua biểu hiện).",
  w: "Ngôi thứ nhất dùng 고 싶다 / tính từ trực tiếp: 저는 무서워요; ngôi thứ ba: 동생은 무서워해요.",
  x: [["동생이 한국에 오고 싶어 해요.", "Em tôi muốn đến Hàn."], ["아이가 개를 무서워해요.", "Đứa trẻ sợ chó."], ["부모님이 기뻐하셨어요.", "Bố mẹ đã rất vui."]]
},
"는 게 좋겠다": {
  k: "Gốc động từ + 는 게 좋겠다. Phủ định: 지 않는 게 좋겠다.",
  u: "Khuyên nhủ, đề xuất nhẹ nhàng: “nên…, tốt hơn là…”.",
  w: "Lịch sự hơn mệnh lệnh. Còn dùng (으)면 좋겠다 để nói mong ước.",
  x: [["일찍 가는 게 좋겠어요.", "Nên đi sớm thì hơn."], ["오늘은 쉬는 게 좋겠어요.", "Hôm nay nên nghỉ."], ["택시를 타지 않는 게 좋겠어요.", "Không nên đi taxi."]]
},
"(으)ㄹ까 하다": {
  k: "Gốc có patchim + 을까 하다; không patchim + ㄹ까 하다. Thường: (으)ㄹ까 해요.",
  u: "Đang tính, đang nghĩ đến việc làm gì (chưa chắc chắn).",
  w: "Mức chắc chắn: (으)ㄹ까 하다 < (으)려고 하다 < (으)ㄹ 거예요 < 기로 했다.",
  x: [["주말에 영화를 볼까 해요.", "Cuối tuần tôi tính đi xem phim."], ["머리를 자를까 해요.", "Tôi đang tính cắt tóc."], ["방학에 고향에 갈까 해요.", "Kỳ nghỉ tôi tính về quê."]]
},
"ㅅ 불규칙 · ㅎ 불규칙": {
  k: "ㅅ bất quy tắc: gốc kết thúc ㅅ gặp nguyên âm thì ㅅ mất: 낫다 → 나아요, 짓다 → 지어요, 붓다 → 부어요. ㅎ bất quy tắc (tính từ màu sắc, 이렇다…): 빨갛다 → 빨개요, 빨간; 그렇다 → 그래요, 그런.",
  u: "ㅅ: 낫다, 짓다, 붓다, 잇다, 젓다. ㅎ: 빨갛다, 파랗다, 노랗다, 하얗다, 까맣다, 이렇다, 그렇다, 어떻다.",
  w: "Ngoại lệ chia bình thường: 웃다 → 웃어요, 씻다 → 씻어요, 벗다 → 벗어요; 좋다 → 좋아요, 놓다 → 놓아요.",
  x: [["감기가 다 나았어요.", "Cảm đã khỏi hẳn."], ["하늘이 파래요.", "Bầu trời xanh."], ["이 옷 어때요?", "Cái áo này thế nào?"]]
}
});
