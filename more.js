stories.dinosaur = {
  title: "공룡 탐험가 재희 공주", emoji: "🦕", theme: "forest", tagline: "아기 공룡의 빨간 연을 날려요",
  scenes: [
    scene("꼭꼭 숨어라","🗺️","Princess Jaehee opens her map. A little dinosaur hides behind it!","재희 공주가 지도를 펼쳐요. 아기 공룡이 지도 뒤에 쏙 숨어요!","map","지도","🗺️","Psst! Can you see a dinosaur?","Yes! I see one!"),
    scene("커다란 발자국","👣","Look! A big footprint right next to Jaehee's boot!","우와! 재희의 장화 바로 옆에 커다란 발자국이 있어요!","footprint","발자국","👣","How big is the footprint?","It's huge!"),
    scene("킥킥, 누구지?","🍃","Listen! Someone is giggling behind the leaves. Hee hee!","잘 들어 봐요! 나뭇잎 뒤에서 누가 웃어요. 키득키득!","leaves","나뭇잎","🍃","What do you hear?","I hear giggles!"),
    scene("까꿍, 아기 공룡","🦕","Peekaboo! A little green dinosaur pops out. “I'm Dino!”","까꿍! 작은 초록 공룡이 고개를 쏙 내밀어요. “난 디노야!”","dinosaur","공룡","🦕","Who's there?","A baby dinosaur!"),
    scene("연도 숨었네","🪁","“My red kite is hiding, too,” says Dino. Jaehee looks up.","“내 빨간 연도 숨었어.” 디노의 말에 재희가 위를 올려다봐요.","kite","연","🪁","Where's the kite?","In the tree!"),
    scene("꼬리를 찾았어","🎀","A long red ribbon is caught in a bush. It's the kite's tail!","긴 빨간 리본이 덤불에 걸려 있어요. 바로 연의 꼬리예요!","ribbon","리본","🎀","What color is the ribbon?","It's red!"),
    scene("살살 풀어 줘요","🤝","“I'll help!” Jaehee untangles the ribbon. The kite floats down.","“내가 도와줄게!” 재희가 리본을 풀자 연이 사뿐히 내려와요.","help","돕다","🤝","Can you help Dino?","I can help!"),
    scene("디노의 새 모자","🎩","Plop! The kite lands on Dino's head. “Look at my new hat!”","폭! 연이 디노 머리에 사뿐히 앉아요. “내 새 모자 좀 봐!”","hat","모자","🎩","What's on Dino's head?","A funny hat!"),
    scene("모자가 날아가요","🏃","Run, run, run! Up goes the kite. “My hat can fly!”","달려, 달려, 달려! 연이 위로 쑥 떠올라요. “내 모자가 날아간다!”","run","달리다","🏃","How fast can you run?","Really fast!"),
    scene("내일 또 숨바꼭질","👋","“Goodbye, Dino! Tomorrow I'll hide!” Dino waves his tail.","“잘 가, 디노! 내일은 내가 숨을게!” 디노가 꼬리를 살랑살랑 흔들어요.","goodbye","잘 가","👋","What do we say to Dino?","Goodbye, Dino!")
  ]
};
extraWords.dinosaur = {
  2:["boot","장화","👢"], 3:["listen","귀 기울여 듣다","👂"], 4:["green","초록색","🟢"],
  5:["tree","나무","🌳"], 9:["up","위로","☝️"]
};
conversations.dinosaur = [
  ["쉿! 공룡이 보여?", "응! 한 마리 보여!", "🙋", "Right by the map!", "지도 바로 옆에 있어!", "🗺️", "쉿, 재희는 아직 못 봤어!", "재희가 고개를 돌리면 보이겠다!"],
  ["발자국이 얼마나 커?", "엄청 커!", "🙆", "Bigger than my boot!", "내 장화보다 커!", "👢", "두 팔로 얼마나 큰지 보여 줄래?", "장화가 몇 짝이나 들어갈까?"],
  ["무슨 소리가 들려?", "키득키득 웃는 소리!", "😄", "I hear the leaves!", "나뭇잎 소리가 들려!", "🍃", "키득키득! 같이 웃어 볼까?", "바스락바스락, 누가 숨어 있나 봐!"],
  ["거기 누구야?", "아기 공룡이야!", "🦕", "My new friend, Dino!", "내 새 친구 디노야!", "🫶", "잎사귀 뒤에 꼭꼭 숨어 있었네!", "디노한테 손을 흔들어 줘!"],
  ["연이 어디 있어?", "나무에 있어!", "🌳", "Up there!", "저 위에!", "☝️", "나뭇가지 사이에 쏙 끼었네!", "아하, 빨간 꼬리가 보여!"],
  ["리본은 무슨 색이야?", "빨간색이야!", "🔴", "Red like a cherry!", "체리처럼 빨개!", "🍒", "빨간 리본을 따라가 보자!", "체리 빛깔 꼬리가 살랑살랑!"],
  ["디노를 도와줄래?", "내가 도와줄게!", "🤝", "Yes! I'll go slowly.", "응! 천천히 풀게.", "🐌", "고마워! 리본이 쏙 빠졌어!", "살살, 달팽이처럼 천천히!"],
  ["디노 머리 위에 뭐가 있지?", "웃긴 모자야!", "🎩", "It's his kite!", "디노의 연이야!", "🪁", "너도 머리에 살짝 얹어 볼래?", "연이 모자로 변신했네!"],
  ["얼마나 빨리 달릴 수 있어?", "정말 빨리!", "⚡", "As fast as a rabbit!", "토끼만큼 빨리!", "🐇", "손가락 두 개로 무릎 위를 달려 봐!", "깡충깡충, 연도 따라 뛰네!"],
  ["디노한테 뭐라고 할까?", "잘 가, 디노!", "👋", "See you tomorrow!", "내일 또 만나!", "☀️", "디노의 꼬리도 살랑살랑, 안녕!", "내일은 빨간 연을 더 높이 날리자!"]
];

