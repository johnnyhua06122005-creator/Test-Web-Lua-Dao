// ====== TIN NHẮN: TÌNH HUỐNG "NGƯỜI LẠ NHẮN TIN" ======
// Mỗi tình huống là một cuộc trò chuyện rẽ nhánh.
// say: tin nhắn của người kia (chuỗi) | {sys:'...'} diễn biến | {link:[tiêu đề, địa chỉ]} thẻ đường link | {pic:'...'} ảnh gửi kèm
// ch: [nội dung trả lời, mức độ g(an toàn)/y(cần cân nhắc)/r(nguy hiểm), giải thích, nút tiếp theo]
// rush: kẻ gian hối thúc, hiện khung "Dừng lại để suy nghĩ" trước khi chọn
// end: kết thúc 'safe' | 'warn' | 'bad'

const CHAT_CATS = {
 job:{n:'Việc làm & đầu tư',i:'💼'},
 school:{n:'Nhà trường & thầy cô',i:'🎓'},
 gov:{n:'Cơ quan & tổng đài',i:'👮'},
 friend:{n:'Người thân & bạn bè',i:'👥'},
 shop:{n:'Mua bán & thuê trọ',i:'🛒'},
 prize:{n:'Trúng thưởng & vay tiền',i:'🎁'},
 acc:{n:'Tài khoản & OTP',i:'🔐'}
};

// Câu hỏi "sau khi dừng lại" dùng chung cho nhiều tình huống
const AFTER = (who, endSafe) => ({
 af1:{say:[{sys:'Cuộc trò chuyện đã dừng lại. Bạn vẫn còn hơi lo…'}, {sys:'Việc tiếp theo bạn sẽ làm là gì?'}],
  ch:[['Xóa hết tin nhắn cho nhanh quên.','y','Xóa đi thì mất bằng chứng. Nên chụp màn hình trước, giữ lại để báo cáo.','af2'],
      ['Chụp màn hình cuộc trò chuyện, kể cho người thân hoặc thầy cô.','g','Kể với người tin cậy giúp bạn bình tĩnh và được hỗ trợ đúng cách. Ảnh chụp màn hình là bằng chứng quan trọng.','af2'],
      ['Giữ kín vì ngại, coi như chưa có gì.','y','Không có gì phải ngại. Kẻ gian thường quay lại bằng tài khoản khác, nên người thân cần biết để cùng cảnh giác.','af2']]},
 af2:{say:[{sys:`Người lớn hỏi: “Mình có nên báo cáo ${who} không?”`}],
  ch:[['Thôi, chặn rồi là xong.','y','Chặn chỉ bảo vệ riêng bạn. Báo cáo giúp nền tảng khóa tài khoản và bảo vệ cả người khác.',endSafe],
      ['Có, chặn và báo cáo trên ứng dụng, nhắc bạn bè cẩn thận.','g','Chuẩn! Chặn, báo cáo và cảnh báo bạn bè là cách cắt đường của kẻ gian.',endSafe],
      ['Có, chuyển tiếp tin nhắn rác tới 156 hoặc 5656, báo cáo đường link tại canhbao.ncsc.gov.vn.','g','Rất tốt! 156 và 5656 nhận báo cáo tin nhắn rác miễn phí. Trang canhbao.ncsc.gov.vn nhận báo cáo website, đường link lừa đảo.',endSafe]]}
});

