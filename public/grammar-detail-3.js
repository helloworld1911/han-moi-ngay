/* Giải thích chi tiết ngữ pháp – phần 3 (trung cấp 3, 4 và cao cấp 5). */
window.GRAMMAR_DETAIL = Object.assign(window.GRAMMAR_DETAIL || {}, {
"다가": {
  k: "Gốc động từ + 다가 (가다가, 먹다가). Quá khứ 았/었다가: làm xong A rồi chuyển sang B (thường trái ngược).",
  u: "Đang làm A thì dừng lại/chuyển sang B, hoặc trong lúc làm A thì B xảy ra.",
  w: "Chủ ngữ hai vế giống nhau. 다가 (đang làm thì) khác 았/었다가 (làm xong rồi lại): 문을 열었다가 닫았어요 = mở cửa ra rồi lại đóng. TOPIK đọc câu 1–2 hay ra.",
  x: [["학교에 가다가 친구를 만났어요.", "Đang đi đến trường thì gặp bạn."], ["공부하다가 잠이 들었어요.", "Đang học thì ngủ thiếp đi."], ["코트를 입었다가 더워서 벗었어요.", "Đã mặc áo khoác rồi lại cởi ra vì nóng."]]
},
"도록": {
  k: "Gốc động từ (đôi khi tính từ) + 도록.",
  u: "(1) Mục đích, “để cho, sao cho” (thường vế trước là trạng thái mong muốn của người khác hoặc kết quả). (2) Mức độ, giới hạn: “đến mức, cho đến khi” (밤늦도록).",
  w: "TOPIK câu 3–4 hay thay 도록 bằng 게 (đồng nghĩa). Khác (으)려고: 도록 không cần chủ ngữ hai vế giống nhau.",
  x: [["늦지 않도록 일찍 출발하세요.", "Hãy xuất phát sớm để không bị muộn."], ["모두 들을 수 있도록 크게 말해 주세요.", "Hãy nói to để mọi người đều nghe được."], ["밤새도록 일했어요.", "Tôi làm việc suốt đêm."]]
},
"는 대신에": {
  k: "Động từ + 는 대신에; tính từ + (으)ㄴ 대신에; danh từ + 대신에.",
  u: "(1) Thay vì làm A thì làm B. (2) Bù lại: A nhưng bù lại B.",
  w: "Nghĩa “bù lại” hay gặp: 이 집은 비싼 대신에 넓어요 (đắt nhưng bù lại rộng).",
  x: [["고기를 먹는 대신에 채소를 많이 먹어요.", "Thay vì ăn thịt, tôi ăn nhiều rau."], ["제가 요리하는 대신에 설거지는 당신이 해요.", "Tôi nấu ăn, bù lại bạn rửa bát."], ["이 방은 좁은 대신에 싸요.", "Phòng này hẹp nhưng bù lại rẻ."]]
},
"(으)ㄹ 정도로": {
  k: "Gốc có patchim + 을 정도로; không patchim + ㄹ 정도로. Cuối câu: (으)ㄹ 정도예요.",
  u: "Đến mức, đến độ: dùng vế trước để diễn tả mức độ của vế sau.",
  w: "Đồng nghĩa hay ra thi: (으)ㄹ 만큼. Thường đi với các hình ảnh cường điệu: 눈물이 날 정도로, 죽을 정도로.",
  x: [["눈물이 날 정도로 영화가 슬펐어요.", "Bộ phim buồn đến mức chảy nước mắt."], ["걸을 수 없을 정도로 다리가 아파요.", "Chân đau đến mức không đi được."], ["숨을 못 쉴 정도로 웃었어요.", "Cười đến mức không thở được."]]
},
"는 동안": {
  k: "Gốc động từ + 는 동안 (에). Danh từ chỉ thời gian + 동안 (방학 동안, 일 년 동안).",
  u: "“Trong khi, trong suốt (khoảng thời gian)”.",
  w: "Khác (으)면서: 는 동안 cho phép hai chủ ngữ khác nhau (제가 요리하는 동안 친구는 청소했어요).",
  x: [["제가 요리하는 동안 친구는 청소했어요.", "Trong khi tôi nấu ăn, bạn dọn dẹp."], ["한국에 있는 동안 많은 경험을 했어요.", "Trong thời gian ở Hàn, tôi đã có nhiều trải nghiệm."], ["방학 동안 고향에 다녀왔어요.", "Trong kỳ nghỉ tôi đã về quê."]]
},
"더니": {
  k: "Gốc động từ/tính từ + 더니. Ngôi thứ nhất dùng 았/었더니.",
  u: "(1) Người nói quan sát người khác/sự việc trong quá khứ, rồi nói kết quả hoặc thay đổi: “thấy… vậy mà/rồi thì…”. (2) 았/었더니: tôi đã làm A thì phát hiện B.",
  w: "더니 (không 았/었) thường không dùng cho ngôi thứ nhất. TOPIK đọc câu 1–2 thường ra cùng 더니 / 았더니.",
  x: [["열심히 공부하더니 시험에 합격했어요.", "Thấy (cậu ấy) học chăm, rồi thi đỗ."], ["아침에는 맑더니 오후에 비가 와요.", "Sáng thì trời quang, chiều lại mưa."], ["약을 먹었더니 좀 나았어요.", "Tôi uống thuốc thì thấy đỡ hơn."]]
},
"(으)ㄴ 적이 있다": {
  k: "Gốc động từ có patchim + 은 적이 있다/없다; không patchim + ㄴ 적이 있다. Hay đi với 아/어 본 적이 있다.",
  u: "Kinh nghiệm: “đã từng / chưa từng…”.",
  w: "Không dùng cho việc lặp lại hằng ngày (밥을 먹은 적이 있어요 nghe lạ).",
  x: [["한국 드라마를 본 적이 있어요.", "Tôi đã từng xem phim Hàn."], ["제주도에 가 본 적이 없어요.", "Tôi chưa từng đi Jeju."], ["프로젝트 관리자로 일한 적이 있어요.", "Tôi từng làm quản lý dự án."]]
},
"(으)ㄹ 것 같다": {
  k: "Gốc có patchim + 을 것 같다; không patchim + ㄹ 것 같다.",
  u: "Phỏng đoán về tương lai hoặc điều chưa chắc; nói ý kiến nhẹ nhàng.",
  w: "Phân biệt với 는 것 같다 (đang) và (으)ㄴ 것 같다 (đã). Người Hàn hay dùng để từ chối khéo: 오늘은 못 갈 것 같아요.",
  x: [["비가 올 것 같아요.", "Có lẽ trời sẽ mưa."], ["오늘은 좀 늦을 것 같아요.", "Hôm nay chắc tôi sẽ đến hơi muộn."], ["이 방법이 더 좋을 것 같아요.", "Tôi nghĩ cách này sẽ tốt hơn."]]
},
"게 되다": {
  k: "Gốc động từ + 게 되다 (thường quá khứ 게 됐어요).",
  u: "Sự việc diễn ra không hẳn do ý muốn, do hoàn cảnh đưa đến; hoặc kết quả của một quá trình thay đổi: “được, trở nên, phải”.",
  w: "Tính từ thì dùng 아/어지다. Câu giới thiệu kinh nghiệm hay dùng: 한국에 오게 되었습니다.",
  x: [["한국 회사에서 일하게 되었어요.", "Tôi đã được làm việc ở công ty Hàn."], ["한국 음식을 좋아하게 됐어요.", "Tôi dần thích đồ ăn Hàn."], ["회사 사정으로 출장을 가게 됐어요.", "Vì tình hình công ty, tôi phải đi công tác."]]
},
"다고 하다": {
  k: "Câu kể: động từ + ㄴ/는다고 하다 (간다고, 먹는다고); tính từ + 다고; danh từ + (이)라고. Câu hỏi: (으)냐고. Mệnh lệnh: (으)라고. Rủ: 자고. Văn nói rút: 다고 해요 → 대요.",
  u: "Truyền đạt gián tiếp lời người khác hoặc thông tin nghe được.",
  w: "Phần nghe TOPIK hay dùng 대요, 래요. Câu “cho tôi” trong lời nhờ: 달라고 하다 (주라고 khi cho người thứ ba).",
  x: [["친구가 내일 바쁘다고 했어요.", "Bạn nói ngày mai bận."], ["뉴스에서 내일 비가 온대요.", "Tin tức nói mai trời mưa."], ["선생님이 숙제를 내라고 하셨어요.", "Thầy bảo nộp bài tập."]]
},
"는 바람에": {
  k: "Gốc động từ + 는 바람에 (thường không dùng quá khứ trước 바람에).",
  u: "Nguyên nhân bất ngờ dẫn đến kết quả thường là tiêu cực: “vì (lỡ)… nên…”.",
  w: "Vế sau luôn ở quá khứ, không dùng mệnh lệnh/rủ rê. Rất hay ra TOPIK câu 1–4; đồng nghĩa gần: 는 탓에, 아/어서.",
  x: [["늦잠을 자는 바람에 지각했어요.", "Vì ngủ quên nên đi muộn."], ["갑자기 비가 오는 바람에 옷이 다 젖었어요.", "Vì trời đột nhiên mưa nên quần áo ướt hết."], ["휴대폰이 고장 나는 바람에 연락을 못 했어요.", "Vì điện thoại hỏng nên không liên lạc được."]]
},
"(으)ㄴ/는 김에": {
  k: "Động từ: quá khứ (으)ㄴ 김에 (간 김에), hiện tại 는 김에 (가는 김에).",
  u: "“Nhân tiện”: tận dụng dịp làm A để làm luôn B.",
  w: "Chủ yếu với động từ. TOPIK câu 3–4 hay hỏi đồng nghĩa với 는 길에 (trên đường).",
  x: [["시장에 간 김에 과일도 샀어요.", "Nhân tiện đi chợ, tôi mua luôn hoa quả."], ["말이 나온 김에 하나 물어볼게요.", "Nhân tiện nhắc đến, tôi hỏi một việc."], ["청소하는 김에 창문도 닦았어요.", "Nhân tiện dọn dẹp, tôi lau luôn cửa sổ."]]
},
"(으)ㄹ 뿐만 아니라": {
  k: "Gốc có patchim + 을 뿐만 아니라; không patchim + ㄹ 뿐만 아니라. Danh từ + 뿐만 아니라. Quá khứ: 았/었을 뿐만 아니라.",
  u: "“Không những… mà còn…”: thêm thông tin cùng chiều.",
  w: "Vế sau thường có 도. Dùng tốt trong câu 53, 54 để nối ý. Đồng nghĩa: 는 데다가 (cao cấp).",
  x: [["그 식당은 맛있을 뿐만 아니라 가격도 싸요.", "Nhà hàng đó không những ngon mà giá còn rẻ."], ["운동은 건강에 좋을 뿐만 아니라 스트레스도 줄여 준다.", "Tập thể dục không những tốt cho sức khỏe mà còn giảm căng thẳng."], ["그는 영어뿐만 아니라 한국어도 잘한다.", "Anh ấy giỏi không chỉ tiếng Anh mà cả tiếng Hàn."]]
},
"기 마련이다": {
  k: "Gốc động từ/tính từ + 기 마련이다.",
  u: "Điều đương nhiên, quy luật tự nhiên: “ắt sẽ, vốn dĩ là”.",
  w: "Đồng nghĩa hay ra thi: 는 법이다. Thường đi với (으)면 ở vế trước.",
  x: [["열심히 노력하면 성공하기 마련이다.", "Cố gắng chăm chỉ thì ắt thành công."], ["처음에는 누구나 실수하기 마련이에요.", "Lúc đầu ai cũng mắc lỗi là chuyện bình thường."], ["시간이 지나면 다 잊기 마련이에요.", "Thời gian trôi qua thì ai rồi cũng quên."]]
},
"(으)ㄴ/는 탓에": {
  k: "Động từ: quá khứ (으)ㄴ 탓에, hiện tại 는 탓에. Tính từ: (으)ㄴ 탓에. Danh từ + 탓에 / 탓이다.",
  u: "Nguyên nhân gây kết quả xấu, mang sắc thái đổ lỗi: “tại vì…”.",
  w: "Kết quả tốt thì dùng 덕분에. TOPIK hay đặt 탓에 cạnh 덕분에 để bẫy.",
  x: [["날씨가 추운 탓에 감기에 걸렸어요.", "Tại trời lạnh mà tôi bị cảm."], ["준비를 안 한 탓에 시험을 망쳤어요.", "Tại không chuẩn bị mà thi hỏng."], ["제 탓이에요.", "Là lỗi của tôi."]]
},
"(으)ㄹ 리가 없다": {
  k: "Gốc có patchim + 을 리가 없다; không patchim + ㄹ 리가 없다. Quá khứ: 았/었을 리가 없다.",
  u: "Khẳng định mạnh điều gì không thể xảy ra: “không lẽ nào, làm gì có chuyện…”.",
  w: "Dạng hỏi tu từ: (으)ㄹ 리가 있어요?",
  x: [["그 사람이 거짓말을 했을 리가 없어요.", "Không lẽ nào người đó nói dối."], ["벌써 끝났을 리가 없어요.", "Làm gì đã xong rồi được."], ["그가 모를 리가 있겠어요?", "Lẽ nào anh ấy không biết?"]]
},
"기 때문에": {
  k: "Gốc động từ/tính từ + 기 때문에. Danh từ + 때문에 / (이)기 때문에. Quá khứ: 았/었기 때문에.",
  u: "Lý do rõ ràng, khách quan: “bởi vì”. Cuối câu: 기 때문이다.",
  w: "Vế sau không dùng mệnh lệnh/rủ rê. Câu 53/54 hay dùng: 그 이유는 ~기 때문이다.",
  x: [["일이 많기 때문에 바빠요.", "Vì nhiều việc nên bận."], ["비 때문에 경기가 취소됐어요.", "Vì mưa mà trận đấu bị hủy."], ["그 이유는 인구가 줄었기 때문이다.", "Lý do là vì dân số đã giảm."]]
},
"(으)ㄴ/는 반면에": {
  k: "Động từ hiện tại + 는 반면에; động từ quá khứ + (으)ㄴ 반면에; tính từ + (으)ㄴ 반면에; danh từ + 인 반면에.",
  u: "Đối lập hai mặt: “trong khi đó, ngược lại”.",
  w: "Rất hữu ích ở câu 53 khi so sánh hai số liệu: 남성은 증가한 반면에 여성은 감소했다.",
  x: [["도시는 편리한 반면에 공기가 나빠요.", "Thành phố tiện lợi nhưng ngược lại không khí kém."], ["남성은 증가한 반면에 여성은 감소했다.", "Nam giới tăng, trong khi nữ giới giảm."], ["형은 활발한 반면에 저는 조용해요.", "Anh tôi hoạt bát, còn tôi thì trầm."]]
},
"(으)ㄴ/는 셈이다": {
  k: "Động từ: (으)ㄴ 셈이다 (quá khứ), 는 셈이다 (hiện tại). Tính từ: (으)ㄴ 셈이다.",
  u: "“Coi như là, tính ra là”: kết luận gần đúng sau khi xét tình hình.",
  w: "TOPIK câu 3–4 hay ra cùng 는 거나 마찬가지이다 (đồng nghĩa).",
  x: [["한 달에 20일을 일했으니 거의 매일 일한 셈이다.", "Một tháng làm 20 ngày, coi như ngày nào cũng làm."], ["이 정도면 다 끝난 셈이에요.", "Thế này coi như xong hết rồi."], ["서울에서 십 년 살았으니 서울 사람인 셈이죠.", "Sống ở Seoul 10 năm, coi như người Seoul rồi."]]
},
"기는커녕": {
  k: "Gốc động từ/tính từ + 기는커녕. Danh từ + 은/는커녕.",
  u: "“Đừng nói là A, ngay cả B (dễ hơn) cũng không”: vế sau thường có 도/조차 + phủ định.",
  w: "Nhấn mạnh tình huống tệ hơn mong đợi. TOPIK câu 1–2 hay ra.",
  x: [["쉬기는커녕 밥 먹을 시간도 없었다.", "Đừng nói nghỉ ngơi, đến thời gian ăn cơm cũng không có."], ["칭찬은커녕 꾸중만 들었어요.", "Chẳng những không được khen mà còn bị mắng."], ["돈을 모으기는커녕 빚만 늘었어요.", "Không tiết kiệm được mà nợ còn tăng."]]
},
"는 한": {
  k: "Gốc động từ/있다/없다 + 는 한.",
  u: "Điều kiện: “chừng nào còn…, nếu…”.",
  w: "Hay đi với phủ định ở vế trước: 특별한 일이 없는 한. Văn viết trang trọng.",
  x: [["특별한 일이 없는 한 회의는 예정대로 진행된다.", "Trừ khi có việc đặc biệt, cuộc họp sẽ diễn ra như dự kiến."], ["포기하지 않는 한 기회는 있다.", "Chừng nào còn không bỏ cuộc, vẫn còn cơ hội."], ["제가 아는 한 그는 정직한 사람이에요.", "Theo những gì tôi biết, anh ấy là người trung thực."]]
},
"고자": {
  k: "Gốc động từ + 고자 (văn viết, phát biểu). Cuối câu: 고자 합니다.",
  u: "Mục đích, ý định trang trọng: “nhằm, để”.",
  w: "Đồng nghĩa văn nói: (으)려고. Dùng hay trong câu 54, thư xin việc: 귀사에 지원하고자 합니다.",
  x: [["이 문제를 해결하고자 회의를 열었다.", "Mở cuộc họp nhằm giải quyết vấn đề này."], ["귀사의 프로젝트 관리자로 지원하고자 합니다.", "Tôi muốn ứng tuyển vị trí quản lý dự án của quý công ty."], ["환경을 보호하고자 노력하고 있다.", "Đang nỗ lực nhằm bảo vệ môi trường."]]
},
"다시피": {
  k: "Gốc động từ chỉ nhận thức (알다, 보다, 듣다, 느끼다) + 다시피. Kính ngữ: 아시다시피.",
  u: "(1) “Như (bạn) đã biết/thấy”. (2) 다시피 하다: gần như, coi như (매일 오다시피 해요).",
  w: "Mở đầu phát biểu rất hay dùng: 아시다시피, 보시다시피.",
  x: [["아시다시피 이번 프로젝트는 매우 중요합니다.", "Như mọi người đã biết, dự án lần này rất quan trọng."], ["보시다시피 매출이 증가했습니다.", "Như quý vị thấy, doanh thu đã tăng."], ["요즘 회사에서 살다시피 해요.", "Dạo này tôi gần như sống ở công ty."]]
},
"기에": {
  k: "Gốc động từ/tính từ + 기에. Danh từ + (이)기에.",
  u: "Lý do trong văn viết: “vì…” (thường lý do khách quan dẫn tới hành động của người nói).",
  w: "Còn dùng nghĩa “để làm gì thì…” với 좋다/나쁘다: 산책하기에 좋은 날씨.",
  x: [["날씨가 좋기에 산책을 나갔다.", "Vì trời đẹp nên tôi đi dạo."], ["친구가 아프다기에 병문안을 갔어요.", "Nghe nói bạn ốm nên tôi đi thăm."], ["이 공원은 산책하기에 좋아요.", "Công viên này rất hợp để đi dạo."]]
}
});
