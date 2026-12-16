// 20-day curriculum, part 1 (days 1-10). Line format: phrase|meaning|English example|Vietnamese example
// Dialogue format: speaker|English|Vietnamese
window.LESSONS=window.LESSONS||[];
window.LESSONS.push(
{title:"Chào hỏi & làm quen",topic:"Đời sống",scene:"Tình cờ gặp lại hàng xóm",roleA:"your neighbor you haven't seen in a while",
w:`How's it going?|dạo này sao rồi|Hey Tom, how's it going?|Chào Tom, dạo này sao rồi?
Not bad|cũng ổn|Not bad, thanks. You?|Cũng ổn, cảm ơn. Còn bạn?
Long time no see|lâu rồi không gặp|Long time no see! You look great.|Lâu rồi không gặp! Trông bạn khỏe ghê.
What have you been up to?|dạo này làm gì|So what have you been up to lately?|Vậy dạo này bạn làm gì?
Same old, same old|vẫn vậy thôi|Same old, same old. Work and sleep.|Vẫn vậy thôi. Đi làm rồi ngủ.
Nice to meet you|rất vui được gặp bạn|Nice to meet you, I'm Linh.|Rất vui được gặp bạn, mình là Linh.
I've heard a lot about you|nghe kể về bạn nhiều|I've heard a lot about you from Mai.|Mình nghe Mai kể về bạn nhiều lắm.
Where are you from?|bạn từ đâu tới|Where are you from originally?|Quê bạn ở đâu?
What do you do?|bạn làm nghề gì|What do you do for a living?|Bạn làm nghề gì?
How do you know...?|sao bạn quen...|How do you know Nam?|Sao bạn quen Nam vậy?
small talk|chuyện xã giao|I'm not great at small talk.|Mình không giỏi nói chuyện xã giao lắm.
awkward|ngượng, khó xử|That was a little awkward.|Lúc đó hơi ngượng.
catch up|gặp nói chuyện, hỏi han|We should catch up over coffee.|Mình nên đi cà phê nói chuyện.
keep in touch|giữ liên lạc|Let's keep in touch.|Mình giữ liên lạc nha.
Take care|bảo trọng|Take care, see you soon!|Bảo trọng nhé, sớm gặp lại!
See you around|gặp lại sau|Okay, see you around!|Ok, gặp lại sau nhé!
I gotta go|mình phải đi rồi|Sorry, I gotta go. My bus is here.|Xin lỗi, mình phải đi rồi. Xe buýt tới.
Talk to you later|nói chuyện sau|I'll talk to you later.|Mình nói chuyện sau nhé.
Pretty good|khá ổn|Pretty good, actually. I just got back from a trip.|Khá ổn đó. Mình vừa đi du lịch về.
How was your weekend?|cuối tuần thế nào|How was your weekend?|Cuối tuần của bạn thế nào?
Nothing much|không có gì đặc biệt|Nothing much, I just stayed home.|Không có gì đặc biệt, mình ở nhà thôi.
Good to see you|gặp bạn vui quá|It's so good to see you again.|Gặp lại bạn vui quá.
What a small world!|trái đất tròn thật|You know him too? What a small world!|Bạn cũng quen anh ấy à? Trái đất tròn thật!
neighbor|hàng xóm|She's my new neighbor.|Cô ấy là hàng xóm mới của mình.
introduce|giới thiệu|Let me introduce you to my friend.|Để mình giới thiệu bạn với bạn mình.
You look familiar|trông quen quen|You look familiar. Have we met before?|Trông bạn quen quen. Mình gặp nhau chưa nhỉ?
I'm doing well|mình khỏe|I'm doing well, thanks for asking.|Mình khỏe, cảm ơn đã hỏi.
How's your family?|gia đình bạn khỏe không|How's your family doing?|Gia đình bạn dạo này khỏe không?
Say hi to...|gửi lời chào...|Say hi to your mom for me.|Gửi lời chào mẹ bạn giúp mình nhé.
Have a good one|chúc một ngày tốt lành|Thanks! Have a good one.|Cảm ơn! Chúc một ngày tốt lành.`,
d:`A|Hey! Long time no see. How's it going?|Chào! Lâu rồi không gặp. Dạo này sao rồi?
B|Not bad, thanks. How about you?|Cũng ổn, cảm ơn. Còn bạn?
A|Pretty good. So what have you been up to lately?|Khá ổn. Dạo này bạn làm gì?
B|Same old, same old. Work and sleep, mostly.|Vẫn vậy thôi. Chủ yếu đi làm rồi ngủ.
A|Ha, I know the feeling. How was your weekend?|Haha, mình hiểu mà. Cuối tuần thế nào?
B|Nothing much, I just stayed home. How's your family?|Không có gì đặc biệt, mình ở nhà thôi. Gia đình bạn khỏe không?
A|They're doing well. My sister just moved here, actually.|Mọi người khỏe. Thật ra em gái mình mới chuyển tới đây.
B|Oh nice! Say hi to her for me.|Hay quá! Gửi lời chào em ấy giúp mình nhé.
A|Will do. We should catch up over coffee sometime.|Chắc chắn rồi. Bữa nào mình đi cà phê nói chuyện nhé.
B|Definitely. Sorry, I gotta go. Take care!|Chắc chắn rồi. Xin lỗi, mình phải đi rồi. Bảo trọng nhé!`},

{title:"Cảm xúc & phản ứng",topic:"Đời sống",scene:"Bạn thân báo tin vui",roleA:"a close friend sharing good news",
w:`I'm exhausted|mệt lả|I'm exhausted after that workout.|Tập xong mình mệt lả luôn.
stressed out|căng thẳng|I've been so stressed out lately.|Dạo này mình căng thẳng quá.
That's awesome!|tuyệt quá|You got the job? That's awesome!|Bạn được nhận rồi hả? Tuyệt quá!
No way!|thật hả, không thể nào|No way! You met her in person?|Không thể nào! Bạn gặp cô ấy ngoài đời hả?
I'm so excited|háo hức quá|I'm so excited about the trip.|Mình háo hức chuyến đi quá.
I can't wait|mong quá, không đợi nổi|I can't wait to see you!|Mình mong gặp bạn quá!
That sucks|chán thật, tệ thật|You missed the concert? That sucks.|Bạn lỡ buổi hòa nhạc hả? Chán thật.
I'm sorry to hear that|rất tiếc khi nghe vậy|I'm sorry to hear that. Is he okay?|Mình rất tiếc khi nghe vậy. Anh ấy ổn không?
I'm fed up with|chán ngấy|I'm fed up with this traffic.|Mình chán ngấy cảnh kẹt xe này rồi.
annoyed|bực mình|I'm a bit annoyed with him.|Mình hơi bực anh ta.
relieved|nhẹ nhõm|I'm so relieved it's over.|Xong rồi, mình nhẹ cả người.
nervous|hồi hộp, lo|I'm nervous about the interview.|Mình hồi hộp vụ phỏng vấn quá.
embarrassing|xấu hổ, ngại|That was so embarrassing.|Vụ đó xấu hổ thật.
It's not a big deal|có gì to tát đâu|Relax, it's not a big deal.|Bình tĩnh, có gì to tát đâu.
I'm in a good mood|tâm trạng đang vui|I'm in a really good mood today.|Hôm nay mình đang vui lắm.
I'm not in the mood|không có hứng|I'm not in the mood to go out.|Mình không có hứng đi chơi.
hilarious|buồn cười quá|That video is hilarious.|Video đó buồn cười quá.
I'm kind of bored|hơi chán|I'm kind of bored. Let's do something.|Mình hơi chán. Làm gì đi.
freaking out|hoảng, cuống lên|I was freaking out when I lost my phone.|Mình hoảng hết hồn khi mất điện thoại.
calm down|bình tĩnh lại|Calm down, we still have time.|Bình tĩnh, mình vẫn còn thời gian.
I feel bad|thấy áy náy|I feel bad for canceling again.|Mình thấy áy náy vì lại hủy hẹn.
Good for you!|mừng cho bạn|You quit smoking? Good for you!|Bạn bỏ thuốc rồi hả? Mừng cho bạn!
That's a relief|may quá|You found your wallet? That's a relief.|Bạn tìm thấy ví rồi à? May quá.
I'm proud of you|tự hào về bạn|You did great. I'm proud of you.|Bạn làm tốt lắm. Mình tự hào về bạn.
Seriously?|thật hả, nghiêm túc hả|Seriously? He said that?|Thật hả? Anh ta nói vậy à?
I'm over it|mình hết bận tâm rồi|It's fine, I'm over it now.|Không sao, giờ mình hết để ý rồi.
It drives me crazy|làm mình phát điên|The noise drives me crazy.|Tiếng ồn đó làm mình phát điên.
What a shame|tiếc thật|It's closed today? What a shame.|Hôm nay đóng cửa à? Tiếc thật.
thrilled|vui sướng, rất phấn khởi|I'm thrilled with the results.|Mình rất phấn khởi với kết quả.
Cheer up|vui lên nào|Cheer up! Tomorrow's another day.|Vui lên nào! Mai lại là ngày mới.`,
d:`A|Guess what? I got the job!|Đoán xem? Mình được nhận việc rồi!
B|No way! That's awesome!|Thật hả! Tuyệt quá!
A|I know! I was so nervous about the interview.|Đúng vậy! Mình hồi hộp vụ phỏng vấn lắm.
B|I'm so proud of you. When do you start?|Mình tự hào về bạn lắm. Khi nào bạn bắt đầu?
A|Next Monday. I'm excited, but kind of stressed out too.|Thứ Hai tới. Mình háo hức mà cũng hơi căng thẳng.
B|Calm down, you'll be great. It's not a big deal.|Bình tĩnh, bạn sẽ làm tốt thôi. Có gì to tát đâu.
A|Thanks. How about you? You look exhausted.|Cảm ơn. Còn bạn? Trông bạn mệt lả.
B|Yeah, my neighbors are so loud. It drives me crazy.|Ừ, hàng xóm ồn quá. Làm mình phát điên.
A|That sucks. Let's celebrate this weekend. That'll cheer you up.|Chán thật. Cuối tuần mình ăn mừng đi. Bạn sẽ vui lên.
B|I can't wait!|Mong quá!`},

{title:"Thói quen hằng ngày",topic:"Đời sống",scene:"Nói chuyện với đồng nghiệp về một ngày bình thường",roleA:"a friendly coworker chatting at the coffee machine",
w:`commute|quãng đường đi làm|My commute is about forty minutes.|Mình đi làm mất khoảng 40 phút.
oversleep|ngủ quên|I overslept and missed the bus.|Mình ngủ quên nên lỡ xe buýt.
set an alarm|đặt báo thức|I set an alarm for six.|Mình đặt báo thức lúc 6 giờ.
hit the snooze button|bấm báo lại|I hit the snooze button three times.|Mình bấm báo lại ba lần.
get ready|sửa soạn|It takes me twenty minutes to get ready.|Mình mất 20 phút để sửa soạn.
grab a coffee|mua, lấy ly cà phê|I usually grab a coffee on the way.|Mình thường mua cà phê trên đường đi.
run errands|đi lo việc lặt vặt|I need to run some errands after work.|Tan làm mình phải đi lo mấy việc lặt vặt.
do the laundry|giặt đồ|I do the laundry on Sundays.|Mình giặt đồ vào Chủ nhật.
do the dishes|rửa bát|It's your turn to do the dishes.|Tới lượt bạn rửa bát đó.
tidy up|dọn dẹp|I need to tidy up my room.|Mình cần dọn phòng.
take out the trash|đổ rác|Can you take out the trash?|Bạn đổ rác giúp được không?
cook dinner|nấu bữa tối|I'm cooking dinner tonight.|Tối nay mình nấu ăn.
order in|gọi đồ ăn về|I'm too tired, let's just order in.|Mệt quá, gọi đồ ăn về đi.
work out|tập thể dục|I try to work out three times a week.|Mình cố tập thể dục ba lần một tuần.
go for a walk|đi dạo|Let's go for a walk after dinner.|Ăn tối xong đi dạo đi.
scroll through my phone|lướt điện thoại|I spent an hour scrolling through my phone.|Mình mất cả tiếng lướt điện thoại.
binge-watch|cày phim|I binge-watched the whole series.|Mình cày hết cả bộ phim.
stay up late|thức khuya|I stayed up late last night.|Tối qua mình thức khuya.
get some rest|nghỉ ngơi|You should get some rest.|Bạn nên nghỉ ngơi đi.
wind down|thư giãn sau một ngày|I read a book to wind down.|Mình đọc sách để thư giãn.
in a rush|đang vội|Sorry, I'm in a rush.|Xin lỗi, mình đang vội.
on the way home|trên đường về|I'll pick it up on the way home.|Mình sẽ ghé lấy trên đường về.
grocery shopping|đi chợ, mua đồ ăn|I go grocery shopping on Saturdays.|Thứ Bảy mình đi chợ.
pick up|đón, ghé lấy|Can you pick me up at seven?|Bạn đón mình lúc 7 giờ được không?
drop off|đưa, thả ai đó|I'll drop the kids off at school.|Mình sẽ đưa bọn trẻ tới trường.
my day off|ngày nghỉ của mình|Tomorrow's my day off.|Mai là ngày nghỉ của mình.
a typical day|một ngày bình thường|On a typical day, I get up at seven.|Ngày bình thường mình dậy lúc 7 giờ.
sleep in|ngủ nướng|I'm going to sleep in tomorrow.|Mai mình sẽ ngủ nướng.
once in a while|thỉnh thoảng|I eat out once in a while.|Thỉnh thoảng mình ăn ngoài.
a morning person|người hợp dậy sớm|I'm not really a morning person.|Mình không phải kiểu người dậy sớm.`,
d:`A|You look tired. Did you stay up late?|Trông bạn mệt. Tối qua thức khuya hả?
B|Yeah, I binge-watched a new series. Then I overslept.|Ừ, mình cày bộ phim mới. Rồi ngủ quên luôn.
A|Ha! Don't you set an alarm?|Haha! Bạn không đặt báo thức à?
B|I do, but I hit the snooze button three times.|Có chứ, nhưng mình bấm báo lại ba lần.
A|I'm a morning person, so I work out before my commute.|Mình hợp dậy sớm nên tập thể dục trước khi đi làm.
B|Wow. On a typical day, I just grab a coffee and run.|Ghê. Ngày bình thường mình chỉ mua ly cà phê rồi chạy.
A|What do you do after work?|Tan làm bạn làm gì?
B|Usually I run errands, cook dinner, and then wind down.|Thường thì đi lo việc lặt vặt, nấu ăn rồi thư giãn.
A|Sounds nice. Tomorrow's my day off, so I'll sleep in.|Nghe hay đó. Mai mình nghỉ nên sẽ ngủ nướng.
B|Lucky you! Get some rest.|Sướng nhé! Nghỉ ngơi đi.`},

{title:"Ăn uống & gọi món",topic:"Đời sống",scene:"Gọi món ở nhà hàng",roleA:"a friendly server at a Vietnamese restaurant abroad",
w:`I'm starving|đói chết đi được|I'm starving. Let's eat.|Đói chết đi được. Đi ăn thôi.
grab a bite|ăn gì đó nhanh|Want to grab a bite after work?|Tan làm đi ăn gì không?
craving|thèm|I'm craving something sweet.|Mình đang thèm đồ ngọt.
a table for two|bàn hai người|Hi, a table for two, please.|Chào, cho bàn hai người.
Are you ready to order?|gọi món chưa|Are you ready to order?|Bạn gọi món chưa?
I'll have...|cho tôi... (gọi món)|I'll have the chicken salad.|Cho mình món salad gà.
What do you recommend?|bạn gợi ý món nào|What do you recommend here?|Ở đây bạn gợi ý món nào?
on the side|để riêng|Can I get the sauce on the side?|Cho mình để nước sốt riêng được không?
no ice|không đá|Can I get a Coke with no ice?|Cho mình lon Coca không đá.
spicy|cay|Is this dish spicy?|Món này có cay không?
vegetarian|chay|Do you have any vegetarian options?|Có món chay không?
allergic to|dị ứng với|I'm allergic to shrimp.|Mình dị ứng tôm.
for here or to go|ăn ở đây hay mang đi|Is that for here or to go?|Dùng ở đây hay mang đi ạ?
to go|mang đi|Two coffees to go, please.|Cho hai ly cà phê mang đi.
refill|rót thêm|Could I get a refill?|Cho mình xin rót thêm được không?
the check|hóa đơn, tính tiền|Can we get the check, please?|Cho tụi mình tính tiền.
split the bill|chia tiền|Let's split the bill.|Mình chia tiền nhé.
It's on me|mình bao|Put your wallet away, it's on me.|Cất ví đi, mình bao.
delicious|ngon|This soup is delicious.|Món súp này ngon quá.
a bit bland|hơi nhạt|It's a bit bland. Can I get some salt?|Hơi nhạt. Cho mình xin chút muối.
leftovers|đồ ăn thừa|I'll take the leftovers home.|Mình mang đồ thừa về.
Can I get a box?|cho xin hộp đựng|Can I get a box for this?|Cho mình xin hộp để đựng cái này.
full|no|I'm so full. I can't eat another bite.|Mình no quá. Không ăn nổi nữa.
tip|tiền boa|How much should we tip?|Mình nên boa bao nhiêu?
make a reservation|đặt bàn|I'd like to make a reservation for Friday.|Mình muốn đặt bàn tối thứ Sáu.
eat out|ăn ngoài|We eat out too much.|Tụi mình ăn ngoài nhiều quá.
home-cooked meal|bữa cơm nhà|I miss a good home-cooked meal.|Mình nhớ bữa cơm nhà quá.
picky eater|người kén ăn|My son is a picky eater.|Con trai mình kén ăn lắm.
medium rare|tái vừa|I'd like my steak medium rare.|Cho mình bít tết tái vừa.
Enjoy your meal|chúc ngon miệng|Here you go. Enjoy your meal!|Của bạn đây. Chúc ngon miệng!`,
d:`A|Hi there! Are you ready to order?|Chào bạn! Bạn gọi món chưa?
B|Almost. What do you recommend?|Gần rồi. Bạn gợi ý món nào?
A|Our beef noodle soup is really popular.|Phở bò của quán rất được ưa chuộng.
B|Is it spicy?|Có cay không?
A|Not really, but we can add chili on the side.|Không cay lắm, nhưng có thể để ớt riêng.
B|Great, I'll have that. And a Coke with no ice, please.|Tuyệt, cho mình món đó. Và một lon Coca không đá.
A|Sure. Anything else?|Dạ. Còn gì nữa không ạ?
B|That's it, thanks. I'm starving!|Vậy thôi, cảm ơn. Mình đói lắm rồi!
A|How was everything?|Món ăn thế nào ạ?
B|Delicious! I'm so full. Can we get the check, please?|Ngon lắm! Mình no quá. Cho mình tính tiền nhé.`},

{title:"Rủ rê & lên kế hoạch",topic:"Đời sống",scene:"Rủ bạn đi chơi cuối tuần",roleA:"a friend inviting the learner out this weekend",
w:`Are you free...?|bạn có rảnh...|Are you free on Saturday?|Thứ Bảy bạn rảnh không?
What are you up to tonight?|tối nay làm gì|What are you up to tonight?|Tối nay bạn làm gì?
hang out|đi chơi|Do you want to hang out this weekend?|Cuối tuần đi chơi không?
I'm down|mình tham gia|Karaoke? I'm down!|Karaoke hả? Mình đi!
Count me in|tính mình vào|A picnic? Count me in.|Dã ngoại hả? Tính mình vào.
rain check|hẹn dịp khác|Can I take a rain check?|Để dịp khác được không?
I'll pass|thôi, mình không đi|I think I'll pass this time.|Lần này chắc mình không đi.
make plans|lên kế hoạch|Let's make plans for the holiday.|Mình lên kế hoạch cho kỳ nghỉ đi.
What time works for you?|mấy giờ bạn tiện|What time works for you?|Mấy giờ bạn tiện?
That works for me|vậy được với mình|Seven? That works for me.|7 giờ hả? Được đó.
How about...?|...thì sao|How about Sunday instead?|Thay vào đó Chủ nhật thì sao?
Let's meet at...|gặp nhau ở...|Let's meet at the station.|Gặp nhau ở nhà ga nhé.
I'm running late|mình tới trễ|Sorry, I'm running late.|Xin lỗi, mình tới trễ.
I'm on my way|mình đang tới|I'm on my way, see you in ten.|Mình đang tới, 10 phút nữa gặp.
cancel|hủy|I'm sorry, I have to cancel tonight.|Xin lỗi, tối nay mình phải hủy.
reschedule|dời lịch|Can we reschedule for next week?|Mình dời sang tuần sau được không?
Something came up|có việc đột xuất|Sorry, something came up at work.|Xin lỗi, công ty có việc đột xuất.
It's up to you|tùy bạn|Pizza or sushi? It's up to you.|Pizza hay sushi? Tùy bạn.
Sounds like a plan|chốt vậy nhé|Dinner at seven? Sounds like a plan.|Ăn tối lúc 7 giờ? Chốt vậy nhé.
last minute|phút chót|Sorry for the last-minute change.|Xin lỗi vì đổi vào phút chót.
Text me|nhắn tin cho mình|Text me when you get there.|Tới nơi nhắn mình nhé.
Let me check my schedule|để mình xem lịch|Let me check my schedule and get back to you.|Để mình xem lịch rồi báo bạn.
I'm busy that day|hôm đó mình bận|Sorry, I'm busy that day.|Xin lỗi, hôm đó mình bận.
Maybe next time|để lần sau|Maybe next time!|Để lần sau nhé!
Should we invite...?|có nên rủ...|Should we invite Hoa too?|Có nên rủ Hoa luôn không?
Don't be late|đừng trễ nhé|Don't be late this time!|Lần này đừng trễ nhé!
I'll be there|mình sẽ tới|Don't worry, I'll be there.|Đừng lo, mình sẽ tới.
play it by ear|tới đâu tính tới đó|We don't need a plan. Let's play it by ear.|Không cần kế hoạch đâu. Tới đâu tính tới đó.
It's a date|hẹn vậy nhé|Friday at eight? It's a date.|Tối thứ Sáu 8 giờ? Hẹn vậy nhé.
Looking forward to it|mong tới lúc đó|See you Saturday. Looking forward to it!|Hẹn thứ Bảy nhé. Mong lắm!`,
d:`A|Hey, what are you up to this weekend?|Này, cuối tuần bạn làm gì?
B|Nothing much. Why?|Không có gì. Sao vậy?
A|A few of us want to hang out and try that new barbecue place.|Vài đứa tụi mình muốn đi chơi, thử quán nướng mới.
B|Count me in! What time works for you?|Tính mình vào! Mấy giờ thì bạn tiện?
A|How about Saturday at seven?|Thứ Bảy lúc 7 giờ thì sao?
B|Let me check my schedule. Yes, that works for me.|Để mình xem lịch. Được, vậy ổn với mình.
A|Great. Should we invite Hoa too?|Tuyệt. Có nên rủ Hoa luôn không?
B|Sure, it's up to you. Let's meet at the station.|Được, tùy bạn. Gặp ở nhà ga nhé.
A|Sounds like a plan. Don't be late this time!|Chốt vậy nhé. Lần này đừng trễ đó!
B|Ha, I'll be there. Looking forward to it!|Haha, mình sẽ tới. Mong lắm!`},

{title:"Chuyện xã giao ở văn phòng",topic:"Công việc",scene:"Làm quen đồng nghiệp tuần đầu đi làm",roleA:"a friendly coworker from the sales team meeting the learner, a new hire",
w:`Happy Friday!|thứ Sáu vui vẻ|Happy Friday! Any plans?|Thứ Sáu vui vẻ! Có kế hoạch gì chưa?
coworker|đồng nghiệp|My coworker helped me a lot.|Đồng nghiệp giúp mình nhiều lắm.
I'm swamped|ngập việc|I'm swamped this week.|Tuần này mình ngập việc.
It's been a busy day|hôm nay bận ghê|It's been a busy day.|Hôm nay bận rộn ghê.
take a break|nghỉ giải lao|Let's take a quick break.|Nghỉ giải lao chút đi.
lunch break|giờ nghỉ trưa|Where do you go on your lunch break?|Giờ nghỉ trưa bạn đi đâu?
work from home|làm việc ở nhà|I work from home on Fridays.|Thứ Sáu mình làm ở nhà.
come into the office|lên văn phòng|Are you coming into the office today?|Hôm nay bạn lên văn phòng không?
work overtime|làm thêm giờ|I had to work overtime again.|Mình lại phải làm thêm giờ.
boss|sếp|My boss is pretty chill.|Sếp mình khá dễ tính.
manager|quản lý|I'll ask my manager first.|Mình sẽ hỏi quản lý trước.
new hire|nhân viên mới|She's a new hire on our team.|Cô ấy là nhân viên mới trong nhóm mình.
Welcome aboard|chào mừng gia nhập|Welcome aboard! Let me know if you need anything.|Chào mừng gia nhập! Cần gì cứ nói nhé.
What team are you on?|bạn ở nhóm nào|What team are you on?|Bạn ở nhóm nào?
I'm in charge of...|mình phụ trách...|I'm in charge of marketing.|Mình phụ trách mảng marketing.
How long have you been here?|bạn làm ở đây bao lâu rồi|How long have you been here?|Bạn làm ở đây bao lâu rồi?
get used to|quen với|I'm still getting used to the new system.|Mình vẫn đang làm quen hệ thống mới.
call in sick|gọi xin nghỉ ốm|Minh called in sick today.|Hôm nay Minh xin nghỉ ốm.
payday|ngày nhận lương|Payday is on Friday!|Thứ Sáu có lương!
Any plans for the weekend?|cuối tuần có kế hoạch gì|Any plans for the weekend?|Cuối tuần có kế hoạch gì không?
It's been a long week|tuần này dài thật|It's been a long week.|Tuần này dài thật.
Thank God it's Friday|ơn trời thứ Sáu rồi|Thank God it's Friday!|Ơn trời, thứ Sáu rồi!
workload|khối lượng công việc|My workload is crazy right now.|Khối lượng công việc giờ kinh khủng lắm.
team lunch|ăn trưa cả nhóm|We're having a team lunch on Thursday.|Thứ Năm cả nhóm đi ăn trưa.
office party|tiệc công ty|Are you going to the office party?|Bạn có đi tiệc công ty không?
grab lunch|đi ăn trưa|Want to grab lunch together?|Đi ăn trưa chung không?
promotion|thăng chức|Congrats on the promotion!|Chúc mừng thăng chức nhé!
You deserve it|bạn xứng đáng|Congrats, you totally deserve it.|Chúc mừng, bạn hoàn toàn xứng đáng.
head out|về, rời đi|I'm going to head out. See you tomorrow.|Mình về đây. Mai gặp nhé.
Have a great weekend|cuối tuần vui vẻ|Have a great weekend!|Cuối tuần vui vẻ nhé!`,
d:`A|Hi, you must be the new hire. I'm Jake.|Chào, chắc bạn là nhân viên mới. Mình là Jake.
B|Yes, I'm An. Nice to meet you. What team are you on?|Vâng, mình là An. Rất vui được gặp anh. Anh ở nhóm nào?
A|I'm on the sales team. Welcome aboard!|Mình ở nhóm sales. Chào mừng gia nhập!
B|Thanks! How long have you been here?|Cảm ơn! Anh làm ở đây bao lâu rồi?
A|About three years. How's your first week going?|Khoảng ba năm. Tuần đầu của bạn thế nào?
B|Good, but I'm still getting used to the new system.|Tốt, nhưng mình vẫn đang làm quen hệ thống mới.
A|Don't worry, everyone does. Want to grab lunch together?|Đừng lo, ai cũng vậy. Đi ăn trưa chung không?
B|I'd love to, but I'm swamped today. How about tomorrow?|Muốn lắm, nhưng hôm nay mình ngập việc. Mai được không?
A|Sure. We also have a team lunch on Thursday.|Được. Thứ Năm còn có bữa trưa cả nhóm nữa.
B|Great, count me in!|Tuyệt, tính mình vào nhé!`},

{title:"Họp hành",topic:"Công việc",scene:"Họp online cập nhật chiến dịch",roleA:"a team lead running an online meeting",
w:`Let's get started|mình bắt đầu nhé|Okay everyone, let's get started.|Mọi người ơi, mình bắt đầu nhé.
agenda|chương trình họp|Let's go over the agenda.|Mình xem qua chương trình họp nhé.
Can everyone hear me?|mọi người nghe rõ không|Can everyone hear me okay?|Mọi người nghe mình rõ không?
You're on mute|bạn đang tắt mic|Sorry, you're on mute.|Xin lỗi, bạn đang tắt mic.
share my screen|chia sẻ màn hình|Let me share my screen.|Để mình chia sẻ màn hình.
Can you see my screen?|thấy màn hình mình không|Can you see my screen?|Mọi người thấy màn hình mình không?
a quick update|cập nhật nhanh|Can you give us a quick update?|Bạn cập nhật nhanh cho mọi người được không?
on the same page|hiểu giống nhau|Just to make sure we're on the same page.|Chỉ để chắc là mọi người hiểu giống nhau.
move on|chuyển sang|Let's move on to the next item.|Mình chuyển sang mục tiếp theo nhé.
Any questions?|có câu hỏi nào không|Any questions so far?|Tới giờ có câu hỏi nào không?
I'd like to add...|mình muốn bổ sung|I'd like to add something.|Mình muốn bổ sung một chút.
Sorry to interrupt|xin lỗi chen ngang|Sorry to interrupt, but I have a question.|Xin lỗi chen ngang, mình có câu hỏi.
Go ahead|bạn nói đi|Go ahead, Lisa.|Chị nói đi, Lisa.
take this offline|bàn riêng sau|Let's take this offline.|Vụ này mình bàn riêng sau nhé.
action items|việc cần làm|Let's go over the action items.|Mình điểm lại các việc cần làm nhé.
Who's going to...?|ai sẽ...|Who's going to handle this?|Ai sẽ lo việc này?
I'll take care of it|để mình lo|No problem, I'll take care of it.|Không sao, để mình lo.
follow-up meeting|buổi họp tiếp theo|Let's set up a follow-up meeting.|Mình hẹn buổi họp tiếp theo nhé.
running out of time|sắp hết giờ|We're running out of time, so let's be quick.|Sắp hết giờ rồi, nhanh lên nhé.
wrap up|kết thúc|Let's wrap up here.|Mình kết thúc ở đây nhé.
recap|tóm tắt lại|Let me quickly recap.|Để mình tóm tắt nhanh.
Thanks, everyone|cảm ơn mọi người|Thanks, everyone. Great meeting.|Cảm ơn mọi người. Buổi họp tốt lắm.
brainstorm|cùng nghĩ ý tưởng|Let's brainstorm some ideas.|Cùng nghĩ ý tưởng nào.
You cut out|bạn bị mất tiếng|Sorry, you cut out. Can you repeat that?|Xin lỗi, bạn bị mất tiếng. Nói lại được không?
Could you speak up?|nói to hơn được không|Could you speak up a little?|Bạn nói to hơn chút được không?
I have a hard stop at...|mình phải dừng đúng lúc...|I have a hard stop at three.|Mình phải rời đúng 3 giờ.
That's a good question|câu hỏi hay|That's a good question. Let me check.|Câu hỏi hay. Để mình kiểm tra.
circle back|quay lại bàn sau|Let's circle back to that later.|Mình quay lại vụ đó sau nhé.
Does anyone have anything else?|còn ai có gì nữa không|Does anyone have anything else?|Còn ai có gì nữa không?
take the minutes|ghi biên bản họp|Who's taking the minutes today?|Hôm nay ai ghi biên bản?`,
d:`A|Okay everyone, let's get started. Can everyone hear me?|Mọi người ơi, bắt đầu nhé. Mọi người nghe rõ không?
B|Yes, loud and clear.|Có, rõ lắm.
A|Great. First, can you give us a quick update on the campaign?|Tốt. Đầu tiên, bạn cập nhật nhanh về chiến dịch được không?
B|Sure. Let me share my screen. Can you see my screen?|Được. Để mình chia sẻ màn hình. Mọi người thấy không?
A|Yes, go ahead.|Thấy rồi, bạn nói đi.
B|We finished the design, and we're launching next Monday.|Tụi mình xong thiết kế rồi, thứ Hai tới ra mắt.
A|Nice. Just to make sure we're on the same page, who's going to handle the ads?|Tốt. Để chắc mọi người hiểu giống nhau, ai sẽ lo quảng cáo?
B|I'll take care of it.|Để mình lo.
A|Perfect. We're running out of time, so let's wrap up.|Tuyệt. Sắp hết giờ rồi, mình kết thúc nhé.
B|Sounds good. I'll send the action items after the meeting.|Ok. Họp xong mình gửi danh sách việc cần làm.`},

{title:"Email & theo dõi công việc",topic:"Công việc",scene:"Hỏi lại đồng nghiệp về email và hóa đơn",roleA:"a coworker who sent the learner an email about an invoice",
w:`I hope you're doing well|hy vọng bạn vẫn khỏe|Hi Anna, I hope you're doing well.|Chào Anna, hy vọng chị vẫn khỏe.
Just following up on...|mình hỏi lại về...|Just following up on my last email.|Mình hỏi lại về email trước.
I'm reaching out about...|mình liên hệ về...|I'm reaching out about the new project.|Mình liên hệ về dự án mới.
Please find attached|gửi kèm|Please find attached the report.|Mình gửi kèm báo cáo.
Let me know if...|cho mình biết nếu...|Let me know if you have any questions.|Có câu hỏi gì cứ báo mình nhé.
get back to you|phản hồi lại|I'll get back to you by Friday.|Mình sẽ phản hồi trước thứ Sáu.
Thanks for getting back to me|cảm ơn đã phản hồi|Thanks for getting back to me so quickly.|Cảm ơn đã phản hồi nhanh.
Sorry for the late reply|xin lỗi trả lời muộn|Sorry for the late reply.|Xin lỗi vì trả lời muộn.
loop in|thêm ai vào trao đổi|I'm looping in Nam from finance.|Mình thêm Nam bên tài chính vào nhé.
cc|đồng gửi|Please cc me on that email.|Nhớ cc mình trong email đó.
heads-up|báo trước|Just a quick heads-up: the meeting moved to three.|Báo trước: cuộc họp dời sang 3 giờ.
FYI|để bạn biết|FYI, the client changed the deadline.|Để bạn biết, khách đã đổi hạn.
keep me posted|cập nhật cho mình|Please keep me posted.|Có gì cập nhật cho mình nhé.
confirm|xác nhận|Could you confirm the time?|Bạn xác nhận lại giờ được không?
As discussed|như đã trao đổi|As discussed, here's the plan.|Như đã trao đổi, đây là kế hoạch.
quick question|hỏi nhanh|Quick question about the invoice.|Hỏi nhanh về hóa đơn.
friendly reminder|nhắc nhẹ|This is a friendly reminder about Friday's deadline.|Nhắc nhẹ về hạn thứ Sáu.
forward|chuyển tiếp|I'll forward it to you now.|Mình chuyển tiếp cho bạn ngay.
reply all|trả lời tất cả|Please don't reply all.|Đừng bấm trả lời tất cả nhé.
inbox|hộp thư|My inbox is full.|Hộp thư mình đầy rồi.
out of office|nghỉ, không ở văn phòng|I'll be out of office until Monday.|Mình nghỉ tới thứ Hai.
Looking forward to hearing from you|mong nhận phản hồi|Looking forward to hearing from you.|Mong nhận được phản hồi từ bạn.
Best regards|trân trọng|Best regards, Linh|Trân trọng, Linh
at your earliest convenience|khi bạn tiện sớm nhất|Please reply at your earliest convenience.|Vui lòng phản hồi sớm khi bạn tiện.
touch base|trao đổi nhanh|Let's touch base on Monday.|Thứ Hai mình trao đổi nhanh nhé.
Thanks in advance|cảm ơn trước|Thanks in advance for your help.|Cảm ơn trước vì đã giúp.
I've updated...|mình đã cập nhật...|I've updated the file.|Mình đã cập nhật file.
Did you get a chance to...?|bạn kịp... chưa|Did you get a chance to look at my email?|Bạn kịp xem email mình chưa?
Noted|đã ghi nhận|Noted, thanks!|Đã ghi nhận, cảm ơn!
Happy to help|sẵn lòng giúp|Happy to help anytime.|Sẵn lòng giúp bất cứ lúc nào.`,
d:`A|Hey, did you get a chance to look at my email?|Này, bạn kịp xem email của mình chưa?
B|Sorry, not yet. My inbox is crazy. What was it about?|Xin lỗi, chưa. Hộp thư mình loạn lắm. Về chuyện gì vậy?
A|Just a quick question about the invoice.|Chỉ hỏi nhanh về hóa đơn thôi.
B|Oh, I'll get back to you by this afternoon.|À, chiều nay mình phản hồi nhé.
A|Thanks. Also, FYI, the client changed the deadline.|Cảm ơn. Còn nữa, để bạn biết, khách đổi hạn rồi.
B|Really? Can you forward me their email?|Thật hả? Bạn chuyển tiếp email của họ cho mình được không?
A|Sure. I'll loop you in.|Được. Mình thêm bạn vào trao đổi.
B|Great. And please keep me posted.|Tốt. Có gì cập nhật cho mình nhé.
A|Will do. Thanks in advance for checking the invoice.|Ok. Cảm ơn trước vì kiểm tra hóa đơn nhé.
B|Happy to help.|Sẵn lòng.`},

{title:"Hạn chót & tiến độ",topic:"Công việc",scene:"Sếp hỏi tiến độ báo cáo",roleA:"a manager checking on the status of a report",
w:`deadline|hạn chót|When's the deadline?|Hạn chót là khi nào?
on track|đúng tiến độ|We're on track to finish by Friday.|Mình đang đúng tiến độ để xong trước thứ Sáu.
behind schedule|chậm tiến độ|We're a bit behind schedule.|Mình hơi chậm tiến độ.
ahead of schedule|vượt tiến độ|Good news, we're ahead of schedule.|Tin vui, mình đang vượt tiến độ.
tight deadline|hạn gấp|It's a tight deadline, but we can do it.|Hạn gấp nhưng mình làm được.
push back|dời lại|Can we push back the deadline?|Mình dời hạn được không?
extension|gia hạn|Could I get a short extension?|Cho mình gia hạn thêm chút được không?
make it|kịp|I don't think we'll make it.|Mình nghĩ là không kịp.
in progress|đang làm|The report is still in progress.|Báo cáo vẫn đang làm.
almost done|gần xong|I'm almost done with it.|Mình gần xong rồi.
by end of day|trước cuối ngày|I'll send it by end of day.|Mình gửi trước cuối ngày.
ASAP|càng sớm càng tốt|I need it ASAP.|Mình cần càng sớm càng tốt.
top priority|ưu tiên hàng đầu|This is our top priority.|Đây là ưu tiên hàng đầu.
prioritize|sắp xếp ưu tiên|We need to prioritize.|Mình cần sắp xếp ưu tiên.
bandwidth|thời gian, sức để làm|I don't have the bandwidth right now.|Giờ mình không còn sức nhận thêm.
get it done|làm xong|Don't worry, I'll get it done.|Đừng lo, mình sẽ làm xong.
rush|làm vội|Let's not rush it.|Đừng làm vội.
Sorry for the delay|xin lỗi vì chậm trễ|Sorry for the delay.|Xin lỗi vì chậm trễ.
milestone|cột mốc|We hit our first milestone.|Mình đạt cột mốc đầu tiên rồi.
How's the progress?|tiến triển sao rồi|How's the progress on the website?|Website tiến triển sao rồi?
What's the status on...?|... tới đâu rồi|What's the status on the report?|Báo cáo tới đâu rồi?
taking longer than expected|lâu hơn dự kiến|It's taking longer than expected.|Việc này lâu hơn dự kiến.
finalize|chốt, hoàn thiện|Let's finalize the plan today.|Hôm nay mình chốt kế hoạch nhé.
submit|nộp|I submitted the report this morning.|Mình nộp báo cáo sáng nay rồi.
double-check|kiểm tra lại|Can you double-check the numbers?|Bạn kiểm tra lại số liệu được không?
last-minute changes|thay đổi phút chót|There were some last-minute changes.|Có vài thay đổi phút chót.
work on|đang làm (việc gì)|I'm working on the slides now.|Mình đang làm slide.
Hang in there|cố lên|Hang in there, it's almost Friday.|Cố lên, sắp thứ Sáu rồi.
crunch time|giai đoạn nước rút|It's crunch time before the launch.|Đang giai đoạn nước rút trước ra mắt.
Better late than never|muộn còn hơn không|It's late, but better late than never.|Trễ rồi, nhưng muộn còn hơn không.`,
d:`A|Hey, what's the status on the report?|Này, báo cáo tới đâu rồi?
B|It's in progress. I'm almost done with the first part.|Đang làm. Phần đầu mình gần xong.
A|Are we still on track for Friday?|Vẫn đúng tiến độ cho thứ Sáu chứ?
B|Honestly, it's taking longer than expected. We're a bit behind schedule.|Thật lòng thì lâu hơn dự kiến. Mình hơi chậm tiến độ.
A|Hmm. What's slowing you down?|Hừm. Cái gì làm chậm vậy?
B|There were some last-minute changes from the client. Could I get a short extension?|Khách có vài thay đổi phút chót. Cho mình gia hạn chút được không?
A|I can push back the deadline to Monday. Does that work?|Mình dời hạn sang thứ Hai được. Vậy ổn không?
B|Yes, that works. I'll get it done by Monday.|Được ạ. Mình sẽ xong trước thứ Hai.
A|Great. Please double-check the numbers before you submit.|Tốt. Kiểm tra lại số liệu trước khi nộp nhé.
B|Will do. Thanks for understanding.|Vâng. Cảm ơn anh đã thông cảm.`},

{title:"Nhờ giúp & hỏi lại cho rõ",topic:"Công việc",scene:"Nhờ đồng nghiệp chỉ cách làm báo cáo",roleA:"a helpful coworker who knows spreadsheets well; the learner asks you for help",
w:`Could you do me a favor?|nhờ bạn chút được không|Could you do me a favor?|Nhờ bạn chút được không?
Do you have a minute?|bạn rảnh một phút không|Do you have a minute?|Bạn rảnh một phút không?
I was wondering if...|không biết là...|I was wondering if you could help me.|Không biết bạn giúp mình được không.
Would you mind...?|phiền bạn... được không|Would you mind checking this for me?|Phiền bạn kiểm tra giúp mình được không?
walk me through|hướng dẫn từng bước|Could you walk me through it?|Bạn hướng dẫn mình từng bước được không?
I'm not sure I follow|mình chưa theo kịp|Sorry, I'm not sure I follow.|Xin lỗi, mình chưa theo kịp.
Could you say that again?|nói lại được không|Could you say that again, please?|Bạn nói lại được không?
What do you mean by...?|ý bạn là gì khi nói...|What do you mean by "soon"?|"Sớm" là sao vậy?
Just to clarify|để làm rõ|Just to clarify, is it due Monday?|Để làm rõ, hạn là thứ Hai hả?
So you're saying...|vậy ý bạn là...|So you're saying we need more time?|Vậy ý bạn là mình cần thêm thời gian?
Does that make sense?|vậy dễ hiểu không|Does that make sense?|Vậy dễ hiểu không?
That makes sense|hiểu rồi, hợp lý|Okay, that makes sense.|Ok, vậy hợp lý.
figure out|tìm ra, nghĩ ra|I can't figure out this formula.|Mình không nghĩ ra công thức này.
I'm stuck|mình bị kẹt|I'm stuck on this part.|Mình bị kẹt ở phần này.
give me a hand|giúp một tay|Can you give me a hand with these boxes?|Giúp mình một tay mấy cái thùng này được không?
lend a hand|giúp đỡ|I'm happy to lend a hand.|Mình sẵn lòng giúp.
Let me know if you need anything|cần gì cứ nói|Let me know if you need anything.|Cần gì cứ nói nhé.
I appreciate it|mình rất cảm kích|Thanks for your help. I appreciate it.|Cảm ơn bạn đã giúp. Mình rất cảm kích.
I owe you one|mình nợ bạn một lần|Thanks! I owe you one.|Cảm ơn! Mình nợ bạn một lần.
No problem at all|không có gì đâu|No problem at all.|Không có gì đâu.
Can I ask you something?|hỏi bạn chút được không|Can I ask you something?|Mình hỏi bạn chút được không?
Is it okay if...?|... có được không|Is it okay if I leave early?|Mình về sớm có được không?
Could you explain...?|giải thích... được không|Could you explain how this works?|Bạn giải thích cái này hoạt động thế nào được không?
a bit confused|hơi rối|I'm a bit confused about the process.|Mình hơi rối về quy trình.
Could you give me an example?|cho mình ví dụ được không|Could you give me an example?|Cho mình ví dụ được không?
Got it|hiểu rồi|Got it, thanks!|Hiểu rồi, cảm ơn!
Let me look into it|để mình xem thử|Let me look into it.|Để mình xem thử.
when you have a sec|khi bạn rảnh chút|Can you call me when you have a sec?|Khi rảnh chút thì gọi mình nhé?
I didn't catch that|mình nghe không kịp|Sorry, I didn't catch that.|Xin lỗi, mình nghe không kịp.
Thanks for explaining|cảm ơn đã giải thích|Thanks for explaining it so clearly.|Cảm ơn đã giải thích rõ ràng.`,
d:`B|Hey, do you have a minute?|Này, bạn rảnh một phút không?
A|Sure, what's up?|Được, có chuyện gì?
B|I'm stuck on this report. I can't figure out the formula.|Mình bị kẹt ở báo cáo này. Không nghĩ ra công thức.
A|No problem. Which part?|Không sao. Phần nào?
B|This column. Could you walk me through it?|Cột này. Bạn hướng dẫn từng bước được không?
A|Sure. You just divide the sales by the number of customers. Does that make sense?|Được. Chỉ cần chia doanh số cho số khách hàng. Hiểu không?
B|Sorry, I didn't catch that. Could you say that again?|Xin lỗi, mình nghe không kịp. Nói lại được không?
A|Sales divided by customers. That's it.|Doanh số chia số khách. Vậy thôi.
B|Oh, got it! That makes sense. Thanks, I owe you one.|À, hiểu rồi! Hợp lý. Cảm ơn, mình nợ bạn một lần.
A|No problem at all. Let me know if you need anything.|Không có gì. Cần gì cứ nói nhé.`}
);