stories.clinic = {
  title: "재희 의사 선생님", emoji: "🏥", theme: "mint", tagline: "콩닥콩닥, 친구들의 마음도 들어요",
  scenes: [
    scene("햇살 병원이 열려요","🏥","Doctor Jaehee opens the hospital doors. Good morning!","재희 의사 선생님이 병원 문을 열어요. 좋은 아침이에요!","hospital","병원","🏥","Who works here?","Doctor Jaehee!"),
    scene("몸이 뜨거워요","🤒","Minho hugs his teddy bear. “I feel hot,” he says.","민호가 곰 인형을 꼭 안고 말해요. “몸이 뜨거워요.”","hot","뜨거운","🤒","How do you feel?","I feel hot."),
    scene("삑, 열이 나네요","🌡️","Beep! Jaehee checks Minho's temperature. He has a fever.","삑! 재희 선생님이 민호의 체온을 재요. 열이 나네요.","temperature","체온","🌡️","What sound did you hear?","Beep!"),
    scene("가슴에서 나는 소리","🩺","Jaehee listens to Minho's heart. Thump, thump!","재희 선생님이 민호의 심장 소리를 들어요. 콩닥콩닥!","heart","심장","❤️","Can I listen to your heart?","Yes, you can."),
    scene("노란 이불 속 동화","📖","Minho rests under a yellow blanket. Jaehee reads him a book.","민호가 노란 이불을 덮고 쉬어요. 재희 선생님이 책을 읽어 줘요.","book","책","📖","Would you like a story?","Yes, please!"),
    scene("무릎이 아파요","🦵","Yuna comes in with a ball. “Ouch! I hurt my knee!”","유나가 공을 안고 들어와요. “아야! 무릎을 다쳤어요!”","knee","무릎","🦵","Where does it hurt?","My knee hurts."),
    scene("손을 꼭 잡고","🤝","Yuna looks worried. Jaehee holds her hand.","유나가 걱정스러운 얼굴을 해요. 재희 선생님이 손을 꼭 잡아 줘요.","hand","손","✋","Can I hold your hand?","Yes, please."),
    scene("반짝반짝 별 하나","🩹","Jaehee cleans the scrape and puts a star bandage on Yuna's knee.","재희 선생님이 까진 곳을 깨끗이 닦고 무릎에 별 무늬 밴드를 붙여 줘요.","bandage","밴드","🩹","What's on the bandage?","A star!"),
    scene("활짝 웃는 두 친구","😊","“Look, Minho! A star on my knee!” The two friends smile.","“민호야, 봐! 내 무릎에 별이 떴어!” 두 친구가 활짝 웃어요.","smile","미소 짓다","😊","Can you show me your smile?","Yes! Watch me!"),
    scene("선생님께 드리는 그림","🎨","Days later, both friends feel better. They give Jaehee a picture of a heart.","며칠 뒤, 몸이 나아진 두 친구가 재희 선생님께 하트 그림을 선물해요.","picture","그림","🎨","What can we say to Doctor Jaehee?","Thank you!")
  ]
};
extraWords.clinic = {
  1:["doctor","의사","👩‍⚕️"], 2:["bear","곰","🧸"], 5:["yellow","노란색","🟡"],
  6:["ball","공","⚽"], 8:["star","별","⭐"]
};
conversations.clinic = [
  ["여기서 누가 일해?", "재희 선생님!", "👩‍⚕️", "I do! I'm the doctor!", "나야! 내가 의사야!", "🙋", "재희 선생님, 좋은 아침이에요!", "선생님, 첫 환자가 왔어요!"],
  ["몸이 어때?", "몸이 뜨거워요.", "🤒", "I feel sick.", "몸이 아파요.", "🧸", "그렇구나. 체온을 재 볼게.", "말해 줘서 고마워. 선생님이 살펴볼게."],
  ["무슨 소리가 들렸어?", "삑!", "🌡️", "I heard a beep!", "삑 소리가 들렸어요!", "👂", "체온계가 삑 하고 알려 주네!", "곰돌이도 귀를 쫑긋 세웠어!"],
  ["심장 소리를 들어도 될까?", "네, 들어 보세요.", "❤️", "Teddy first, please.", "곰돌이부터 들어 주세요.", "🧸", "콩닥콩닥, 작은 북이 울리네!", "곰돌이 먼저, 그다음은 네 차례!"],
  ["이야기 하나 들려줄까?", "네, 들려주세요!", "📖", "A bear story, please!", "곰 이야기로 해 주세요!", "🐻", "첫 장을 사르르 넘겨 볼게.", "옛날 옛날에 아기 곰 한 마리가 살았대."],
  ["어디가 아파?", "무릎이 아파요.", "🦵", "Right here.", "바로 여기요.", "☝️", "무릎이 따끔따끔했겠다.", "어디인지 알려 줘서 고마워."],
  ["손을 잡아 줄까?", "네, 잡아 주세요.", "🤝", "Yes, please stay with me.", "네, 제 곁에 있어 주세요.", "🫶", "손을 살포시 잡아 줄게.", "물론이지. 네 옆에 있을게."],
  ["밴드에 뭐가 있어?", "별이요!", "⭐", "A shiny star!", "반짝이는 별이요!", "✨", "무릎에 작은 별이 떴네!", "반짝반짝, 손가락으로 별을 그려 봐!"],
  ["웃는 얼굴을 보여 줄래?", "네! 저를 보세요!", "😊", "Here's my biggest smile!", "제일 크게 웃어 볼게요!", "😁", "눈까지 반달이 됐네!", "네가 웃으니 나도 웃음이 나!"],
  ["재희 선생님께 뭐라고 할까?", "감사합니다!", "💛", "This is for you!", "선생님께 드릴게요!", "🎁", "활짝 웃는 모습을 보니 기뻐!", "고마워! 병원 벽에 걸어 둘게."]
];