const CHATS = [
// ---------------------------------------------------------------- VIỆC LÀM
{id:'ctv', cat:'job', ico:'💰', name:'Tuyển CTV Online 💸', title:'Người lạ rủ làm cộng tác viên online', mode:'text', col:'#e67e22',
 lesson:'Việc thật không bao giờ bắt bạn nạp tiền trước. “Nạp nhỏ nhận lại nhiều” là mồi nhử để bạn nạp số lớn hơn.',
 nodes:Object.assign({
  s:{say:['Chào bạn 👋 Bên mình tuyển cộng tác viên online cho sinh viên: thả tim, đánh giá 5 sao sản phẩm trên sàn, 300-500k/ngày, làm trên điện thoại thôi.','Không cần kinh nghiệm, nhận lương ngay trong ngày nha. Hôm nay chỉ còn 3 suất thôi đó!'], rush:true,
   ch:[['Thật hả? Mình đăng ký luôn!','r','Lương quá cao cho việc quá dễ là dấu hiệu số 1 của lừa đảo việc làm.','s2'],
       ['Công ty bạn tên gì, địa chỉ ở đâu? Có hợp đồng không?','g','Hỏi thông tin pháp lý là cách hay để thử. Công ty thật luôn trả lời rõ ràng.','s2b'],
       ['Không quan tâm, cảm ơn.','g','Từ chối ngay từ đầu là an toàn nhất.','endA']]},
  s2:{say:['Bạn vào nhóm Telegram này để nhận nhiệm vụ nha 👉',{link:['Nhóm nhận nhiệm vụ - Thưởng nóng','t.me/nhiemvu-hoahong-vip']},'Nhiệm vụ 1: thả tim 3 sản phẩm, nhận ngay 30k. Bạn gửi số tài khoản để mình chuyển nhé.'],
   ch:[['Gửi số tài khoản để nhận 30k.','y','Chưa mất tiền nhưng bạn đang bị “mồi”. Chúng trả tiền nhỏ để lấy lòng tin.','s3'],
       ['Sao lại phải vào Telegram? Mình không làm nữa.','g','Chuyển sang Telegram để khó truy vết là chiêu quen thuộc. Dừng lại là đúng.','af1']]},
  s2b:{say:['Công ty bên mình làm online 100% nên không cần hợp đồng đâu bạn 😊','Bạn vào nhóm Telegram nhận việc nha, chậm là hết suất đó!'], rush:true,
   ch:[['Không có hợp đồng, không có địa chỉ thì mình không làm.','g','Chính xác! Không có pháp nhân rõ ràng là không tin được.','af1'],
       ['Thôi được, để mình vào thử.','r','Bạn đã thấy dấu hiệu bất thường nhưng vẫn làm theo. Dễ bị cuốn vào các “nhiệm vụ” cần nạp tiền.','s3']]},
  s3:{say:[{sys:'Bạn nhận được 30.000đ thật. Hôm sau…'},'Nhiệm vụ VIP: nạp 500k, làm xong nhận về 650k. Cả nhóm ai cũng làm rồi nè 🤑',{pic:'📸 Ảnh chụp “bảng thưởng” của các thành viên khác: +1.200.000đ, +3.500.000đ…'},'Nhanh lên, đơn này hết hạn sau 10 phút!'], rush:true,
   ch:[['Nạp 500k, dù sao cũng đã được trả 30k rồi.','r','Khoản nạp đầu chỉ là mồi. Sau đó chúng sẽ báo “lỗi thao tác”, bắt nạp thêm để rút tiền.','s4'],
       ['Việc gì mà phải nạp tiền trước? Mình dừng ở đây.','g','Đúng! Việc thật không bao giờ bắt người làm bỏ tiền ra trước.','af1']]},
  s4:{say:['Ôi bạn thao tác sai rồi, tài khoản bị treo 😢','Phải nạp thêm 2 triệu để “mở khóa” mới rút được cả gốc lẫn lãi nhé.'], rush:true,
   ch:[['Nạp thêm để lấy lại tiền.','r','Càng nạp càng mất. Không có “mở khóa” nào cả, chỉ có lần nạp tiếp theo.','endC'],
       ['Mình dừng lại, kể với gia đình và báo công an.','g','Dừng lại kịp thời giúp bạn không mất thêm. Mất 500k vẫn tốt hơn mất 2,5 triệu.','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn nhận ra “việc nhẹ lương cao” và dừng lại đúng lúc.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn mất một khoản nhưng đã kịp dừng lại. Lần sau, đừng nạp tiền cho bất kỳ “việc làm online” nào.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Kẻ gian sẽ tiếp tục đòi nạp cho tới khi bạn hết tiền. Hãy báo ngay cho gia đình và công an nơi gần nhất (113), giữ lại mọi tin nhắn, biên lai chuyển khoản.'}
 }, AFTER('nhóm “Tuyển CTV Online”','endA'))},

{id:'dautu', cat:'job', ico:'📈', name:'Chị Vy - Chuyên gia tài chính', title:'Người lạ mời vào nhóm đầu tư lãi cao', mode:'text', col:'#16a085',
 lesson:'Không có kênh đầu tư hợp pháp nào cam kết lãi cố định 30%/tuần. Ảnh “lợi nhuận” của thành viên khác đều có thể là diễn viên hoặc ảnh ghép.',
 nodes:Object.assign({
  s:{say:['Hi em, chị thấy em hay tương tác bài về tài chính. Chị đang dẫn nhóm đầu tư tiền điện tử cho sinh viên, lãi 30%/tuần, có “chuyên gia” chỉ lệnh 😊','Vốn chỉ từ 1 triệu thôi, em vào nhóm xem các bạn khác lãi thế nào nhé!'],
   ch:[['Lãi 30%/tuần? Nghe hời quá, cho em vào!','r','Lãi càng cao, càng “chắc chắn” thì càng đáng ngờ.','s2'],
       ['Chị là ai, có giấy phép hoạt động không ạ?','g','Hỏi về pháp lý là phản xạ tốt.','s2b'],
       ['Em không tham gia đâu ạ.','g','Từ chối lời mời đầu tư từ người lạ là an toàn nhất.','endA']]},
  s2:{say:[{pic:'📸 Ảnh chụp màn hình: “Thành viên Minh: +4.800.000đ”, “Thành viên Hà: +12.000.000đ”'},'Em tải app sàn này về, nạp 1 triệu, chị chỉ lệnh cho 👉',{link:['Sàn giao dịch quốc tế ABX - Tải app','abx-trade-vn.app/download.apk']}], rush:true,
   ch:[['Tải app và nạp 1 triệu.','r','App cài từ link lạ (đuôi .apk) có thể là app giả, thậm chí chiếm quyền điều khiển điện thoại.','s3'],
       ['Sàn này em tìm trên mạng không thấy. Em không tải đâu.','g','Tự kiểm tra là đúng. Sàn giả thường chỉ có link riêng, không có trên kho ứng dụng chính thức.','af1']]},
  s2b:{say:['Đầu tư quốc tế nên không cần giấy phép Việt Nam đâu em 😅','Em cứ thử 1 triệu thôi, lỗ chị đền!'], rush:true,
   ch:[['“Lỗ chị đền” thì yên tâm rồi, em thử.','r','Lời hứa “lỗ đền” là để bạn hạ cảnh giác. Không ai đền cho bạn cả.','s3'],
       ['Không có giấy phép thì em không tham gia.','g','Chính xác. Hoạt động không phép là không có ai bảo vệ quyền lợi của bạn.','af1']]},
  s3:{say:[{sys:'Tài khoản trên app báo bạn đã lãi 300.000đ chỉ sau 2 ngày.'},'Thấy chưa em 🥳 Giờ nạp 10 triệu để lên VIP, lãi gấp đôi.','Muốn rút tiền thì phải đạt VIP mới rút được nha.'], rush:true,
   ch:[['Vay bạn bè nạp 10 triệu cho kịp.','r','Số dư trên app giả chỉ là con số do kẻ gian tự sửa. Nạp thêm là mất thêm.','endC'],
       ['Không cho rút tiền thì đây là lừa đảo. Em dừng lại và báo người lớn.','g','Đúng! “Phải nạp thêm mới được rút” là dấu hiệu chắc chắn của sàn lừa đảo.','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn không tin lời hứa lãi cao từ người lạ.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn mất 1 triệu nhưng đã dừng lại kịp. Hãy báo công an và giữ lại bằng chứng.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Sàn đầu tư giả sẽ khóa tài khoản khi bạn đã nạp đủ nhiều. Báo ngay cho gia đình và công an (113).'}
 }, AFTER('tài khoản “Chị Vy”','endA'))},

// ---------------------------------------------------------------- NHÀ TRƯỜNG
{id:'hocphi', cat:'school', ico:'🏫', name:'Phòng Đào tạo - ĐH', title:'Tin nhắn báo bạn còn nợ học phí', mode:'text', col:'#2e86c1',
 lesson:'Thông báo học phí chỉ tin khi đến từ email đuôi .edu.vn hoặc cổng thông tin chính thức của trường mà bạn tự gõ địa chỉ. Không đăng nhập qua link trong tin nhắn.',
 nodes:Object.assign({
  s:{say:['[THÔNG BÁO] Sinh viên chưa hoàn thành học phí học kỳ 2. Nếu không đóng trước 17h hôm nay sẽ bị HỦY KẾT QUẢ ĐĂNG KÝ HỌC PHẦN.','Vui lòng đăng nhập để kiểm tra và thanh toán:',{link:['Cổng thông tin sinh viên - Đăng nhập','daotao-sinhvien-edu.com/login']}], rush:true,
   ch:[['Bấm link, đăng nhập bằng mã số sinh viên và mật khẩu.','r','Địa chỉ “daotao-sinhvien-edu.com” không phải đuôi .edu.vn. Đây là trang giả để lấy mật khẩu của bạn.','s2'],
       ['Tự mở cổng thông tin chính thức của trường để kiểm tra, không bấm link.','g','Chuẩn! Tự gõ địa chỉ chính thức, không bấm link trong tin nhắn.','s2b'],
       ['Hỏi lớp trưởng hoặc cố vấn học tập xem có thông báo này không.','g','Hỏi lại qua kênh tin cậy là cách kiểm chứng nhanh và chắc chắn.','s2b']]},
  s2:{say:[{sys:'Trang giả báo: “Bạn còn nợ 4.850.000đ. Quét mã QR để thanh toán ngay.”'},{pic:'🔳 Mã QR chuyển khoản tới tài khoản cá nhân “NGUYEN VAN T”'}], rush:true,
   ch:[['Chuyển khoản ngay kẻo bị hủy học phần.','r','Trường không bao giờ thu học phí vào tài khoản cá nhân.','endC'],
       ['Tài khoản cá nhân? Lạ quá. Mình hỏi Phòng Đào tạo trước, rồi đổi mật khẩu.','y','May là bạn dừng lại, nhưng mật khẩu đã lộ. Phải đổi mật khẩu ngay và báo trường.','endB']]},
  s2b:{say:[{sys:'Cổng thông tin chính thức báo: “Bạn đã hoàn thành học phí.” Cố vấn học tập xác nhận trường không gửi tin nhắn này.'},'Bạn ơi sao chưa đóng? Còn 30 phút nữa là hủy đó!'],
   ch:[['Mình đã kiểm tra trên cổng chính thức rồi. Chặn tài khoản này.','g','Tuyệt vời! Kiểm tra qua kênh chính thức giúp bạn không bị hoảng.','af1']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn kiểm tra qua kênh chính thức thay vì bấm link.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn chưa mất tiền nhưng mật khẩu đã bị lộ. Đổi mật khẩu ngay, bật xác thực 2 lớp và báo Phòng Công tác sinh viên.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Tiền đã chuyển vào tài khoản của kẻ gian, mật khẩu cũng bị lộ. Báo ngay cho trường, ngân hàng và công an.'}
 }, AFTER('tài khoản giả danh Phòng Đào tạo','endA'))},

{id:'giangvien', cat:'school', ico:'👨‍🏫', name:'TS. Lê Minh (Giảng viên)', title:'Thầy giáo nhắn nhờ bạn mua thẻ cào', mode:'text', col:'#8e44ad',
 lesson:'Giảng viên không nhờ sinh viên mua thẻ cào hay chuyển tiền. Khi thấy lạ, gọi lại số điện thoại thầy cô đã công bố hoặc hỏi trực tiếp ở trường.',
 nodes:Object.assign({
  s:{say:['Em ơi, thầy đang họp hội đồng không nghe máy được.','Em mua giúp thầy 5 thẻ cào Viettel mệnh giá 500k, chụp mã gửi thầy nhé. Chiều thầy gửi lại tiền ở lớp.'], rush:true,
   ch:[['Dạ vâng, em đi mua liền ạ.','r','Nhờ mua thẻ cào là kiểu “rút tiền” phổ biến nhất của tài khoản giả danh.','s2'],
       ['Gọi điện cho thầy qua số điện thoại thầy đã công bố cho lớp.','g','Chính xác! Xác minh qua một kênh khác là cách chắc chắn nhất.','s2b'],
       ['Thầy cho em xin thêm thông tin, lớp em học môn gì với thầy ạ?','y','Hỏi câu bí mật cũng tốt, nhưng kẻ gian có thể đã đọc được tin nhắn cũ. Gọi trực tiếp vẫn chắc hơn.','s2c']]},
  s2:{say:['Nhanh giúp thầy nhé, 10 phút nữa thầy cần rồi.',{sys:'Bạn đã mua 2 thẻ và gửi mã…'},'Em mua thêm 3 thẻ nữa nhé, thầy cần gấp lắm.'], rush:true,
   ch:[['Mua tiếp cho đủ.','r','Kẻ gian sẽ đòi tiếp cho tới khi bạn từ chối.','endC'],
       ['Khoan, để em gọi điện cho thầy đã.','g','Dừng lại kịp thời! Gọi xác minh và bạn sẽ phát hiện tài khoản bị giả danh.','endB']]},
  s2b:{say:[{sys:'Thầy Minh nghe máy: “Thầy đâu có nhắn gì! Tài khoản đó là giả, em báo cáo giúp thầy nhé.”'}],
   ch:[['Báo cáo tài khoản giả và nhắn nhóm lớp để mọi người cảnh giác.','g','Tuyệt vời! Kẻ gian thường nhắn cùng lúc cho cả lớp.','af1']]},
  s2c:{say:['Thầy dạy em môn Tâm lý học mà em không nhớ à 😤','Nhanh lên em, thầy đang cần!'], rush:true,
   ch:[['À đúng rồi, em mua liền.','r','Thông tin môn học rất dễ tìm trên trang cá nhân hoặc nhóm lớp. Chưa đủ để chứng minh.','s2'],
       ['Em vẫn muốn gọi cho thầy để chắc chắn.','g','Đúng! Kẻ gian càng gắt, bạn càng nên bình tĩnh xác minh.','s2b']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn xác minh qua kênh khác và phát hiện tài khoản giả.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn mất 2 thẻ cào nhưng đã kịp dừng. Báo cho thầy và nhóm lớp ngay.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Mã thẻ cào đã gửi thì gần như không lấy lại được. Báo ngay cho thầy, nhà trường và nhà mạng.'}
 }, AFTER('tài khoản giả danh thầy Minh','endA'))},

{id:'hocbong', cat:'school', ico:'🏅', name:'Quỹ Học bổng Tài năng Việt', title:'Tin nhắn báo bạn được nhận học bổng', mode:'text', col:'#d4ac0d',
 lesson:'Học bổng thật không thu “phí xét duyệt”, “phí giữ suất”. Hãy kiểm tra trên website, fanpage chính thức hoặc hỏi Phòng Công tác sinh viên.',
 nodes:Object.assign({
  s:{say:['🎉 Chúc mừng bạn được chọn nhận HỌC BỔNG TÀI NĂNG trị giá 20.000.000đ!','Để xác nhận suất, bạn chuyển 350.000đ phí xử lý hồ sơ trước 20h tối nay nhé. Quá hạn suất sẽ chuyển cho bạn khác.'], rush:true,
   ch:[['Chuyển 350k, so với 20 triệu thì rẻ mà.','r','Chưa từng nộp hồ sơ mà “được chọn” là vô lý. Phí hồ sơ chỉ là bước đầu.','s2'],
       ['Mình chưa nộp hồ sơ học bổng nào cả. Mình hỏi Phòng Công tác sinh viên đã.','g','Rất tỉnh táo! Phòng Công tác sinh viên là nơi xác minh học bổng đáng tin cậy.','af1']]},
  s2:{say:['Đã nhận phí ✅ Bạn gửi thêm ảnh 2 mặt căn cước và ảnh chân dung cầm căn cước để làm hồ sơ nhận tiền nhé.'], rush:true,
   ch:[['Gửi ảnh căn cước.','r','Ảnh căn cước + ảnh chân dung có thể bị dùng để mở tài khoản, vay tiền đứng tên bạn.','endC'],
       ['Không, mình sẽ không gửi giấy tờ tùy thân. Mình báo nhà trường.','g','Đúng! Không bao giờ gửi ảnh giấy tờ tùy thân cho người lạ.','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn biết học bổng thật không bắt đóng phí.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn mất 350k nhưng giữ được giấy tờ tùy thân. Báo nhà trường và công an.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Mất tiền và lộ cả giấy tờ tùy thân. Báo công an ngay và theo dõi các khoản vay lạ đứng tên mình.'}
 }, AFTER('“Quỹ Học bổng Tài năng Việt”','endA'))},

// ---------------------------------------------------------------- CƠ QUAN
{id:'congan', cat:'gov', ico:'👮', name:'Số lạ +84 9xx', title:'Người xưng là công an gọi video cho bạn', mode:'video', col:'#1a5276',
 lesson:'Công an không làm việc qua video call, không bắt giữ bí mật, không yêu cầu chuyển tiền “chứng minh trong sạch”, không yêu cầu bạn ra ở một mình. Ai bắt bạn giữ bí mật với gia đình là kẻ gian.',
 decline:'Từ chối cuộc gọi video từ số lạ là hoàn toàn đúng. Cơ quan công an mời làm việc bằng giấy mời, không qua video call.',
 nodes:Object.assign({
  s:{say:[{sys:'📹 Hình ảnh người mặc đồ giống công an, nền phía sau là phòng làm việc. Hình hơi mờ, tiếng hơi rè.'},'Tôi là cán bộ điều tra. Tài khoản ngân hàng đứng tên bạn liên quan đường dây rửa tiền.','Đây là bí mật điều tra, bạn KHÔNG được nói với ai, kể cả bố mẹ.'], rush:true,
   ch:[['Dạ… em phải làm gì ạ?','r','Bạn đã bị kéo vào kịch bản dọa nạt. Không ai được phép bắt bạn giữ bí mật với gia đình.','s2'],
       ['Công an không làm việc qua video call. Tôi tắt máy.','g','Chuẩn! Tắt máy ngay, không tranh luận.','af1'],
       ['Anh cho tôi xin số hiệu, tôi sẽ lên công an phường để làm việc trực tiếp.','g','Rất tốt! Đề nghị làm việc trực tiếp tại trụ sở là cách khiến kẻ gian lộ mặt.','s2b']]},
  s2:{say:[{pic:'📄 “Lệnh bắt tạm giam” có tên và ảnh của bạn, đóng dấu đỏ.'},'Để chứng minh trong sạch, bạn phải chuyển toàn bộ tiền vào “tài khoản tạm giữ” của cơ quan điều tra.','Bạn hãy thuê một phòng khách sạn, ở một mình, không liên lạc với ai cho đến khi xong điều tra.'], rush:true,
   ch:[['Làm theo, đi thuê phòng một mình và chuyển tiền.','r','Đây là chiêu “bắt cóc online”: cô lập nạn nhân để tống tiền gia đình. Cực kỳ nguy hiểm.','endC'],
       ['Gọi ngay cho bố mẹ và tới công an phường gần nhất.','g','Đúng! Phá vỡ “bí mật” là cách thoát khỏi bẫy. Công an thật không có “tài khoản tạm giữ”.','endB']]},
  s2b:{say:['Không có thời gian! Nếu bạn không hợp tác ngay sẽ bị bắt trong hôm nay!'],
   ch:[['Tắt máy, kể cho gia đình và gọi 113.','g','Chính xác. Dọa “bắt ngay hôm nay” chính là dấu hiệu lừa đảo.','af1']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn biết công an không làm việc qua video call.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn đã bị dọa sợ nhưng kịp kể với gia đình. Đó là việc đúng nhất.'},
  endC:{end:'bad',t:'Bạn đã rơi vào bẫy “bắt cóc online”',x:'Kẻ gian sẽ dùng việc bạn “biến mất” để tống tiền gia đình. Nếu bạn hoặc bạn bè gặp chuyện này: liên lạc ngay với gia đình, gọi 113.'}
 }, AFTER('số điện thoại giả danh công an','endA'))},

{id:'nhamang', cat:'gov', ico:'📶', name:'Tổng đài CSKH', title:'Tổng đài gọi báo sắp khóa sim của bạn', mode:'call', col:'#c0392b',
 lesson:'Muốn xác thực thuê bao, hãy tự gọi tổng đài chính thức hoặc ra cửa hàng của nhà mạng. Không đọc OTP, không cài app theo hướng dẫn của người gọi.',
 decline:'Không nghe cuộc gọi lạ tự xưng nhà mạng là an toàn. Nếu lo, tự gọi số tổng đài in trên SIM hoặc web chính thức.',
 nodes:Object.assign({
  s:{say:['Alo, đây là tổng đài chăm sóc khách hàng. Thuê bao của quý khách chưa chuẩn hóa thông tin, sẽ bị KHÓA 2 CHIỀU sau 2 giờ nữa.','Quý khách cần xác thực sinh trắc học ngay qua đường link chúng tôi gửi nhé.'], rush:true,
   ch:[['Dạ, em làm ngay ạ.','r','Hối thúc “2 giờ nữa” là để bạn không kịp nghĩ.','s2'],
       ['Để tôi tự ra cửa hàng nhà mạng làm.','g','Chuẩn! Tự tới điểm giao dịch chính thức.','af1'],
       ['Cúp máy, gọi lại tổng đài chính thức để hỏi.','g','Gọi lại số chính thức là cách kiểm chứng tốt nhất.','af1']]},
  s2:{say:[{link:['Xác thực thuê bao - Sinh trắc học','xacthuc-thuebao.vn-app.top']},'Quý khách tải ứng dụng, quay mặt xác thực rồi đọc giúp mã 6 số vừa gửi về điện thoại nhé.'], rush:true,
   ch:[['Đọc mã 6 số cho tổng đài viên.','r','Mã OTP là chìa khóa tài khoản của bạn. Không ai được phép hỏi mã này.','endC'],
       ['Không ai được hỏi OTP. Tôi cúp máy.','g','Chính xác! Nhân viên thật không bao giờ hỏi OTP.','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn xác minh qua kênh chính thức của nhà mạng.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn đã cài app lạ. Hãy gỡ ngay, đổi mật khẩu ngân hàng và báo nhà mạng.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Có OTP và app lạ, kẻ gian có thể chiếm SIM, tài khoản ngân hàng. Gọi ngay ngân hàng để khóa tài khoản và báo công an.'}
 }, AFTER('số giả danh nhà mạng','endA'))},

{id:'phatnguoi', cat:'gov', ico:'🚦', name:'Cục CSGT', title:'Tin nhắn báo xe bạn bị phạt nguội', mode:'text', col:'#7b241c',
 lesson:'Cơ quan công an không thu tiền phạt qua link trong tin nhắn. Tra cứu vi phạm trên VNeID, VNeTraffic hoặc cổng dịch vụ công chính thức.',
 nodes:Object.assign({
  s:{say:['[CSGT] Phương tiện biển số 59X-xxx.xx vi phạm vượt đèn đỏ ngày 03/12. Mức phạt 4.000.000đ.','Nộp trong 24h được GIẢM 50%. Quá hạn sẽ tăng mức phạt và tước bằng lái:',{link:['Cổng nộp phạt trực tuyến','csgt-nopphat.gov-vn.cc']}], rush:true,
   ch:[['Bấm link nộp cho được giảm 50%.','r','Địa chỉ “gov-vn.cc” không phải trang .gov.vn. Đây là web giả.','s2'],
       ['Tra cứu trên VNeID xem có vi phạm thật không.','g','Rất tốt! Tra cứu bằng ứng dụng chính thức.','af1'],
       ['Mình còn chưa có xe máy mà? Bỏ qua.','g','Phát hiện điểm vô lý là đúng. Nên báo cáo tin nhắn rác tới 156.','af1']]},
  s2:{say:[{sys:'Trang giả yêu cầu nhập số thẻ ngân hàng, ngày hết hạn và mã OTP.'}], rush:true,
   ch:[['Nhập đủ thông tin thẻ và OTP.','r','Kẻ gian có đủ thông tin để rút sạch tài khoản.','endC'],
       ['Sao nộp phạt lại cần OTP? Thoát ra và tra trên VNeID.','g','Dừng lại đúng lúc!','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn tra cứu qua kênh chính thức.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn đã vào web giả nhưng chưa nhập thông tin thẻ. Lần sau đừng bấm link trong tin nhắn phạt nguội.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Gọi ngay ngân hàng để khóa thẻ, báo công an.'}
 }, AFTER('tin nhắn phạt nguội giả','endA'))},

// ---------------------------------------------------------------- NGƯỜI QUEN
{id:'banthan', cat:'friend', ico:'💛', name:'Ngọc Anh (bạn thân)', title:'Bạn thân nhắn hỏi mượn tiền gấp', mode:'text', col:'#e84393',
 lesson:'Tài khoản bạn bè có thể bị chiếm. Khi được hỏi mượn tiền qua tin nhắn, hãy gọi điện thoại thường (không qua app) để xác minh. Video call mờ, ngắn cũng có thể là giả (deepfake).',
 nodes:Object.assign({
  s:{say:['Ê bà ơi, cho tui mượn 2 triệu gấp được không 🥺','Tui đang ở bệnh viện, mẹ tui nhập viện mà tui quên mang thẻ. Chuyển vào số tài khoản này giúp tui nha, tên chủ tài khoản là anh họ tui.'], rush:true,
   ch:[['Chuyển liền, bạn thân mà.','r','Số tài khoản không phải tên bạn mình là dấu hiệu đáng ngờ.','s2'],
       ['Gọi điện thoại thường cho Ngọc Anh để hỏi.','g','Chính xác! Gọi số điện thoại bạn đã lưu là cách xác minh tốt nhất.','s2b'],
       ['Bà gọi video cho tui coi mặt cái.','y','Ý hay, nhưng ngày nay video cũng có thể bị làm giả bằng AI. Gọi điện thoại thường vẫn chắc hơn.','s2c']]},
  s2:{say:['Cảm ơn bà nhiều 😭 Mà bà chuyển thêm 3 triệu nữa được không, viện phí cao quá…'], rush:true,
   ch:[['Chuyển thêm cho bạn.','r','Kẻ gian sẽ đòi tiếp tới khi bạn nghi ngờ.','endC'],
       ['Để tui gọi điện cho bà trước đã.','g','Dừng lại và gọi xác minh, bạn sẽ biết nick đã bị hack.','endB']]},
  s2b:{say:[{sys:'Ngọc Anh nghe máy: “Hả? Tui đang ở nhà mà! Facebook tui bị hack từ sáng rồi!”'}],
   ch:[['Báo cáo tài khoản bị chiếm và nhắn bạn bè chung đừng chuyển tiền.','g','Tuyệt vời! Kẻ gian thường nhắn cho cả danh sách bạn bè.','af1']]},
  s2c:{say:[{sys:'📹 Cuộc gọi video chỉ kéo dài 5 giây: hình mặt Ngọc Anh mờ, giật, không có tiếng. Rồi tắt.'},'Mạng bệnh viện yếu quá bà ơi, thấy tui rồi đó, chuyển giúp tui nha 🙏'], rush:true,
   ch:[['Thấy mặt rồi, chuyển thôi.','r','Video mờ, giật, không tiếng là dấu hiệu của video giả (deepfake).','s2'],
       ['Video lạ quá, tui gọi số điện thoại của bà.','g','Rất tỉnh táo! Gọi điện thoại thường để xác minh.','s2b']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn xác minh qua điện thoại và phát hiện nick bị hack.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn đã mất 2 triệu. Báo ngân hàng, công an và cảnh báo bạn bè ngay.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Báo ngay cho ngân hàng để yêu cầu phong tỏa giao dịch, báo công an và giữ lại bằng chứng.'}
 }, AFTER('tài khoản bị chiếm của Ngọc Anh','endA'))},

{id:'mesodoi', cat:'friend', ico:'👩', name:'Số lạ: “Mẹ đây con”', title:'Số lạ xưng là mẹ, nhờ chuyển tiền', mode:'text', col:'#ca6f1e',
 lesson:'Khi người thân “đổi số” và cần tiền gấp, hãy gọi lại số cũ hoặc hỏi một câu chỉ người nhà mới biết.',
 nodes:Object.assign({
  s:{say:['Con ơi mẹ đây, điện thoại mẹ hỏng nên mẹ mượn số này.','Con chuyển giúp mẹ 1,5 triệu đóng tiền điện cho cô Hoa nhé, mẹ đang ở ngoài không chuyển được. Số tài khoản đây con.'], rush:true,
   ch:[['Chuyển luôn cho mẹ.','r','Chưa xác minh đây có phải mẹ không.','endC'],
       ['Gọi vào số cũ của mẹ, hoặc gọi bố hỏi.','g','Đúng! Gọi số cũ hoặc người nhà khác để xác minh.','s2'],
       ['Mẹ ơi, con mèo nhà mình tên gì?','g','Câu hỏi chỉ người nhà biết là cách xác minh hay.','s2b']]},
  s2:{say:[{sys:'Mẹ nghe máy số cũ bình thường: “Mẹ có nhắn gì đâu con!”'}],
   ch:[['Chặn số lạ, báo cho cả nhà biết.','g','Tuyệt vời!','af1']]},
  s2b:{say:['Thôi con đừng hỏi lung tung, mẹ đang gấp 😠'],
   ch:[['Không trả lời được thì con không chuyển. Con gọi bố.','g','Kẻ gian né câu hỏi chính là bằng chứng.','s2']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn xác minh trước khi chuyển tiền.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Báo ngay ngân hàng và công an, giữ lại tin nhắn.'}
 }, AFTER('số điện thoại lạ','endA'))},

// ---------------------------------------------------------------- MUA BÁN
{id:'banhang', cat:'shop', ico:'🧾', name:'Khách mua sách cũ', title:'Người lạ hỏi mua sách cũ bạn đang bán', mode:'text', col:'#566573',
 lesson:'Người mua thật chuyển khoản trực tiếp, không cần bạn bấm link “nhận tiền” hay nhập thông tin thẻ. Luôn kiểm tra tiền đã vào tài khoản bằng app ngân hàng, không tin ảnh chụp biên lai.',
 nodes:Object.assign({
  s:{say:['Chào bạn, mình mua bộ giáo trình bạn đăng bán nha, 400k đúng không? Mình chuyển khoản luôn.',{pic:'🧾 Ảnh chụp “Chuyển khoản thành công 400.000đ”'},'Mình chuyển qua ví rồi, bạn bấm link này nhận tiền nhé:',{link:['Nhận tiền chuyển khoản','vi-nhantien.online/nhan']}], rush:true,
   ch:[['Bấm link nhận tiền.','r','Người nhận tiền không bao giờ phải bấm link. Link này sẽ đòi thông tin thẻ, OTP.','s2'],
       ['Mở app ngân hàng của mình kiểm tra số dư.','g','Đúng! Chỉ tin số dư trong app ngân hàng của bạn.','s2b']]},
  s2:{say:[{sys:'Trang “nhận tiền” yêu cầu nhập tên đăng nhập ngân hàng, mật khẩu và mã OTP.'}], rush:true,
   ch:[['Nhập đủ để nhận tiền.','r','Bạn vừa giao chìa khóa tài khoản cho kẻ gian.','endC'],
       ['Nhận tiền mà đòi mật khẩu? Thoát ra ngay.','g','Đúng lúc! Không nhập gì cả.','endB']]},
  s2b:{say:[{sys:'App ngân hàng: không có giao dịch nào mới.'},'Bạn nhận được chưa? Gửi sách cho mình đi chứ 😤'],
   ch:[['Tiền chưa vào thì mình chưa gửi. Chặn và báo cáo.','g','Ảnh biên lai dễ làm giả. Bạn xử lý chuẩn!','af1']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn chỉ tin số dư trong app ngân hàng.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn đã vào trang giả nhưng chưa nhập gì. Lần sau, đừng bấm link “nhận tiền”.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Gọi ngay ngân hàng khóa tài khoản, đổi mật khẩu, báo công an.'}
 }, AFTER('tài khoản người mua giả','endA'))},

{id:'phongtro', cat:'shop', ico:'🏠', name:'Chủ trọ Hải', title:'Chủ trọ mời thuê phòng giá rẻ', mode:'text', col:'#117a65',
 lesson:'Chỉ đặt cọc phòng trọ khi đã xem phòng tận nơi, gặp chủ nhà và có giấy biên nhận. Giá rẻ bất thường + đòi cọc gấp là dấu hiệu lừa đảo.',
 nodes:Object.assign({
  s:{say:['Phòng 25m² gần trường, full nội thất, 1,8 triệu/tháng nha em 😊','Nhiều bạn hỏi lắm, em cọc trước 2 triệu để anh giữ phòng. Anh đang ở quê nên không dẫn xem được.'], rush:true,
   ch:[['Rẻ quá, cọc luôn kẻo mất.','r','Rẻ bất thường, không cho xem phòng, đòi cọc gấp: đủ 3 dấu hiệu lừa đảo.','endC'],
       ['Em muốn xem phòng trực tiếp rồi mới cọc ạ.','g','Chuẩn! Không xem tận nơi thì không cọc.','s2'],
       ['Anh gửi em thêm video phòng được không?','y','Video có thể lấy từ bài đăng khác. Vẫn cần xem tận nơi.','s2']]},
  s2:{say:['Thôi em cọc 500k thôi cũng được, anh nhờ người dẫn em xem sau.','Anh để cho em giá tốt nhất rồi đó.'], rush:true,
   ch:[['Chưa xem phòng em không cọc đồng nào ạ.','g','Kiên quyết là đúng!','af1'],
       ['Ok 500k thì được.','r','Cọc ít hay nhiều thì cũng là mất tiền cho kẻ gian.','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn chỉ cọc khi đã xem phòng tận nơi.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn mất 500k tiền cọc. Hãy báo cáo bài đăng để người khác không bị lừa.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Mất 2 triệu tiền cọc. Giữ lại tin nhắn, biên lai và báo công an.'}
 }, AFTER('tài khoản “chủ trọ”','endA'))},

{id:'shipper', cat:'shop', ico:'📦', name:'Shipper Giao Hàng', title:'Shipper gọi giao đơn hàng bạn không đặt', mode:'call', col:'#d35400',
 lesson:'Không nhận đơn hàng mình không đặt. Không cài app theo hướng dẫn của người lạ, nhất là file .apk gửi qua tin nhắn.',
 decline:'Bạn không nghe máy, shipper thật sẽ nhắn tin hoặc gọi lại. Không sao cả.',
 nodes:Object.assign({
  s:{say:['Alo em ơi, anh shipper nè. Có đơn hàng COD 380k giao cho em, em xuống nhận nha.'],
   ch:[['Em có đặt gì đâu ạ? Em không nhận.','g','Không đặt thì không nhận. Đơn “ảo” COD rất phổ biến.','s2'],
       ['Dạ chắc ai tặng, để em xuống trả tiền.','r','Trả tiền cho đơn mình không đặt là mất tiền oan.','endB']]},
  s2:{say:['Vậy em hủy đơn giúp anh nha, không anh bị phạt. Em tải app này về, bấm hủy đơn là được.',{link:['App Hủy đơn giao hàng','huydon-giaohang.apk']}], rush:true,
   ch:[['Tải app để giúp anh shipper.','r','App .apk lạ có thể chiếm quyền điều khiển điện thoại, đọc tin nhắn OTP.','endC'],
       ['Em không đặt nên không cần hủy. Em cúp máy.','g','Chuẩn! Bạn không có nghĩa vụ cài gì cả.','af1']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn không nhận đơn lạ, không cài app lạ.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn mất 380k cho món hàng không đặt. Lần sau hãy từ chối nhận.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Gỡ app ngay, ngắt mạng, gọi ngân hàng khóa tài khoản và mang máy tới cửa hàng kiểm tra.'}
 }, AFTER('số điện thoại shipper giả','endA'))},

// ---------------------------------------------------------------- TRÚNG THƯỞNG & VAY
{id:'trungthuong', cat:'prize', ico:'🎁', name:'Fanpage Tri ân Khách hàng', title:'Fanpage báo bạn trúng thưởng iPhone', mode:'text', col:'#c0392b',
 lesson:'Không tham gia thì không thể trúng. Giải thưởng thật không bắt đóng “phí vận chuyển”, “thuế thu nhập” trước khi nhận.',
 nodes:Object.assign({
  s:{say:['🎉 CHÚC MỪNG! Bạn là 1 trong 10 khách hàng may mắn trúng iPhone 17 Pro Max!','Bạn chỉ cần đóng 690.000đ phí vận chuyển + bảo hiểm hàng hóa. Hạn chót 23h59 hôm nay!'], rush:true,
   ch:[['Trúng iPhone mà chỉ mất 690k, đóng luôn!','r','Bạn chưa tham gia chương trình nào. “Phí nhận thưởng” là mồi.','s2'],
       ['Mình không tham gia chương trình nào cả. Bỏ qua.','g','Đúng!','af1'],
       ['Kiểm tra fanpage: mới lập 2 tuần, đổi tên 3 lần.','g','Kiểm tra lịch sử trang là cách nhận diện fanpage giả rất tốt.','af1']]},
  s2:{say:['Đã nhận phí ✅ Hệ thống báo bạn cần đóng thêm 10% thuế thu nhập = 3.500.000đ để xuất kho.'], rush:true,
   ch:[['Đóng thêm thuế.','r','Không bao giờ có chiếc iPhone nào cả.','endC'],
       ['Mình dừng lại, đây là lừa đảo.','g','Đúng lúc!','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn không tin vào giải thưởng “trên trời rơi xuống”.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Mất 690k, nhưng bạn đã dừng lại.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Báo công an, giữ lại biên lai chuyển khoản.'}
 }, AFTER('fanpage giả','endA'))},

{id:'vaytien', cat:'prize', ico:'💳', name:'Vay Nhanh Sinh Viên', title:'Người lạ mời vay tiền không cần thế chấp', mode:'text', col:'#6c3483',
 lesson:'Vay qua app, fanpage không rõ nguồn gốc có thể là tín dụng đen hoặc lừa đảo. Không chuyển “phí giải ngân”, “phí bảo hiểm”. Khi khó khăn, hỏi Phòng Công tác sinh viên về chương trình vay vốn chính thức.',
 nodes:Object.assign({
  s:{say:['Sinh viên cần tiền gấp? Vay 10 triệu chỉ cần căn cước, duyệt 5 phút, không thẩm định 💸','Bạn gửi ảnh căn cước 2 mặt + ảnh danh bạ điện thoại để duyệt hồ sơ nhé.'],
   ch:[['Gửi ảnh căn cước và danh bạ.','r','Danh bạ bị dùng để “khủng bố” người thân khi đòi nợ. Không bao giờ cho app vay truy cập danh bạ.','s2'],
       ['Sao vay tiền lại cần danh bạ? Mình không vay nữa.','g','Rất tỉnh táo!','af1'],
       ['Hỏi Phòng Công tác sinh viên về vay vốn sinh viên chính thức.','g','Chương trình vay vốn chính thức qua Ngân hàng Chính sách xã hội an toàn hơn nhiều.','af1']]},
  s2:{say:['Hồ sơ đã duyệt ✅ Bạn chuyển 1.200.000đ phí bảo hiểm khoản vay để giải ngân nhé.'], rush:true,
   ch:[['Chuyển phí bảo hiểm.','r','Không có khoản vay nào được giải ngân cả.','endC'],
       ['Vay mà phải đóng tiền trước? Mình dừng lại.','g','Đúng! Đã lộ giấy tờ, hãy báo công an và cảnh báo người thân.','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn biết vay qua kênh chính thức.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Giấy tờ và danh bạ đã bị lộ. Báo người thân để họ không hoảng nếu bị gọi điện đe dọa.'},
  endC:{end:'bad',t:'Bạn đã bị lừa',x:'Báo công an, cảnh báo người thân trong danh bạ.'}
 }, AFTER('fanpage “Vay Nhanh Sinh Viên”','endA'))},

// ---------------------------------------------------------------- TÀI KHOẢN
{id:'otp', cat:'acc', ico:'🔢', name:'Minh Khôi (bạn cùng lớp)', title:'Bạn cùng lớp nhờ gửi lại mã OTP', mode:'text', col:'#2874a6',
 lesson:'Mã OTP gửi tới điện thoại của bạn là để mở tài khoản CỦA BẠN. Không ai “lỡ gửi nhầm” OTP cả. Không bao giờ đưa OTP cho người khác, kể cả bạn bè.',
 nodes:Object.assign({
  s:{say:['Ơ Khôi đây, tui đăng nhập Zalo trên máy mới mà lỡ để số của bà nhận mã 😅','Bà gửi giúp tui cái mã 6 số vừa nhắn về máy bà nha, gấp lắm.'], rush:true,
   ch:[['Gửi mã giúp bạn.','r','Mã đó là để đăng nhập Zalo CỦA BẠN. Gửi đi là mất tài khoản.','s2'],
       ['Mã gửi về máy tui là của tài khoản tui. Không gửi đâu.','g','Chính xác!','s2b'],
       ['Gọi điện cho Khôi hỏi xem có thật không.','g','Xác minh là đúng, nhưng dù là Khôi thật cũng không được gửi OTP.','s2b']]},
  s2:{say:[{sys:'Bạn bị đăng xuất khỏi Zalo. Tài khoản của bạn bắt đầu nhắn tin mượn tiền cả danh sách bạn bè…'}],
   ch:[['Mượn điện thoại người thân, báo cho bạn bè ngay và lấy lại tài khoản.','g','Đúng! Cảnh báo bạn bè thật nhanh, rồi khôi phục tài khoản qua kênh chính thức.','endB']]},
  s2b:{say:['Trời ơi bạn bè mà không tin nhau à 😒'],
   ch:[['Bạn bè cũng không đưa OTP. Chặn tài khoản này.','g','Kẻ gian dùng tình bạn để gây áp lực. Bạn giữ vững nguyên tắc rất tốt!','af1']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn giữ mã OTP cho riêng mình.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Tài khoản đã bị chiếm, nhưng bạn đã cảnh báo kịp bạn bè. Bật xác thực 2 lớp sau khi lấy lại tài khoản.'}
 }, AFTER('tài khoản giả danh Minh Khôi','endA'))},

{id:'binhchon', cat:'acc', ico:'🗳️', name:'Thảo Nhi', title:'Bạn nhờ đăng nhập để bình chọn cuộc thi', mode:'text', col:'#1f618d',
 lesson:'Trang đòi đăng nhập Facebook lại để “bình chọn” thường là trang giả lấy mật khẩu. Kiểm tra kỹ địa chỉ trang, bật xác thực 2 lớp.',
 nodes:Object.assign({
  s:{say:['Ơi bình chọn giúp em gái mình thi Gương mặt Sinh viên với 🥰 Bấm vào đây nha:',{link:['Bình chọn Gương mặt Sinh viên 2026','binhchon-guongmat.web.app']}],
   ch:[['Bấm vào bình chọn.','y','Bấm link lạ đã có rủi ro, hãy xem kỹ trang đó đòi gì.','s2'],
       ['Bình chọn gì mà link lạ vậy? Mình hỏi Nhi qua điện thoại.','g','Xác minh trước khi bấm là phản xạ tốt.','af1']]},
  s2:{say:[{sys:'Trang hiện khung “Đăng nhập Facebook để bình chọn”, địa chỉ vẫn là binhchon-guongmat.web.app.'}], rush:true,
   ch:[['Nhập email và mật khẩu Facebook.','r','Địa chỉ không phải facebook.com. Mật khẩu của bạn đã rơi vào tay kẻ gian.','endC'],
       ['Đây không phải facebook.com. Đóng trang ngay.','g','Đúng! Luôn nhìn thanh địa chỉ trước khi nhập mật khẩu.','endB']]},
  endA:{end:'safe',t:'Bạn đã không mắc bẫy!',x:'Bạn xác minh trước khi bấm link.'},
  endB:{end:'warn',t:'Suýt nữa thì nguy!',x:'Bạn đã bấm link lạ nhưng không nhập mật khẩu. Nhắc Nhi rằng tài khoản có thể đã bị hack.'},
  endC:{end:'bad',t:'Bạn đã bị chiếm tài khoản',x:'Đổi mật khẩu ngay, đăng xuất khỏi mọi thiết bị, bật xác thực 2 lớp và báo bạn bè.'}
 }, AFTER('tài khoản Thảo Nhi bị chiếm','endA'))},

// ---------------------------------------------------------------- TIN THẬT
{id:'covan', cat:'school', ico:'📚', name:'Cô Thu - Cố vấn học tập', title:'Cô cố vấn nhắc bạn đăng ký học phần', mode:'text', col:'#2e86c1', legit:true,
 lesson:'Không phải tin nhắn nào cũng là lừa đảo. Tin nhắn thật không đòi tiền, không đòi mật khẩu, không gửi link lạ, chỉ nhắc bạn tự vào kênh chính thức.',
 nodes:{
  s:{say:['Chào các em lớp K50. Cổng đăng ký học phần sẽ mở từ 8h sáng thứ Hai.','Các em tự đăng nhập cổng thông tin của trường để đăng ký, có thắc mắc thì gặp cô ở văn phòng khoa nhé.'],
   ch:[['Dạ em cảm ơn cô, em sẽ tự vào cổng chính thức ạ.','g','Đúng rồi! Tin nhắn không có link, không đòi gì, chỉ hướng dẫn dùng kênh chính thức.','e'],
       ['Chặn và báo cáo lừa đảo ngay!','y','Tin nhắn này không có dấu hiệu lừa đảo. Cảnh giác là tốt nhưng cần phân biệt để không bỏ lỡ thông báo thật.','e2']]},
  e:{end:'safe',t:'Bạn phân biệt rất tốt!',x:'Tin nhắn thật: không link lạ, không hối thúc, không đòi tiền hay mật khẩu.'},
  e2:{end:'warn',t:'Cẩn thận quá mức rồi!',x:'Đây là tin nhắn thật của cố vấn học tập. Hãy dựa vào dấu hiệu cụ thể: link lạ, đòi tiền, đòi OTP, hối thúc.'}
 }},
{id:'muonvo', cat:'friend', ico:'📒', name:'Gia Huy (bạn cùng nhóm)', title:'Bạn cùng nhóm hỏi mượn vở ghi', mode:'text', col:'#e84393', legit:true,
 lesson:'Một tin nhắn bình thường từ bạn bè, không liên quan tiền bạc hay tài khoản, thì không cần nghi ngờ quá mức.',
 nodes:{
  s:{say:['Ê mai cho tui mượn vở ghi môn Tâm lý học nha, hôm qua tui nghỉ ốm 🤧','Mai gặp ở thư viện lúc 9h nhé!'],
   ch:[['Ok, mai mình mang cho.','g','Đây là tin nhắn bình thường: không đòi tiền, không link, hẹn gặp trực tiếp.','e'],
       ['Gửi mình mã OTP để chứng minh là Huy thật đi.','r','Không bao giờ yêu cầu hay gửi OTP, kể cả để “kiểm tra” người khác.','e2']]},
  e:{end:'safe',t:'Bạn phân biệt rất tốt!',x:'Không phải ai nhắn tin cũng là kẻ gian.'},
  e2:{end:'warn',t:'Không nên làm vậy!',x:'Đòi OTP của người khác cũng là hành vi nguy hiểm. Mã OTP chỉ dành cho chủ tài khoản.'}
 }}
];
