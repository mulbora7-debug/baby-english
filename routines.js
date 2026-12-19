stories.mealtime = {
  title: "혼자서 냠냠! 재희 공주", emoji: "🥄", theme: "peach", tagline: "숟가락에 비친 내 얼굴이 거꾸로야!",
  scenes: [
    scene("내 밥그릇","🥣","Princess Jaehee sits down. “Here's my bowl! I can feed myself!”","재희 공주가 자리에 앉아요. “내 밥그릇이다! 혼자 먹을 수 있어!”","bowl","그릇","🥣","What's in the bowl?","I see rice!"),
    scene("오리도 같이 냠냠","🦆","There's a duck on her bib. “Hello, Duck!”","턱받이에 오리가 있어요. “오리야, 안녕!”","duck","오리","🦆","How do you say hello to Duck?","Hello, Duck!"),
    scene("숟가락 거울","🥄","Her spoon is a tiny mirror. Her face is upside down!","숟가락이 작은 거울 같아요. 얼굴이 거꾸로 보이네요!","spoon","숟가락","🥄","What can you see in your spoon?","I see my face!"),
    scene("내가 뜰래","🍚","“I can do it!” She scoops up a little rice. Yum!","“내가 할 수 있어!” 밥을 조금 떠서 냠!","rice","밥","🍚","Can you scoop up some rice?","Yes, I can!"),
    scene("볼에 붙은 손님","😂","A grain of rice sticks to her cheek. It makes her laugh!","밥풀 하나가 볼에 착 붙었어요. 재희가 깔깔 웃어요!","laugh","웃다","😂","What's on her cheek?","A grain of rice!"),
    scene("주황색 한 입","🥕","Next, a soft orange carrot. She chews it slowly.","이번엔 부드럽게 익힌 주황색 당근이에요. 천천히 꼭꼭 씹어요.","carrot","당근","🥕","What's the carrot like?","It's soft!"),
    scene("밥 속에 숨바꼭질","🫛","She stirs soft green peas into her rice. Peekaboo!","밥에 말랑말랑한 초록 완두콩을 섞어요. 숨었다가 까꿍!","peas","완두콩","🫛","Where are the peas hiding?","In the rice!"),
    scene("물 한 모금","💧","She takes a sip of water from her blue cup. Ahh!","파란 컵으로 물을 한 모금 마셔요. 아, 시원해!","water","물","💧","Would you like some water?","Yes, please!"),
    scene("배가 뭐라고 할까","😊","She pats her tummy. “I'm full. I'll stop now.”","배를 살살 토닥여요. “배불러. 이제 그만 먹을래.”","full","배부른","😊","What does your tummy say?","I'm full!"),
    scene("숟가락도 쉬어요","👋","She puts down her spoon and gives Duck a little wave.","숟가락을 내려놓고 턱받이 오리에게 살짝 손을 흔들어요.","wave","손을 흔들다","👋","What shall we say to Duck?","Bye, Duck!")
  ]
};
extraWords.mealtime = {
  1:["yellow","노란색","🟡"], 3:["mirror","거울","🪞"], 6:["orange","주황색","🟠"], 7:["green","초록색","🟢"], 8:["blue","파란색","🔵"]
};
conversations.mealtime = [
  ["그릇에 뭐가 있니?", "밥이 보여!", "🍚", "I see carrots!", "당근이 보여!", "🥕", "밥알이 소복소복 쌓였네!", "주황색이 쏙쏙 보이네!"],
  ["오리한테 어떻게 인사할까?", "오리야, 안녕!", "👋", "Quack, quack!", "꽥꽥!", "🦆", "오리도 날개를 흔들어!", "어라? 오리가 두 마리네!"],
  ["숟가락에 뭐가 보이니?", "내 얼굴이 보여!", "😊", "I see my nose!", "내 코가 보여!", "👃", "네가 웃으니까 거울도 웃네!", "코가 위아래로 쏙 바뀌었어!"],
  ["밥을 떠 볼 수 있니?", "응, 할 수 있어!", "🥄", "I'll try!", "한번 해 볼게!", "🙋", "숟가락에 작은 밥 산이 생겼어!", "천천히 해도 돼. 오리가 응원해!"],
  ["재희 볼에 뭐가 붙었어?", "밥풀 하나!", "🍚", "A little white dot!", "작은 하얀 점!", "⚪", "밥풀이 볼에 딱 붙어 버렸네!", "볼에 하얀 점이 콕!"],
  ["당근은 어때?", "부드러워!", "🥕", "It's orange!", "주황색이야!", "🟠", "꼭꼭 씹으니 사르르!", "숟가락에 주황색 해가 떴네!"],
  ["완두콩이 어디에 숨었지?", "밥 속에!", "🍚", "In the bowl!", "그릇 안에!", "🥣", "밥알 사이로 초록 머리가 쏙!", "그릇 속을 살짝 들여다보자!"],
  ["물 좀 마실래?", "응, 부탁해!", "💧", "No, thank you.", "난 괜찮아, 고마워.", "✋", "여기 있어. 한 모금 꿀꺽!", "그래, 마시고 싶을 때 말해 줘!"],
  ["네 배는 뭐라고 해?", "배불러!", "😊", "I'm still hungry!", "아직 배고파!", "🥣", "그럼 숟가락을 내려놓자.", "그럼 네가 먹고 싶은 만큼 더 먹자."],
  ["오리에게 뭐라고 할까?", "오리야, 잘 가!", "👋", "See you next time!", "다음에 또 만나!", "🦆", "꽥꽥! 오리도 인사해!", "다음 밥 먹을 때도 같이 앉자!"]
];