stories.president = {
  title: "대통령 재희 공주", emoji: "👸", theme: "ocean", tagline: "새들도 아이들도 신나는 공원을 만들어요",
  scenes: [
    scene("반가워요, 대통령님","👋","Princess Jaehee is the president. She waves hello!","재희 공주는 대통령이에요. 손을 흔들며 인사해요!","president","대통령","👸","Can you wave hello?","Hello, President Jaehee!"),
    scene("텅 빈 풀밭","🏘️","Look at all the grass in Star Town! What could we build here?","별빛 마을의 넓은 풀밭을 봐요! 여기에 뭘 만들면 좋을까요?","town","마을","🏘️","What's on the ground?","Green grass!"),
    scene("아이들의 소원","🏃","Jaehee asks the children, “What do you need?” “A place to play!”","재희가 아이들에게 물어요. “뭐가 필요해?” “뛰어놀 곳이요!”","play","놀다","🏃","What do you need?","A place to play!"),
    scene("짹짹, 우리도요","🐦","“What do you need?” she asks the birds. “Trees for our nests!”","“너희는 뭐가 필요하니?” 새들에게도 물어요. “둥지를 지을 나무요!”","birds","새들","🐦","What do the birds need?","They need trees!"),
    scene("두 소원을 한 장에","✏️","Jaehee draws a park. Look! A playground under the trees!","재희가 공원을 그려요. 보세요! 나무 아래에 놀이터가 있어요!","park","공원","🏞️","What shall we draw?","Let's draw a park!"),
    scene("무엇부터 만들까","🗳️","A swing or a slide? The children vote on what to build first.","그네와 미끄럼틀 중에 뭘 먼저 만들까요? 아이들이 투표를 해요.","vote","투표하다","🗳️","Which should we build first, a swing or a slide?","The slide, please!"),
    scene("짝짝짝, 미끄럼틀","🛝","The slide gets the most votes. First the yellow slide, then the swing!","미끄럼틀이 가장 많은 표를 받았어요. 먼저 노란 미끄럼틀, 그다음은 그네예요!","slide","미끄럼틀","🛝","What color is the slide?","It's yellow!"),
    scene("우리 손으로 함께","🌳","“Let's build it together!” Jaehee and her friends plant trees.","“우리 같이 만들자!” 재희와 친구들이 나무를 심어요.","trees","나무들","🌳","Can you help us?","Let's build it together!"),
    scene("그늘 아래 씽씽","👇","The park is ready! Down we go! The birds cheer from the trees.","공원이 완성됐어요! 미끄럼틀을 타고 아래로 슝! 나무 위의 새들도 응원해요.","down","아래로","👇","Ready to slide?","Down we go!"),
    scene("모두의 공원","🧺","Everyone has a picnic. The birds sing for the whole town!","모두 함께 소풍을 즐겨요. 새들이 온 마을을 위해 노래해요!","picnic","소풍","🧺","Who is this park for?","It's for everyone!")
  ]
};
extraWords.president = {
  1:["wave","손을 흔들다","👋"], 2:["grass","풀","🌱"], 5:["draw","그리다","✏️"],
  7:["yellow","노란색","🟡"], 10:["sing","노래하다","🎤"]
};
conversations.president = [
  ["손을 흔들며 인사할래?", "재희 대통령님, 안녕하세요!", "👋", "Good morning!", "좋은 아침이에요!", "☀️", "재희도 손을 번쩍 들었어!", "햇살도 반짝 인사하네!"],
  ["땅에 뭐가 있어?", "초록 풀이야!", "🌱", "Soft grass!", "폭신한 풀이야!", "🍃", "초록 양탄자를 깔아 놓은 것 같아!", "발끝이 간질간질하겠다!"],
  ["뭐가 필요해?", "뛰어놀 곳이요!", "🏃", "A playground, please!", "놀이터를 만들어 주세요!", "🛝", "두 팔을 쭉 펴고 달릴 곳이 좋겠다!", "좋아, 놀이터를 그려 볼게!"],
  ["새들에게 뭐가 필요할까?", "나무가 필요해!", "🌳", "A home!", "집이 필요해!", "🏡", "가지 위에 둥지를 지으면 되겠다!", "아기 새도 편히 잘 수 있겠다!"],
  ["뭘 그릴까?", "공원을 그리자!", "🏞️", "A big tree!", "커다란 나무 한 그루!", "🌳", "공원에 놀이터도 쏙 넣자!", "네가 그린 가지에 새가 앉았어!"],
  ["그네랑 미끄럼틀 중에 뭘 먼저 만들까?", "미끄럼틀부터요!", "🛝", "The swing first!", "그네부터요!", "🖐️", "슝! 미끄럼틀에 한 표!", "흔들흔들, 그네에 한 표!"],
  ["미끄럼틀은 무슨 색이야?", "노란색이야!", "🟡", "Yellow like the sun!", "해님처럼 노란색이야!", "☀️", "노란 길이 아래로 쭉 이어지네!", "햇살을 타고 내려오는 기분이겠다!"],
  ["우리를 도와줄래?", "같이 만들자!", "🤝", "I'll plant a tree!", "내가 나무를 심을게!", "🌱", "여럿이 모이니 힘이 나!", "나는 나무에 물을 줄게!"],
  ["미끄럼틀 탈 준비 됐어?", "아래로 슝!", "👇", "Ready! One, two, three!", "준비됐어! 하나, 둘, 셋!", "3️⃣", "손가락으로 팔을 타고 슝 내려가 봐!", "셋까지 세니까 새들도 짹짹짹!"],
  ["이 공원은 누구를 위한 공원이지?", "모두를 위한 공원이야!", "🫶", "For you and me!", "너랑 나를 위한 공원이야!", "👭", "우리 모두 소풍 가자!", "내 옆에 네 자리도 있어!"]
];

