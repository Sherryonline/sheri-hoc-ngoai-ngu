// Nội dung có sẵn: bài kiểm tra tiếng Anh và một bài học dự phòng cho mỗi ngôn ngữ.
// Câu kiểm tra: l = trình độ, say = câu nghe (nếu có), q = câu hỏi, o = lựa chọn (đáp án đúng luôn đứng đầu, trang tự xáo trộn).
const TEST_EN=[
{l:'A1',say:"Hi, I'm Anna. I live in London with my brother.",q:'Anna sống với ai?',o:['Anh hoặc em trai','Bố mẹ','Bạn bè']},
{l:'A1',q:'She ___ a teacher.',o:['is','are','be']},
{l:'A1',q:'What time ___ you get up?',o:['do','does','are']},
{l:'A2',say:"The train was late, so I took a taxi to the office.",q:'Người nói đến văn phòng bằng gì?',o:['Taxi','Tàu','Đi bộ']},
{l:'A2',q:'Yesterday I ___ my old friend at the market.',o:['met','meet','have met']},
{l:'A2',q:'This bag is ___ than that one.',o:['cheaper','more cheap','cheapest']},
{l:'B1',say:"I was going to call you last night, but my phone died before I could.",q:'Tối qua chuyện gì xảy ra?',o:['Người nói định gọi nhưng điện thoại hết pin','Người nói gọi nhưng không ai nghe','Người nói quên gọi']},
{l:'B1',q:"I've lived here ___ 2019.",o:['since','for','from']},
{l:'B1',q:'If it rains tomorrow, we ___ at home.',o:['will stay','would stay','stayed']},
{l:'B2',say:"You'd have been better off taking the earlier flight, to be honest.",q:'Người nói nghĩ gì?',o:['Đáng lẽ bạn nên đi chuyến sớm hơn','Bạn đã đúng khi đi chuyến sớm','Bạn nên đi chuyến muộn hơn']},
{l:'B2',q:'By the time we arrived, the film ___.',o:['had already started','has already started','already starts']},
{l:'B2',q:'The meeting has been put ___ until next week.',o:['off','out','up']},
{l:'C1',say:"It's not that the plan won't work. I just think we're glossing over the cost.",q:'Người nói lo điều gì?',o:['Mọi người đang lướt qua vấn đề chi phí','Kế hoạch chắc chắn thất bại','Chi phí đã được tính quá kỹ']},
{l:'C1',q:'Hardly ___ sat down when the phone rang.',o:['had I','I had','did I']},
{l:'C1',q:'Her argument was so ___ that nobody could find a flaw in it.',o:['watertight','clear-cut off','longwinded']}
];
const BUILTIN={
en:{title:'Dời một cuộc họp',pic:'📅💬👩‍💼',lines:[
{who:'Maya',text:"Hey, do you have a minute? It's about tomorrow's meeting.",vi:'Này, bạn có rảnh một phút không? Về cuộc họp ngày mai.'},
{who:'Tom',text:"Sure. What's up?",vi:'Có chứ. Có chuyện gì vậy?'},
{who:'Maya',text:"I'm running behind on the report. Could we push it back to Thursday?",vi:'Mình đang trễ tiến độ báo cáo. Mình dời sang thứ Năm được không?'},
{who:'Tom',text:"Thursday works for me, as long as it's before noon.",vi:'Thứ Năm thì được, miễn là trước buổi trưa.'},
{who:'Maya',text:"Perfect. I'll send out a new invite.",vi:'Tuyệt. Mình sẽ gửi lời mời mới.'}],
question:{q:'Vì sao Maya muốn dời cuộc họp?',options:['Báo cáo chưa xong','Thứ Năm là ngày nghỉ','Tom bị ốm'],answer:0,why:'"Running behind on the report" nghĩa là đang trễ tiến độ báo cáo.'},
words:[{term:'run behind',reading:'/rʌn bɪˈhaɪnd/',vi:'trễ tiến độ',pic:'🏃💨📋',hook:'Bạn chạy (run) ở phía sau (behind) công việc, đuổi mãi không kịp.',life:'Kẹt xe Nguyễn Trãi, nhắn sếp: "I\'m running behind."',example:"We're running behind schedule."},{term:'push back',reading:'/pʊʃ bæk/',vi:'dời lại muộn hơn',pic:'📅👉',hook:'Đẩy (push) cuộc hẹn lùi về sau (back) trên tờ lịch.',life:'Hẹn cà phê mà trời mưa: "Can we push it back?"',example:'Can we push the call back an hour?'},{term:'as long as',reading:'/əz lɒŋ əz/',vi:'miễn là',pic:'🤝✅',hook:'Dài (long) chừng nào điều kiện còn đúng thì vẫn được.',life:'Mẹ cho đi chơi, as long as bạn về trước 10 giờ.',example:"It's fine as long as you tell me first."}],
pattern:{form:'Could we + động từ nguyên mẫu…?',vi:'Đề nghị lịch sự, mềm hơn "Can we".',example:'Could we meet a bit later?'},
notes:['"What\'s up" nối thành "wʌ-tsʌp".','Trong "push it back", âm cuối của "push" nối sang "it". Đọc cả cụm liền một hơi.','Đừng bỏ âm /s/ cuối trong "works" và "minutes".'],
role:{scene:'Bạn cần dời buổi hẹn với đồng nghiệp Tom sang ngày khác. Hãy xin dời và đưa lý do.',opener:"Hi! Are we still on for our meeting tomorrow?",vi:'Chào! Mai mình vẫn họp chứ?',hints:[{text:"I'm sorry, but could we push it back to Friday?",reading:'',vi:'Xin lỗi, mình dời sang thứ Sáu được không?'}],model:"I'm sorry, but I'm running behind on my work. Could we push it back to Friday?"}},
zh:{title:'Chào hỏi và giới thiệu tên',pic:'👋🧑‍🤝‍🧑🇻🇳',lines:[
{who:'Lan',text:'你好！',reading:'Nǐ hǎo!',vi:'Xin chào!'},
{who:'Wang',text:'你好！你叫什么名字？',reading:'Nǐ hǎo! Nǐ jiào shénme míngzi?',vi:'Xin chào! Bạn tên là gì?'},
{who:'Lan',text:'我叫兰。我是越南人。',reading:'Wǒ jiào Lán. Wǒ shì Yuènán rén.',vi:'Mình tên là Lan. Mình là người Việt Nam.'},
{who:'Wang',text:'很高兴认识你！',reading:'Hěn gāoxìng rènshi nǐ!',vi:'Rất vui được quen bạn!'}],
question:{q:'Lan là người nước nào?',options:['Việt Nam','Trung Quốc','Pháp'],answer:0,why:'越南 (Yuènán) là "Việt Nam", đúng âm Hán Việt "Việt Nam".'},
words:[{term:'你好',reading:'nǐ hǎo',vi:'xin chào',pic:'👋😊',hv:'nhĩ hảo',hook:'你 là bạn, 好 là tốt: chúc bạn tốt lành.',life:'Chào nhân viên trong quán lẩu Trung Quốc.',example:'你好！'},{term:'叫',reading:'jiào',vi:'gọi là, tên là',pic:'🗣️🏷️',hv:'khiếu',hook:'Có 口 (miệng) bên trái, vì gọi tên phải dùng miệng.',life:'Giới thiệu tên khi gặp bạn mới.',example:'我叫兰。'},{term:'越南',reading:'Yuènán',vi:'Việt Nam',pic:'🇻🇳',hv:'Việt Nam',hook:'Đọc gần như "Duyê-nán", đúng hai chữ Việt Nam.',life:'Có trên tem hàng: 越南制造, sản xuất tại Việt Nam.',example:'我是越南人。'}],
pattern:{form:'我叫 + tên',vi:'Nói tên của mình: "Mình tên là…"',example:'我叫兰。'},
notes:['"nǐ hǎo" có hai thanh 3 đi liền, nên khi nói thành "ní hǎo".','Thanh 1 đọc cao và ngang, không lên xuống.','"shì" đọc cong lưỡi, gần giống "sư".'],
role:{scene:'Bạn gặp một người bạn mới. Hãy chào và nói tên mình. Gõ pinyin cũng được.',opener:'你好！你叫什么名字？',reading:'Nǐ hǎo! Nǐ jiào shénme míngzi?',vi:'Xin chào! Bạn tên là gì?',hints:[{text:'你好！我叫…',reading:'Nǐ hǎo! Wǒ jiào…',vi:'Xin chào! Mình tên là…'}],model:'你好！我叫兰。很高兴认识你！'}},
fr:{title:'Gọi đồ ở quán cà phê',pic:'🥐☕🗼',lines:[
{who:'Paul',text:'Bonjour ! Vous désirez ?',vi:'Xin chào! Bạn dùng gì ạ?'},
{who:'Linh',text:"Bonjour. Je voudrais un café, s'il vous plaît.",vi:'Xin chào. Cho tôi một cà phê ạ.'},
{who:'Paul',text:'Très bien. Et avec ça ?',vi:'Vâng. Còn gì nữa không ạ?'},
{who:'Linh',text:"C'est tout, merci.",vi:'Hết rồi, cảm ơn.'}],
question:{q:'Linh gọi gì?',options:['Một cà phê','Một trà','Một bánh sừng bò'],answer:0,why:'"Un café" là một cà phê. "Café" là danh từ giống đực nên dùng "un".'},
words:[{term:'bonjour',reading:'/bɔ̃ʒuʁ/',vi:'xin chào (ban ngày)',pic:'🥖👋',hook:'"Bon" là tốt, "jour" là ngày: chúc ngày tốt lành.',life:'Ở Pháp, bước vào cửa hàng nào cũng nên nói câu này.',example:'Bonjour, madame.'},{term:'je voudrais',reading:'/ʒə vudʁɛ/',vi:'tôi muốn (lịch sự)',pic:'🙋☕',hook:'Gọi món mà nói câu này thì lịch sự như "cho tôi xin".',life:'Dùng khi mua bánh mì, vé tàu, cà phê.',example:'Je voudrais un thé.'},{term:'un café',reading:'/œ̃ kafe/',vi:'một cà phê (giống đực)',pic:'☕',hook:'Tiếng Việt mượn chữ này: cà phê.',life:'Gọi "un café" ở Pháp, bạn sẽ nhận một tách espresso nhỏ.',example:"Un café, s'il vous plaît."}],
pattern:{form:"Je voudrais + un / une + danh từ",vi:'Gọi món hoặc xin thứ gì một cách lịch sự.',example:'Je voudrais une baguette.'},
notes:['Chữ "s" cuối trong "voudrais" là chữ câm.','"C\'est tout" đọc liền thành "xê tu", "t" cuối câm.','"on" trong "bonjour" là âm mũi, không khép môi thành "n".'],
role:{scene:'Bạn vào quán cà phê ở Paris. Hãy chào và gọi một món.',opener:'Bonjour ! Vous désirez ?',vi:'Xin chào! Bạn dùng gì ạ?',hints:[{text:"Bonjour. Je voudrais un café, s'il vous plaît.",reading:'',vi:'Xin chào. Cho tôi một cà phê ạ.'}],model:"Bonjour. Je voudrais un café, s'il vous plaît."}}
};