stories.brushing = {
  title: "즐겁게 치카치카! 재희 공주", emoji: "🪥", theme: "mint", tagline: "거울 속 사자랑 아빠랑, 2분 동안 치카치카!",
  scenes: [
    scene("하품이 두 번","🪞","At night, Princess Jaehee yawns. The girl in the mirror does too!","밤이 됐어요. 재희 공주가 하품하니 거울 속 아이도 따라 해요!","mirror","거울","🪞","Who do you see in the mirror?","I see myself!"),
    scene("칫솔아, 안녕","🪥","“I can brush my teeth!” She waves her pink toothbrush.","“내가 이를 닦을래!” 재희가 분홍 칫솔을 흔들어요.","toothbrush","칫솔","🪥","What's in your hand?","My toothbrush!"),
    scene("콩알만큼 콕","🫛","Dad adds a dot of toothpaste the size of a pea.","아빠가 칫솔에 완두콩 한 알만큼 치약을 콕 짜 줘요.","pea","완두콩 한 알","🫛","How big is the dot?","As big as a pea!"),
    scene("모래시계 뒤집기","⏳","She flips the timer. Two minutes to brush!","재희가 모래시계를 뒤집어요. 이제 2분 동안 치카치카!","timer","타이머","⏳","How long shall we brush?","Two minutes!"),
    scene("앞니에 동그라미","🦷","She brushes her front teeth in little circles. Round and round!","앞니를 살살 닦아요. 작은 동그라미를 그리며 빙글빙글!","teeth","이","🦷","What shape shall we make?","Little circles!"),
    scene("거울 속 아기 사자","🦁","She opens wide like a lion and brushes her back teeth.","사자처럼 입을 아 벌리고 안쪽 어금니를 닦아요.","lion","사자","🦁","Can you open wide like a lion?","Yes, I can!"),
    scene("거품 수염이 뿅","🫧","She brushes the inside of her teeth. Bubbles tickle her lips!","이 안쪽도 닦아요. 보글보글, 거품이 입술을 간질여요!","bubbles","거품","🫧","What do the bubbles look like?","A fluffy cloud!"),
    scene("아빠랑 마무리","🤝","“Can you help me, Dad?” Dad brushes the last few spots.","“아빠, 도와줄래요?” 아빠가 구석구석 마저 닦아 줘요.","help","돕다","🤝","How can you ask Dad for help?","Can you help me, Dad?"),
    scene("거품아, 잘 가","🚰","Time's up! She spits the bubbles into the sink.","시간이 다 됐어요! 세면대에 거품을 퉤 뱉어요.","sink","세면대","🚰","Where do the bubbles go?","Into the sink!"),
    scene("똑같은 웃음 두 개","😁","The clean brush stands in a cup. Jaehee and Dad smile!","깨끗한 칫솔이 컵에 쏙! 재희와 아빠가 거울을 보며 활짝 웃어요!","smile","웃다","😁","Can you show me your smile?","Here's my smile!")
  ]
};
extraWords.brushing = {
  1:["night","밤","🌙"], 2:["pink","분홍색","🩷"], 3:["Dad","아빠","👨"], 4:["two","둘","2️⃣"], 5:["circles","동그라미","⚪"]
};
conversations.brushing = [
  ["거울에 누가 보이니?", "내가 보여!", "🪞", "A sleepy princess!", "졸린 공주님!", "👸", "윙크해 봐. 똑같이 따라 하네!", "하품이 쩍! 나도 졸려!"],
  ["손에 뭘 들고 있니?", "내 칫솔이야!", "🪥", "A pink toothbrush!", "분홍 칫솔이야!", "🩷", "칫솔을 흔들어서 인사해 보자!", "거울 속 칫솔도 분홍색이네!"],
  ["치약을 얼마나 짰어?", "완두콩 한 알만큼!", "🫛", "Just a tiny dot!", "아주 조금만 콕!", "⚪", "조그만 콩알이 칫솔에 쏙!", "칫솔에 작은 점이 생겼네!"],
  ["얼마나 오래 닦을까?", "2분 동안!", "2️⃣", "Until the sand runs out!", "모래가 다 떨어질 때까지!", "⏳", "아빠랑 같이 시작하자!", "사르르, 모래가 내려가기 시작했어!"],
  ["어떤 모양을 그릴까?", "작은 동그라미!", "⚪", "Tiny rings!", "작은 고리!", "🌀", "작게 작게 빙글빙글!", "동그란 고리가 나란히 생겼네!"],
  ["사자처럼 입을 크게 벌릴 수 있어?", "응, 할 수 있어!", "🙋", "Look! Like this!", "봐, 이렇게!", "🦁", "입을 벌리니 어금니가 보여!", "거울 속에도 아기 사자가 나타났어!"],
  ["거품이 뭐처럼 보여?", "폭신한 구름!", "☁️", "A white beard!", "하얀 수염!", "🫧", "입술 위로 구름이 둥실둥실!", "아빠보다 수염이 더 길어졌네!"],
  ["아빠한테 어떻게 도와달라고 할까?", "아빠, 도와줄래요?", "👨", "Help me, please!", "도와주세요!", "🤝", "그럼! 위아래 꼼꼼히 닦아 줄게.", "좋아! 맨 뒤 어금니도 살살!"],
  ["거품은 어디로 갈까?", "세면대 안으로!", "🚰", "Down the drain!", "물 빠지는 구멍으로!", "🌀", "퉤! 거품이 쏙 나왔어!", "빙글빙글, 거품아 안녕!"],
  ["웃는 얼굴을 보여 줄래?", "이게 내 웃는 얼굴이야!", "😁", "Yes! Cheese!", "응! 치즈!", "😊", "거울 속 네 얼굴도 활짝!", "아빠도 같이 치즈!"]
];