stories.snowy = {
  title: "재희공주의 스노위를 찾아라!", emoji: "🐰", theme: "mint", tagline: "플로라비아 왕국의 재희 공주가 정원에서 잃어버린 토끼 스노위를 찾아요",
  scenes: [
    scene("눈처럼 하얀 토끼","🐰","In the kingdom of Floravia, Princess Jaehee has a white bunny named Snowy.","플로라비아 왕국의 재희 공주는 눈처럼 하얀 토끼 스노위를 키워요.","bunny","토끼","🐰","Who lives with Jaehee?","Snowy, the bunny!"),
    scene("정원으로 소풍 가요","🏞️","Today they go outside for a picnic in the castle garden.","오늘은 둘이 성 밖 정원으로 소풍을 나가요.","picnic","소풍","🏞️","Where shall we have our picnic?","In the garden!"),
    scene("팔랑팔랑 노란 날개","🦋","Jaehee opens the basket. Snowy hops after a yellow butterfly.","재희가 바구니를 여는 사이에 스노위는 노란 나비를 따라 깡충깡충 뛰어가요.","butterfly","나비","🦋","What does Snowy see?","A yellow butterfly!"),
    scene("스노위가 사라졌어요","🔎","Oh no! Snowy is gone! Jaehee looks behind the basket. No bunny!","어떡하죠? 스노위가 사라졌어요! 재희가 바구니 뒤를 살펴봐도 안 보여요!","basket","바구니","🧺","Can you help me find Snowy?","Yes! Let's look together!"),
    scene("스노위야, 어디 있니","📣","Jaehee calls out, “Snowy, where are you?” Only a bird answers. Tweet, tweet!","재희가 불러요. “스노위야, 어디 있니?” 작은 새만 짹짹 대답해요.","bird","새","🐦","Can you call Snowy?","Snowy, where are you?"),
    scene("작은 발자국","🐾","Wait! Jaehee spots tiny paw prints in the dirt.","잠깐! 재희가 흙길에서 작은 발자국을 발견해요.","paw prints","동물 발자국","🐾","Whose paw prints are these?","They're Snowy's!"),
    scene("분수 옆 장미꽃","🌹","Jaehee follows the prints to some pink roses by the fountain. Rustle, rustle!","재희가 발자국을 따라 분수 옆 분홍 장미꽃까지 왔어요. 그때, 부스럭부스럭!","roses","장미꽃","🌹","Where should we look?","By the roses!"),
    scene("귀 두 개가 쫑긋","👂","Two white ears pop up. And a tiny crown! “I found you, Snowy!”","하얀 귀 두 개가 쫑긋! 작은 왕관도 보여요! “찾았다, 스노위!”","ears","귀","👂","How many ears can you see?","Two ears!"),
    scene("다시 만난 두 친구","🫶","Jaehee sits on the grass. Snowy hops into her lap. “I missed you!”","재희가 풀밭에 앉자 스노위가 무릎 위로 깡충 뛰어올라요. “보고 싶었어!”","hop","깡충 뛰다","🐇","What shall we say to Snowy?","I missed you!"),
    scene("집으로 돌아와서","📖","Back home, Jaehee reads Snowy a book. A yellow butterfly is in the story, too!","집에서 재희가 스노위에게 책을 읽어 줘요. 이야기 속에도 노란 나비가 나와요!","book","책","📖","What do they find in the story?","That butterfly again!")
  ]
};
extraWords.snowy = {
  1:["white","하얀색","⚪"], 2:["castle","성","🏰"], 3:["yellow","노란색","🟡"],
  8:["crown","왕관","👑"], 10:["home","집","🏡"]
};
conversations.snowy = [
  ["재희랑 누가 같이 살아?", "토끼 스노위야!", "🐰", "A bunny with a crown!", "왕관을 쓴 토끼야!", "👑", "꼬리가 눈송이처럼 동글동글해!", "작은 왕관이 귀 사이에서 반짝여!"],
  ["우리 어디로 소풍 갈까?", "정원으로 가자!", "🌷", "By the castle!", "성 옆으로 가자!", "🏰", "꽃향기가 솔솔 나는 곳이야!", "성 옆에 돗자리를 활짝 펴자!"],
  ["스노위 눈에 뭐가 보여?", "노란 나비가 보여!", "🦋", "Something yellow!", "뭔가 노란 게 보여!", "🟡", "손으로 날개를 만들어 팔랑팔랑!", "노란 날개가 멀리 날아가네!"],
  ["스노위 찾는 걸 도와줄래?", "응! 같이 찾자!", "🔎", "I'll look over here!", "내가 이쪽을 찾아볼게!", "👀", "고마워! 어디부터 살펴볼까?", "그럼 나는 반대쪽을 볼게!"],
  ["스노위를 불러 줄래?", "스노위야, 어디 있니?", "📣", "Snowy, come back!", "스노위야, 돌아와!", "👋", "짹짹! 새가 대답했어.", "귀를 쫑긋 세우고 들어 보자."],
  ["누구 발자국일까?", "스노위 발자국이야!", "🐰", "A bunny's!", "토끼 발자국이야!", "🐾", "스노위가 여기까지 왔구나!", "발자국을 따라가면 찾을 수 있겠다!"],
  ["어디를 살펴볼까?", "장미꽃 옆을 보자!", "🌹", "By the fountain!", "분수 옆을 보자!", "⛲", "꽃잎 사이에 뭔가 하얀 게 보여!", "물소리 사이로 부스럭 소리가 들려!"],
  ["귀가 몇 개 보여?", "귀 두 개!", "👂", "One, two!", "하나, 둘!", "2️⃣", "우리도 두 손으로 토끼 귀를 만들어 봐!", "작은 왕관까지 보이네. 스노위가 맞아!"],
  ["스노위한테 뭐라고 할까?", "보고 싶었어!", "🫶", "I'm so glad you're back!", "돌아와서 정말 기뻐!", "😊", "스노위도 코끝을 비비며 반기네!", "스노위도 기쁜지 재희 품에 쏙 안겼어!"],
  ["둘이 이야기 속에서 뭘 찾았어?", "또 그 나비야!", "🦋", "A yellow butterfly!", "노란 나비야!", "🟡", "이번엔 스노위가 책에 코를 콕 댔어!", "손으로 나비처럼 팔랑팔랑 인사해 볼까?"]
];
