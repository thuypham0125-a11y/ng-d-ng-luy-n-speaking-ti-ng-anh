// 20-day curriculum, part 2 (days 11-20). Same format as lessons1.js
window.LESSONS=window.LESSONS||[];
window.LESSONS.push(
{title:"Sân bay & chuyến bay",topic:"Du lịch",scene:"Làm thủ tục ở quầy hãng bay",roleA:"an airline check-in agent at the counter",
w:`check-in counter|quầy làm thủ tục|Where's the check-in counter?|Quầy làm thủ tục ở đâu?
boarding pass|thẻ lên máy bay|Here's your boarding pass.|Đây là thẻ lên máy bay của bạn.
passport|hộ chiếu|Can I see your passport, please?|Cho tôi xem hộ chiếu.
carry-on|hành lý xách tay|Is this bag okay as a carry-on?|Túi này mang xách tay được không?
check a bag|ký gửi hành lý|I'd like to check one bag.|Mình muốn ký gửi một kiện.
overweight|quá cân|Your bag is overweight.|Hành lý của bạn quá cân.
window seat|ghế cạnh cửa sổ|Can I get a window seat?|Cho mình ghế cửa sổ được không?
aisle seat|ghế cạnh lối đi|I'd prefer an aisle seat.|Mình thích ghế lối đi hơn.
gate|cổng ra máy bay|Which gate is it?|Cổng số mấy vậy?
boarding|lên máy bay|Boarding starts at 9:15.|9 giờ 15 bắt đầu lên máy bay.
delayed|bị hoãn|Our flight is delayed.|Chuyến bay bị hoãn.
canceled|bị hủy|My flight got canceled.|Chuyến bay của mình bị hủy.
layover|quá cảnh|We have a three-hour layover in Seoul.|Tụi mình quá cảnh ba tiếng ở Seoul.
connecting flight|chuyến bay nối|I have a connecting flight to Paris.|Mình có chuyến bay nối đi Paris.
miss a flight|lỡ chuyến bay|I almost missed my flight.|Mình suýt lỡ chuyến bay.
security|kiểm tra an ninh|The line at security was so long.|Hàng kiểm tra an ninh dài quá.
go through customs|qua hải quan|We have to go through customs.|Mình phải qua hải quan.
anything to declare|có gì cần khai báo|Do you have anything to declare?|Bạn có gì cần khai báo không?
baggage claim|khu lấy hành lý|Let's meet at baggage claim.|Gặp nhau ở chỗ lấy hành lý nhé.
lost luggage|hành lý thất lạc|Where do I report lost luggage?|Báo mất hành lý ở đâu?
jet lag|lệch múi giờ|I have terrible jet lag.|Mình bị lệch múi giờ nặng.
one-way ticket|vé một chiều|I only bought a one-way ticket.|Mình chỉ mua vé một chiều.
round-trip|khứ hồi|A round-trip ticket is cheaper.|Vé khứ hồi rẻ hơn.
the purpose of your visit|mục đích chuyến đi|What's the purpose of your visit?|Mục đích chuyến đi của bạn là gì?
I'm here on vacation|mình đến du lịch|I'm here on vacation.|Mình đến đây du lịch.
business trip|chuyến công tác|I'm on a business trip.|Mình đi công tác.
How long are you staying?|ở lại bao lâu|How long are you staying?|Bạn ở lại bao lâu?
flight attendant|tiếp viên|I asked the flight attendant for some water.|Mình xin tiếp viên ít nước.
take off|cất cánh|The plane takes off at noon.|Máy bay cất cánh lúc trưa.
land|hạ cánh|We just landed.|Tụi mình vừa hạ cánh.`,
d:`A|Good morning. Can I see your passport, please?|Chào buổi sáng. Cho tôi xem hộ chiếu.
B|Sure, here you go.|Đây ạ.
A|Thank you. Are you checking any bags today?|Cảm ơn. Hôm nay bạn có ký gửi hành lý không?
B|Yes, I'd like to check one bag. This one is my carry-on.|Có, mình muốn ký gửi một kiện. Cái này là xách tay.
A|I'm afraid your bag is a little overweight.|Rất tiếc hành lý của bạn hơi quá cân.
B|Oh no. Let me take a few things out.|Ôi. Để mình lấy bớt vài món ra.
A|That's fine now. Would you like a window seat or an aisle seat?|Giờ ổn rồi. Bạn muốn ghế cửa sổ hay ghế lối đi?
B|An aisle seat, please. Is the flight on time?|Ghế lối đi ạ. Chuyến bay có đúng giờ không?
A|It's delayed by thirty minutes. Boarding starts at 9:45 at gate 12.|Hoãn 30 phút. 9 giờ 45 lên máy bay ở cổng 12.
B|Got it. Thank you so much.|Hiểu rồi. Cảm ơn nhiều.`},

{title:"Khách sạn & chỗ ở",topic:"Du lịch",scene:"Gọi lễ tân báo sự cố trong phòng",roleA:"a hotel front desk receptionist answering a call from a guest's room",
w:`reservation|đặt chỗ, đặt phòng|I have a reservation under Tran.|Mình có đặt phòng tên Trần.
check in|nhận phòng|I'd like to check in, please.|Mình muốn nhận phòng.
check out|trả phòng|What time do I need to check out?|Mấy giờ mình phải trả phòng?
late check-out|trả phòng muộn|Is late check-out possible?|Trả phòng muộn được không?
early check-in|nhận phòng sớm|Can I get an early check-in?|Mình nhận phòng sớm được không?
double room|phòng giường đôi|I booked a double room.|Mình đặt phòng giường đôi.
key card|thẻ phòng|My key card isn't working.|Thẻ phòng của mình không dùng được.
Is breakfast included?|có kèm bữa sáng không|Is breakfast included?|Có kèm bữa sáng không?
Wi-Fi password|mật khẩu wifi|What's the Wi-Fi password?|Mật khẩu wifi là gì?
front desk|lễ tân|Please call the front desk.|Vui lòng gọi lễ tân.
room service|dịch vụ phòng|Let's order room service.|Gọi dịch vụ phòng đi.
extra towels|thêm khăn|Could I get some extra towels?|Cho mình thêm khăn được không?
isn't working|không hoạt động, hỏng|The AC isn't working.|Máy lạnh không hoạt động.
noisy|ồn|My room is really noisy.|Phòng mình ồn quá.
change rooms|đổi phòng|Is it possible to change rooms?|Có thể đổi phòng không?
a room with a view|phòng có view đẹp|I'd love a room with a view.|Mình muốn phòng có view đẹp.
store my luggage|gửi hành lý|Can I store my luggage here?|Mình gửi hành lý ở đây được không?
deposit|tiền đặt cọc|Is there a deposit?|Có phải đặt cọc không?
fully booked|hết phòng|Sorry, we're fully booked.|Xin lỗi, chúng tôi hết phòng.
host|chủ nhà|Our Airbnb host was super nice.|Chủ nhà Airbnb rất dễ thương.
amenities|tiện nghi|What amenities do you have?|Ở đây có những tiện nghi gì?
wake-up call|cuộc gọi báo thức|Can I get a wake-up call at six?|Gọi báo thức lúc 6 giờ được không?
housekeeping|bộ phận dọn phòng|Housekeeping hasn't cleaned my room.|Bên dọn phòng chưa dọn phòng mình.
Do Not Disturb|xin đừng làm phiền|I put the Do Not Disturb sign on the door.|Mình treo biển đừng làm phiền.
cozy|ấm cúng|The room is small but cozy.|Phòng nhỏ nhưng ấm cúng.
nearby|gần đây|Is there a pharmacy nearby?|Gần đây có nhà thuốc không?
shuttle|xe đưa đón|Is there a shuttle to the airport?|Có xe đưa đón ra sân bay không?
per night|mỗi đêm|How much is it per night?|Bao nhiêu một đêm?
extend my stay|ở thêm|I'd like to extend my stay by one night.|Mình muốn ở thêm một đêm.
settle the bill|thanh toán|I'd like to settle the bill.|Mình muốn thanh toán.`,
d:`A|Front desk, how can I help you?|Lễ tân xin nghe, tôi giúp gì được ạ?
B|Hi, this is room 508. The AC isn't working.|Chào, phòng 508 đây. Máy lạnh không chạy.
A|I'm so sorry. I'll send someone up right away.|Rất xin lỗi. Tôi cho người lên ngay.
B|Thanks. Also, the room is really noisy. Is it possible to change rooms?|Cảm ơn. Thêm nữa, phòng ồn quá. Có thể đổi phòng không?
A|Let me check. Yes, we have a quiet room on the tenth floor.|Để tôi kiểm tra. Có, có phòng yên tĩnh ở tầng 10.
B|Perfect. Could I also get some extra towels?|Tuyệt. Cho mình thêm khăn được không?
A|Of course. Anything else?|Dạ được. Còn gì nữa không ạ?
B|Is late check-out possible tomorrow?|Mai trả phòng muộn được không?
A|Yes, you can check out at one at no extra charge.|Được, bạn có thể trả phòng lúc 1 giờ, không phụ phí.
B|That's great. Thank you so much.|Tuyệt quá. Cảm ơn nhiều.`},

{title:"Hỏi đường & đi lại",topic:"Du lịch",scene:"Hỏi đường người đi đường",roleA:"a helpful local on the street giving directions to a tourist",
w:`Excuse me|xin lỗi (để hỏi)|Excuse me, can you help me?|Xin lỗi, bạn giúp mình được không?
How do I get to...?|đi tới... thế nào|How do I get to the museum?|Đi tới bảo tàng thế nào?
Is it far from here?|có xa đây không|Is it far from here?|Có xa đây không?
within walking distance|đi bộ được|It's within walking distance.|Đi bộ được.
go straight|đi thẳng|Go straight for two blocks.|Đi thẳng hai dãy nhà.
turn left|rẽ trái|Turn left at the traffic light.|Rẽ trái ở đèn giao thông.
on your right|bên tay phải|It's on your right.|Nó ở bên tay phải.
across from|đối diện|It's across from the bank.|Nó đối diện ngân hàng.
next to|bên cạnh|The café is next to the hotel.|Quán cà phê cạnh khách sạn.
around the corner|ngay góc đường|There's a pharmacy around the corner.|Có nhà thuốc ngay góc đường.
I'm lost|mình bị lạc|I think I'm lost.|Hình như mình lạc rồi.
subway|tàu điện ngầm|Take the subway to Central Station.|Đi tàu điện ngầm tới ga Trung tâm.
bus stop|trạm xe buýt|Where's the nearest bus stop?|Trạm xe buýt gần nhất ở đâu?
get off|xuống xe|Get off at the third stop.|Xuống ở trạm thứ ba.
get on|lên xe|Which bus should I get on?|Mình nên lên xe buýt nào?
transfer|đổi tuyến|You'll need to transfer at Union Station.|Bạn cần đổi tuyến ở ga Union.
How long does it take?|mất bao lâu|How long does it take to get there?|Tới đó mất bao lâu?
traffic|giao thông, kẹt xe|Traffic is terrible right now.|Giờ kẹt xe kinh khủng.
grab a taxi|bắt taxi|Let's just grab a taxi.|Bắt taxi đi.
Could you take me to...?|chở tôi tới... được không|Could you take me to this address?|Chở tôi tới địa chỉ này được không?
pull over|tấp vào lề|You can pull over here.|Anh tấp vào đây được rồi.
Keep the change|khỏi thối|Here you go. Keep the change.|Đây. Khỏi thối nhé.
rent a car|thuê xe|We rented a car for the trip.|Tụi mình thuê xe cho chuyến đi.
show me on the map|chỉ trên bản đồ|Can you show me on the map?|Chỉ mình trên bản đồ được không?
landmark|địa điểm dễ nhận ra|Is there a landmark nearby?|Gần đó có chỗ nào dễ nhận ra không?
You can't miss it|không lạc được đâu|It's a big red building. You can't miss it.|Tòa nhà đỏ to lắm. Không lạc được đâu.
rush hour|giờ cao điểm|Avoid the subway during rush hour.|Tránh đi tàu giờ cao điểm.
give someone a ride|chở ai đó|I'll give you a ride.|Mình chở bạn đi.
fare|giá vé|How much is the fare?|Giá vé bao nhiêu?
Which way is...?|... đi hướng nào|Which way is the beach?|Biển đi hướng nào?`,
d:`A|Hi, you look a little lost. Can I help?|Chào, trông bạn có vẻ bị lạc. Mình giúp được không?
B|Yes, please! How do I get to the City Museum?|Vâng ạ! Đi tới Bảo tàng Thành phố thế nào?
A|Oh, it's not far. It's within walking distance.|À, không xa. Đi bộ được.
B|Great. How long does it take?|Tuyệt. Mất bao lâu?
A|About ten minutes. Go straight for two blocks, then turn left at the traffic light.|Khoảng 10 phút. Đi thẳng hai dãy nhà rồi rẽ trái ở đèn giao thông.
B|Straight for two blocks, then left. Got it.|Thẳng hai dãy, rồi rẽ trái. Hiểu rồi.
A|It's on your right, across from the bank. It's a big white building. You can't miss it.|Nó bên tay phải, đối diện ngân hàng. Tòa nhà trắng to. Không lạc được đâu.
B|Thank you! Is there a bus stop nearby, too?|Cảm ơn! Gần đó có trạm xe buýt không?
A|Yes, just around the corner.|Có, ngay góc đường.
B|You're a lifesaver. Thanks so much!|Bạn cứu mình rồi. Cảm ơn nhiều!`},

{title:"Mua sắm & tiền bạc",topic:"Du lịch",scene:"Mua áo khoác ở cửa hàng",roleA:"a shop assistant in a clothing store",
w:`I'm just looking|mình chỉ xem thôi|I'm just looking, thanks.|Mình chỉ xem thôi, cảm ơn.
Do you have this in...?|có size, màu... không|Do you have this in black?|Cái này có màu đen không?
try on|mặc thử|Can I try this on?|Mình thử cái này được không?
fitting room|phòng thử đồ|Where's the fitting room?|Phòng thử đồ ở đâu?
It doesn't fit|không vừa|It doesn't fit. Do you have a larger size?|Không vừa. Có size lớn hơn không?
How much is this?|cái này bao nhiêu|How much is this?|Cái này bao nhiêu?
on sale|đang giảm giá|Is this on sale?|Cái này đang giảm giá à?
discount|giảm giá|Can I get a discount?|Mình được giảm giá không?
a good deal|món hời|That's a really good deal.|Đó là món hời đó.
a rip-off|chặt chém|Fifty dollars? That's a rip-off!|50 đô? Chặt chém quá!
Can you do any better?|bớt chút được không|Can you do any better on the price?|Bớt chút được không?
I'll take it|mình lấy cái này|Okay, I'll take it.|Ok, mình lấy cái này.
Do you take cards?|có nhận thẻ không|Do you take cards?|Có nhận thẻ không?
cash only|chỉ nhận tiền mặt|Sorry, it's cash only.|Xin lỗi, chỉ nhận tiền mặt.
receipt|hóa đơn|Can I get a receipt?|Cho mình hóa đơn được không?
return|trả lại hàng|I'd like to return this.|Mình muốn trả lại món này.
exchange|đổi hàng|Can I exchange it for a different size?|Mình đổi size khác được không?
refund|hoàn tiền|Can I get a refund?|Mình được hoàn tiền không?
Do you need a bag?|cần túi không|Do you need a bag?|Bạn cần túi không?
a bit pricey|hơi đắt|It's nice, but it's a bit pricey.|Đẹp nhưng hơi đắt.
affordable|giá phải chăng|This place is pretty affordable.|Chỗ này giá phải chăng.
worth it|đáng tiền|It's expensive, but it's worth it.|Đắt nhưng đáng tiền.
window shopping|đi ngắm đồ|We just went window shopping.|Tụi mình chỉ đi ngắm đồ thôi.
souvenir|quà lưu niệm|I want to buy some souvenirs.|Mình muốn mua ít quà lưu niệm.
exchange money|đổi tiền|Where can I exchange money?|Đổi tiền ở đâu?
ATM|cây ATM|Is there an ATM around here?|Quanh đây có ATM không?
buy one, get one free|mua 1 tặng 1|It's buy one, get one free today.|Hôm nay mua 1 tặng 1.
out of stock|hết hàng|Sorry, it's out of stock.|Xin lỗi, hết hàng rồi.
checkout|quầy tính tiền|Where's the checkout?|Quầy tính tiền ở đâu?
on a budget|đang tiết kiệm|I'm on a tight budget this month.|Tháng này mình đang tiết kiệm.`,
d:`A|Hi, can I help you find anything?|Chào, mình giúp bạn tìm gì không?
B|I'm just looking, thanks. Actually, do you have this jacket in black?|Mình chỉ xem thôi, cảm ơn. À, áo khoác này có màu đen không?
A|Yes, here you go. Would you like to try it on?|Có, đây ạ. Bạn muốn thử không?
B|Sure. Where's the fitting room?|Có. Phòng thử đồ ở đâu?
A|Right over there. Let me know how it fits.|Ngay đằng kia. Mặc thử thấy sao thì báo mình nhé.
B|It fits well. How much is it?|Vừa lắm. Bao nhiêu vậy?
A|It's ninety dollars, but it's on sale today, twenty percent off.|90 đô, nhưng hôm nay giảm 20%.
B|It's still a bit pricey. Can you do any better?|Vẫn hơi đắt. Bớt chút được không?
A|Sorry, that's the best price. But it's really worth it.|Xin lỗi, đó là giá tốt nhất rồi. Nhưng đáng tiền lắm.
B|Okay, I'll take it. Do you take cards?|Ok, mình lấy. Có nhận thẻ không?`},

{title:"Sự cố & sức khỏe",topic:"Du lịch",scene:"Mua thuốc ở nhà thuốc khi đi du lịch",roleA:"a pharmacist helping a tourist who feels sick",
w:`I don't feel well|mình thấy không khỏe|I don't feel well today.|Hôm nay mình thấy không khỏe.
headache|đau đầu|I have a terrible headache.|Mình đau đầu kinh khủng.
stomachache|đau bụng|I think I have a stomachache from the food.|Chắc mình đau bụng do đồ ăn.
sore throat|đau họng|I've got a sore throat.|Mình bị đau họng.
fever|sốt|She has a high fever.|Cô ấy sốt cao.
catch a cold|bị cảm|I think I'm catching a cold.|Chắc mình sắp bị cảm.
dizzy|chóng mặt|I feel a little dizzy.|Mình thấy hơi chóng mặt.
pharmacy|nhà thuốc|Is there a pharmacy near here?|Gần đây có nhà thuốc không?
painkillers|thuốc giảm đau|Do you have any painkillers?|Bạn có thuốc giảm đau không?
see a doctor|đi khám bác sĩ|You should see a doctor.|Bạn nên đi khám bác sĩ.
make an appointment|đặt lịch hẹn|I'd like to make an appointment.|Mình muốn đặt lịch hẹn.
prescription|đơn thuốc|Do I need a prescription?|Có cần đơn thuốc không?
travel insurance|bảo hiểm du lịch|Do you have travel insurance?|Bạn có bảo hiểm du lịch không?
emergency|khẩn cấp|It's an emergency!|Đây là trường hợp khẩn cấp!
call an ambulance|gọi xe cấp cứu|Please call an ambulance!|Làm ơn gọi xe cấp cứu!
Help!|cứu với|Help! Someone stole my bag!|Cứu với! Có người giật túi của tôi!
stolen|bị trộm|My phone was stolen.|Điện thoại mình bị trộm.
police station|đồn cảnh sát|Where's the nearest police station?|Đồn cảnh sát gần nhất ở đâu?
report a theft|trình báo vụ trộm|I'd like to report a theft.|Mình muốn trình báo vụ trộm.
I lost my wallet|mình mất ví|I lost my wallet.|Mình bị mất ví.
embassy|đại sứ quán|I need to contact my embassy.|Mình cần liên lạc với đại sứ quán.
My phone died|điện thoại hết pin|My phone died. Can I borrow yours?|Điện thoại mình hết pin. Mượn của bạn được không?
charger|cục sạc|Do you have a phone charger?|Bạn có sạc điện thoại không?
food poisoning|ngộ độc thực phẩm|I think I got food poisoning.|Hình như mình bị ngộ độc thực phẩm.
Are you okay?|bạn ổn không|Are you okay? You look pale.|Bạn ổn không? Trông bạn xanh xao.
It hurts|bị đau|My ankle really hurts.|Mắt cá chân mình đau lắm.
twist my ankle|trẹo chân|I twisted my ankle on the stairs.|Mình bị trẹo chân ở cầu thang.
Get well soon|mau khỏe nhé|Get well soon!|Mau khỏe nhé!
take it easy|nghỉ ngơi, đừng gắng sức|Take it easy for a few days.|Nghỉ ngơi vài ngày đi.
nothing serious|không có gì nghiêm trọng|Don't worry, it's nothing serious.|Đừng lo, không có gì nghiêm trọng.`,
d:`A|Hi, how can I help you?|Chào, tôi giúp gì được?
B|Hi, I don't feel well. I have a headache and a sore throat.|Chào, mình thấy không khỏe. Mình đau đầu và đau họng.
A|I'm sorry to hear that. Do you have a fever?|Tiếc quá. Bạn có sốt không?
B|A little, and I feel a bit dizzy.|Hơi sốt, và mình thấy hơi chóng mặt.
A|It sounds like a cold. These painkillers should help.|Nghe giống cảm. Thuốc giảm đau này sẽ đỡ.
B|Do I need a prescription?|Có cần đơn thuốc không?
A|No, you don't. Take two every six hours.|Không cần. Uống hai viên mỗi sáu tiếng.
B|Got it. Should I see a doctor?|Hiểu rồi. Mình có nên đi khám không?
A|If it gets worse in two days, yes. For now, take it easy and drink lots of water.|Nếu hai ngày nữa nặng hơn thì nên. Giờ cứ nghỉ ngơi và uống nhiều nước.
B|Thanks so much. I appreciate it.|Cảm ơn nhiều. Mình rất cảm kích.`},

{title:"Nêu ý kiến, đồng ý & phản đối",topic:"Công việc",scene:"Bàn với đồng nghiệp có nên chạy chiến dịch tuần sau",roleA:"a coworker who wants to launch a campaign next week and asks the learner's opinion",
w:`In my opinion|theo mình|In my opinion, we should wait.|Theo mình, mình nên đợi.
I think so too|mình cũng nghĩ vậy|I think so too.|Mình cũng nghĩ vậy.
I totally agree|hoàn toàn đồng ý|I totally agree with you.|Mình hoàn toàn đồng ý với bạn.
Fair enough|cũng có lý|Fair enough. Let's try it your way.|Cũng có lý. Thử cách của bạn đi.
Good point|ý hay|Good point. I hadn't thought of that.|Ý hay. Mình chưa nghĩ tới.
I see what you mean|mình hiểu ý bạn|I see what you mean, but it's risky.|Mình hiểu ý bạn, nhưng rủi ro đó.
I'm not so sure about that|mình không chắc lắm|I'm not so sure about that.|Mình không chắc lắm về chuyện đó.
I see it differently|mình nhìn nhận khác|Actually, I see it differently.|Thật ra mình nhìn nhận khác.
That's true, but...|đúng vậy, nhưng...|That's true, but it's expensive.|Đúng vậy, nhưng nó đắt.
To be honest|thật lòng mà nói|To be honest, I don't like it.|Thật lòng mà nói, mình không thích.
on the fence|còn phân vân|I'm still on the fence about it.|Mình vẫn còn phân vân.
It depends|còn tùy|It depends on the budget.|Còn tùy ngân sách.
pros and cons|ưu và nhược|Let's look at the pros and cons.|Mình xem ưu và nhược đi.
I'm all for it|mình hoàn toàn ủng hộ|A four-day week? I'm all for it.|Làm 4 ngày một tuần? Mình hoàn toàn ủng hộ.
Exactly|chính xác|Exactly! That's what I meant.|Chính xác! Ý mình là vậy.
I couldn't agree more|quá đồng ý luôn|I couldn't agree more.|Mình quá đồng ý luôn.
I'd rather...|mình thà... hơn|I'd rather finish it today.|Mình thà làm xong hôm nay.
What do you think?|bạn nghĩ sao|What do you think?|Bạn nghĩ sao?
How do you feel about...?|bạn thấy... thế nào|How do you feel about the new plan?|Bạn thấy kế hoạch mới thế nào?
mixed feelings|cảm xúc lẫn lộn|I have mixed feelings about it.|Mình có cảm xúc lẫn lộn về chuyện đó.
You have a point|bạn nói có lý|You have a point there.|Bạn nói có lý đó.
agree to disagree|mỗi người một ý|Okay, let's agree to disagree.|Ok, mỗi người một ý vậy.
not a good idea|không phải ý hay|I don't think it's a good idea.|Mình không nghĩ đó là ý hay.
What if we...?|nếu mình... thì sao|What if we try a smaller test first?|Nếu mình thử nhỏ trước thì sao?
I suggest...|mình đề xuất...|I suggest we wait until next month.|Mình đề xuất đợi tới tháng sau.
on the other hand|mặt khác|On the other hand, it's very fast.|Mặt khác, nó rất nhanh.
I'm with you|mình đồng ý với bạn|I'm with you on this one.|Vụ này mình đứng về phía bạn.
That's a great idea|ý tưởng tuyệt|That's a great idea!|Ý tưởng tuyệt đó!
I'm against it|mình phản đối|Honestly, I'm against it.|Thật lòng, mình phản đối.
Let's go with...|chốt theo...|Let's go with option B.|Chốt phương án B nhé.`,
d:`A|So, should we launch the campaign next week? What do you think?|Vậy tuần sau có nên chạy chiến dịch không? Bạn nghĩ sao?
B|To be honest, I'm not so sure about that.|Thật lòng thì mình không chắc lắm.
A|Why not? The design is ready.|Sao vậy? Thiết kế xong rồi mà.
B|That's true, but we haven't tested the ads yet.|Đúng vậy, nhưng mình chưa thử quảng cáo.
A|Fair enough. But if we wait, we might lose the holiday sales.|Cũng có lý. Nhưng nếu đợi, mình có thể mất doanh số mùa lễ.
B|I see what you mean. What if we run a small test first?|Mình hiểu ý bạn. Nếu mình chạy thử nhỏ trước thì sao?
A|Good point. How long would that take?|Ý hay. Mất bao lâu?
B|About three days. Then we can look at the pros and cons.|Khoảng ba ngày. Rồi mình xem ưu nhược.
A|That makes sense to me. Let's go with that.|Nghe hợp lý. Chốt vậy đi.
B|Great. I couldn't agree more.|Tuyệt. Mình quá đồng ý.`},

{title:"Cụm động từ hay dùng",topic:"Đời sống",scene:"Kể chuyện với bạn về người quen và dự án",roleA:"a close friend catching up about a mutual friend and work",
w:`come up with|nghĩ ra|We need to come up with a new idea.|Mình cần nghĩ ra ý tưởng mới.
drop by|ghé qua|Feel free to drop by anytime.|Cứ ghé qua bất cứ lúc nào.
put off|trì hoãn|Stop putting it off.|Đừng trì hoãn nữa.
give up|bỏ cuộc|Don't give up!|Đừng bỏ cuộc!
find out|biết được, phát hiện|I just found out she's moving.|Mình vừa biết cô ấy sắp chuyển đi.
run out of|hết (thứ gì)|We ran out of milk.|Nhà hết sữa rồi.
look into|xem xét, tìm hiểu|I'll look into the problem.|Mình sẽ xem xét vấn đề đó.
turn down|từ chối|She turned down the offer.|Cô ấy từ chối lời mời làm việc.
show up|có mặt, xuất hiện|He didn't show up to the meeting.|Anh ấy không có mặt ở cuộc họp.
set up|sắp xếp, thiết lập|Can you set up a call?|Bạn sắp xếp một cuộc gọi được không?
deal with|xử lý|I'll deal with it tomorrow.|Mai mình xử lý.
get along with|hòa hợp với|I get along well with my coworkers.|Mình hòa hợp với đồng nghiệp.
catch up on|làm bù|I need to catch up on some work.|Mình cần làm bù ít việc.
back someone up|ủng hộ ai|Thanks for backing me up in the meeting.|Cảm ơn đã ủng hộ mình trong buổi họp.
hang up|cúp máy|Don't hang up!|Đừng cúp máy!
call back|gọi lại|Can I call you back in five minutes?|5 phút nữa mình gọi lại được không?
fill out|điền (mẫu)|Please fill out this form.|Vui lòng điền mẫu này.
sign up for|đăng ký|I signed up for a yoga class.|Mình đăng ký lớp yoga.
things work out|mọi chuyện suôn sẻ|I hope things work out for you.|Mong mọi chuyện suôn sẻ với bạn.
end up|rốt cuộc|We ended up staying home.|Rốt cuộc tụi mình ở nhà.
bring up|nhắc tới|Don't bring up politics at dinner.|Đừng nhắc chuyện chính trị lúc ăn.
point out|chỉ ra|Thanks for pointing that out.|Cảm ơn đã chỉ ra.
mess up|làm hỏng, làm sai|Sorry, I messed up the order.|Xin lỗi, mình làm sai đơn.
get over|vượt qua|It took me a while to get over it.|Mình mất một thời gian mới vượt qua.
count on|trông cậy vào|You can count on me.|Bạn cứ trông cậy vào mình.
cut back on|cắt giảm|I'm cutting back on sugar.|Mình đang giảm ăn đường.
keep up with|theo kịp|It's hard to keep up with all the emails.|Khó theo kịp hết đống email.
take over|tiếp quản|Can you take over while I'm away?|Bạn tiếp quản khi mình vắng được không?
go over|xem lại|Let's go over the plan once more.|Mình xem lại kế hoạch lần nữa.
run into|tình cờ gặp|I ran into an old friend yesterday.|Hôm qua mình tình cờ gặp bạn cũ.`,
d:`A|Guess who I ran into yesterday? Minh!|Đoán xem hôm qua mình tình cờ gặp ai? Minh!
B|No way! I just found out he's moving to Singapore.|Thật hả! Mình vừa biết anh ấy sắp chuyển sang Singapore.
A|Yeah, he turned down a job here and took one there.|Ừ, anh ấy từ chối việc ở đây để nhận việc bên đó.
B|Wow. I hope everything works out for him.|Ghê. Mong mọi chuyện suôn sẻ với anh ấy.
A|Me too. Anyway, how's your project going?|Mình cũng vậy. Mà dự án của bạn sao rồi?
B|Not great. I messed up the schedule, so I need to catch up on a lot of work.|Không ổn lắm. Mình làm hỏng lịch, nên phải làm bù nhiều việc.
A|Don't give up. You can count on me if you need help.|Đừng bỏ cuộc. Cần giúp cứ trông vào mình.
B|Thanks. Could you go over the plan with me tomorrow?|Cảm ơn. Mai bạn xem lại kế hoạch với mình được không?
A|Sure. I'll set up a call for ten.|Được. Mình sắp xếp cuộc gọi lúc 10 giờ.
B|Perfect. I'm looking forward to it.|Tuyệt. Mong tới lúc đó.`},

{title:"Thành ngữ thông dụng",topic:"Đời sống",scene:"Trò chuyện về công việc mới",roleA:"a friend asking how the learner's new job is going",
w:`a piece of cake|dễ ợt|The test was a piece of cake.|Bài kiểm tra dễ ợt.
break the ice|phá băng|Let's play a game to break the ice.|Chơi trò chơi để phá băng đi.
hit the road|lên đường, đi về|It's late. Let's hit the road.|Muộn rồi. Lên đường thôi.
call it a day|hôm nay đến đây thôi|I'm tired. Let's call it a day.|Mệt rồi. Hôm nay đến đây thôi.
under the weather|hơi mệt, không khỏe|I'm feeling a bit under the weather.|Mình thấy hơi không khỏe.
once in a blue moon|hiếm khi|I only eat fast food once in a blue moon.|Lâu lâu mình mới ăn đồ ăn nhanh.
cost an arm and a leg|đắt cắt cổ|That phone cost an arm and a leg.|Điện thoại đó đắt cắt cổ.
the last straw|giọt nước tràn ly|That was the last straw.|Đó là giọt nước tràn ly.
hit the nail on the head|nói trúng phóc|You hit the nail on the head.|Bạn nói trúng phóc.
a blessing in disguise|trong rủi có may|Losing that job was a blessing in disguise.|Mất việc đó là trong rủi có may.
get the hang of|quen tay, nắm được|You'll get the hang of it soon.|Bạn sẽ quen tay sớm thôi.
keep an eye on|để mắt tới|Can you keep an eye on my bag?|Bạn để mắt giúp túi mình được không?
in the same boat|cùng cảnh ngộ|Don't worry, we're all in the same boat.|Đừng lo, tụi mình cùng cảnh mà.
sleep on it|để suy nghĩ thêm|Let me sleep on it.|Để mình suy nghĩ thêm.
cut corners|làm ẩu, đi tắt|Don't cut corners on safety.|Đừng làm ẩu chuyện an toàn.
The ball is in your court|giờ tùy bạn quyết|I've made my offer. The ball is in your court.|Mình đề nghị rồi. Giờ tùy bạn.
get out of hand|vượt tầm kiểm soát|The party got out of hand.|Bữa tiệc vượt tầm kiểm soát.
better safe than sorry|cẩn tắc vô áy náy|Bring an umbrella. Better safe than sorry.|Mang dù đi. Cẩn tắc vô áy náy.
speak of the devil|vừa nhắc là tới|Speak of the devil, here she comes!|Vừa nhắc là tới, cô ấy kìa!
no pain, no gain|có công mài sắt|It's hard, but no pain, no gain.|Khó nhưng có công mài sắt.
a long shot|hy vọng mong manh|It's a long shot, but let's try.|Hơi khó thành, nhưng cứ thử.
learn the ropes|học việc, nắm cách làm|I'm still learning the ropes.|Mình vẫn đang học việc.
pull someone's leg|trêu ai|Relax, I'm just pulling your leg.|Bình tĩnh, mình trêu bạn thôi.
go the extra mile|làm hơn mức cần|She always goes the extra mile.|Cô ấy luôn làm nhiều hơn yêu cầu.
It's not rocket science|đâu có gì khó|Come on, it's not rocket science.|Thôi mà, đâu có gì khó.
out of the blue|bất ngờ|He called me out of the blue.|Anh ấy gọi mình bất ngờ.
kill time|giết thời gian|We played cards to kill time.|Tụi mình chơi bài giết thời gian.
bite off more than you can chew|ôm đồm quá sức|Don't bite off more than you can chew.|Đừng ôm đồm quá sức.
when pigs fly|còn lâu|He'll be on time when pigs fly.|Anh ta mà đúng giờ á? Còn lâu.
Break a leg!|chúc may mắn|Big presentation today? Break a leg!|Hôm nay thuyết trình lớn hả? Chúc may mắn!`,
d:`A|How's the new job? Are you getting the hang of it?|Việc mới sao rồi? Quen tay chưa?
B|Slowly. I'm still learning the ropes.|Từ từ. Mình vẫn đang học việc.
A|Don't worry. It's not rocket science. You'll be fine.|Đừng lo. Có gì khó đâu. Bạn sẽ ổn thôi.
B|I hope so. My boss called me out of the blue last night with a new project.|Mong vậy. Tối qua sếp gọi mình bất ngờ, giao dự án mới.
A|Be careful. Don't bite off more than you can chew.|Cẩn thận. Đừng ôm đồm quá sức.
B|I know. But no pain, no gain, right?|Biết mà. Nhưng có công mài sắt mà, đúng không?
A|True. Losing your old job was a blessing in disguise.|Đúng. Mất việc cũ đúng là trong rủi có may.
B|You hit the nail on the head. Anyway, it's late. I should hit the road.|Bạn nói trúng phóc. Mà muộn rồi. Mình phải về.
A|Okay. Good luck with the presentation tomorrow. Break a leg!|Ok. Mai thuyết trình may mắn nhé!
B|Thanks! I'll let you know how it goes.|Cảm ơn! Mình sẽ kể bạn nghe.`},

{title:"Thương lượng & thuyết phục",topic:"Công việc",scene:"Thương lượng giá với nhà cung cấp",roleA:"a supplier's sales manager negotiating price with a client",
w:`Here's the thing|vấn đề là thế này|Here's the thing: we don't have the budget.|Vấn đề là thế này: mình không có ngân sách.
budget|ngân sách|What's your budget for this?|Ngân sách cho việc này bao nhiêu?
any flexibility|có linh động không|Is there any flexibility on the price?|Giá có linh động được không?
meet halfway|mỗi bên nhường một chút|Can we meet halfway?|Mình mỗi bên nhường một chút được không?
That's the best we can do|đó là mức tốt nhất|Sorry, that's the best we can do.|Xin lỗi, đó là mức tốt nhất rồi.
It's a deal|chốt vậy|Okay, it's a deal.|Ok, chốt vậy.
counteroffer|đề nghị lại|Let me make a counteroffer.|Để mình đưa ra đề nghị khác.
win-win|đôi bên cùng có lợi|This is a win-win for both of us.|Đôi bên đều có lợi.
bottom line|giá chót, điểm mấu chốt|What's your bottom line?|Giá chót của bạn là bao nhiêu?
non-negotiable|không thể thương lượng|The deadline is non-negotiable.|Hạn chót không thể thương lượng.
I hear you, but...|mình hiểu, nhưng...|I hear you, but we need it by Friday.|Mình hiểu, nhưng tụi mình cần trước thứ Sáu.
If you could..., we could...|nếu bạn..., tụi mình sẽ...|If you could pay upfront, we could offer a discount.|Nếu bạn trả trước, tụi mình có thể giảm giá.
upfront|trả trước|We need thirty percent upfront.|Tụi mình cần trả trước 30%.
in the long run|về lâu dài|It'll save you money in the long run.|Về lâu dài nó sẽ giúp bạn tiết kiệm.
The way I see it|theo mình thấy|The way I see it, this is our best option.|Theo mình thấy, đây là lựa chọn tốt nhất.
I'd like to propose...|mình muốn đề xuất...|I'd like to propose a new plan.|Mình muốn đề xuất kế hoạch mới.
To be fair|công bằng mà nói|To be fair, they did deliver on time.|Công bằng mà nói, họ giao đúng hạn.
work something out|tìm ra cách giải quyết|I'm sure we can work something out.|Chắc chắn mình sẽ tìm ra cách.
That's a fair point|điểm đó hợp lý|That's a fair point.|Điểm đó hợp lý.
run it by|hỏi ý kiến ai|Let me run it by my boss first.|Để mình hỏi ý sếp trước.
get back to you on that|phản hồi vụ đó sau|Can I get back to you on that?|Vụ đó mình phản hồi sau được không?
commit to|cam kết|Can you commit to a one-year contract?|Bạn cam kết hợp đồng một năm được không?
terms|điều khoản|Let's go over the terms.|Mình xem lại điều khoản nhé.
What would it take to...?|cần gì để...|What would it take to close the deal today?|Cần gì để chốt hợp đồng hôm nay?
sweeten the deal|thêm ưu đãi|We can add free shipping to sweeten the deal.|Tụi mình thêm miễn phí giao hàng cho hấp dẫn hơn.
a ballpark figure|con số ước chừng|Can you give me a ballpark figure?|Cho mình con số ước chừng được không?
out of our price range|vượt tầm giá|I'm afraid it's out of our price range.|E là vượt tầm giá của tụi mình.
Trust me|tin mình đi|Trust me, it's worth it.|Tin mình đi, đáng mà.
I'm afraid...|e là... (từ chối lịch sự)|I'm afraid we can't do that.|E là tụi mình không làm vậy được.
Let's shake on it|bắt tay chốt|Great. Let's shake on it.|Tuyệt. Bắt tay chốt nhé.`,
d:`A|So, what do you think of our proposal?|Vậy bên bạn thấy đề xuất của chúng tôi thế nào?
B|It looks great, but here's the thing: it's a bit out of our price range.|Nhìn rất tốt, nhưng vấn đề là thế này: hơi vượt tầm giá của tụi mình.
A|I hear you. What's your budget?|Tôi hiểu. Ngân sách của bên bạn là bao nhiêu?
B|Can I give you a ballpark figure? Around ten thousand dollars.|Mình nói con số ước chừng nhé? Khoảng mười nghìn đô.
A|That's quite low. The best we can do is twelve.|Khá thấp. Mức tốt nhất là mười hai.
B|Is there any flexibility? Maybe we can meet halfway at eleven.|Có linh động được không? Có lẽ mình nhường nhau ở mức mười một.
A|If you could pay thirty percent upfront, we could do eleven.|Nếu bên bạn trả trước 30%, chúng tôi làm được mười một.
B|That's a fair point. Let me run it by my boss first.|Hợp lý. Để mình hỏi ý sếp trước.
A|Of course. And we'll add free training to sweeten the deal.|Dĩ nhiên. Và chúng tôi tặng thêm buổi đào tạo miễn phí.
B|That sounds like a win-win. I'll get back to you tomorrow.|Nghe đôi bên cùng có lợi. Mai mình phản hồi nhé.`},

{title:"Kể chuyện & than phiền lịch sự",topic:"Đời sống",scene:"Kể bạn nghe chuyến đi gặp sự cố khách sạn",roleA:"a friend asking about the learner's recent trip",
w:`You won't believe what happened|bạn không tin nổi đâu|You won't believe what happened today.|Bạn không tin nổi chuyện hôm nay đâu.
So basically|đại khái là|So basically, I missed the train.|Đại khái là mình lỡ tàu.
Long story short|nói ngắn gọn|Long story short, we got lost.|Nói ngắn gọn là tụi mình bị lạc.
All of a sudden|bỗng nhiên|All of a sudden, the lights went out.|Bỗng nhiên đèn tắt phụt.
It turns out|hóa ra|It turns out he was right.|Hóa ra anh ấy đúng.
Anyway, where was I?|mà mình đang nói tới đâu|Anyway, where was I?|Mà thôi, mình đang nói tới đâu rồi?
Guess what?|đoán xem|Guess what? I'm getting married!|Đoán xem? Mình sắp cưới!
To make matters worse|tệ hơn nữa|To make matters worse, it started raining.|Tệ hơn nữa là trời bắt đầu mưa.
Luckily|may là|Luckily, someone found my phone.|May là có người nhặt được điện thoại.
In the end|cuối cùng|In the end, everything was fine.|Cuối cùng mọi chuyện ổn cả.
I'm sorry to bother you, but...|xin lỗi làm phiền, nhưng...|I'm sorry to bother you, but my order is wrong.|Xin lỗi làm phiền, nhưng đơn của tôi bị sai.
There seems to be a problem with...|hình như có vấn đề với...|There seems to be a problem with my bill.|Hình như hóa đơn của tôi có vấn đề.
This isn't what I ordered|không phải món tôi gọi|Excuse me, this isn't what I ordered.|Xin lỗi, đây không phải món tôi gọi.
make a complaint|khiếu nại|I'd like to make a complaint about the service.|Tôi muốn khiếu nại về dịch vụ.
I've been waiting for...|tôi đã đợi...|I've been waiting for forty minutes.|Tôi đã đợi 40 phút rồi.
This is the second time|đây là lần thứ hai|This is the second time this has happened.|Đây là lần thứ hai chuyện này xảy ra.
I'd appreciate it if...|tôi sẽ rất cảm kích nếu...|I'd appreciate it if you could check again.|Tôi sẽ rất cảm kích nếu bạn kiểm tra lại.
speak to the manager|nói chuyện với quản lý|Could I speak to the manager, please?|Cho tôi nói chuyện với quản lý được không?
It's not your fault|không phải lỗi của bạn|I know it's not your fault.|Tôi biết không phải lỗi của bạn.
frustrating|bực bội|It's really frustrating.|Thật sự rất bực.
I understand, but...|tôi hiểu, nhưng...|I understand, but I paid for express delivery.|Tôi hiểu, nhưng tôi đã trả tiền giao nhanh.
What can you do about it?|bên bạn xử lý thế nào|What can you do about it?|Bên bạn có thể xử lý thế nào?
make up for it|bù đắp|Let us make up for it with a free dessert.|Cho phép chúng tôi bù bằng món tráng miệng miễn phí.
That's not acceptable|không chấp nhận được|Honestly, that's not acceptable.|Thật lòng, như vậy không chấp nhận được.
I'd like a refund|tôi muốn hoàn tiền|If you can't fix it, I'd like a refund.|Nếu không sửa được, tôi muốn hoàn tiền.
sort it out|giải quyết xong|Thanks for sorting it out so quickly.|Cảm ơn đã giải quyết nhanh.
What happened was...|chuyện là...|What happened was, the bus broke down.|Chuyện là xe buýt bị hỏng.
The funny thing is...|buồn cười là...|The funny thing is, I'd been there before.|Buồn cười là mình từng tới đó rồi.
Believe it or not|tin hay không thì|Believe it or not, I've never been on a plane.|Tin hay không thì mình chưa đi máy bay bao giờ.
At least|ít ra|At least nobody got hurt.|Ít ra không ai bị thương.`,
d:`A|How was your trip?|Chuyến đi sao rồi?
B|You won't believe what happened. Long story short, the hotel lost our reservation.|Bạn không tin nổi đâu. Nói ngắn gọn là khách sạn làm mất đặt phòng của tụi mình.
A|No way! What did you do?|Thật hả! Rồi bạn làm sao?
B|I asked to speak to the manager. I said, "I'm sorry to bother you, but this is not acceptable."|Mình xin gặp quản lý. Mình nói: "Xin lỗi làm phiền, nhưng như vậy không chấp nhận được."
A|Good for you. Did they fix it?|Hay lắm. Họ có xử lý không?
B|Well, to make matters worse, they were fully booked.|Tệ hơn nữa là họ hết phòng.
A|Oh no. That's so frustrating.|Ôi không. Bực thật.
B|Luckily, they found us a room at another hotel, and it turns out it was much nicer!|May là họ tìm cho tụi mình phòng ở khách sạn khác, hóa ra còn đẹp hơn nhiều!
A|Ha! A blessing in disguise.|Haha! Trong rủi có may.
B|Exactly. In the end, it was a great trip.|Chính xác. Cuối cùng chuyến đi rất tuyệt.`}
);
