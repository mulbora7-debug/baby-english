const scene = (title, emoji, en, ko, word, wordKo, wordEmoji, ask, reply) => ({
  title, emoji, en, ko, word, wordKo, wordEmoji, ask, reply
});

const stories = {
  cinderella: {
    title: "재희 신데렐라", emoji: "👗", theme: "rose", tagline: "친절한 마음과 반짝이는 무도회",
    scenes: [
      scene("친절한 재희 신데렐라","🧹","Jaehee is Cinderella. She shares her bread to help a hungry mouse.","재희 신데렐라가 배고픈 생쥐에게 빵을 나눠 줘요.","help","돕다","🤝","Can you help?","I can help!"),
      scene("반짝이는 초대장","💌","An invitation to the ball! But Jaehee has no party dress.","무도회 초대장이 왔어요! 그런데 재희는 입고 갈 드레스가 없어요.","invitation","초대장","💌","What is this?","It is an invitation!"),
      scene("다정한 요정","🪄","A fairy waves her wand. “My magic ends at midnight!”","요정이 지팡이를 흔들어요. “밤 열두 시가 되면 마법이 풀린단다!”","fairy","요정","🧚","Who is she?","She is a fairy!"),
      scene("호박 마차","🎃","Poof! A pumpkin turns into a golden coach.","펑! 호박이 황금 마차로 변했어요.","coach","마차","🐴","What is it?","It is a coach!"),
      scene("파란 드레스","👗","Now Jaehee has a blue dress and two glass shoes!","재희가 파란 드레스를 입고 유리 구두를 신었어요!","dress","드레스","👗","What color is the dress?","It is blue!"),
      scene("즐거운 춤","💃","The music starts. Jaehee and the prince dance together.","음악이 흐르자 재희와 왕자가 함께 춤을 춰요.","dance","춤추다","💃","Shall we dance?","Let's dance!"),
      scene("열두 시 종소리","🕛","The clock strikes twelve. Oh no! The magic is fading!","시계가 열두 번 울려요. 어머! 마법이 풀리고 있어요!","clock","시계","🕛","What time is it?","It's twelve!"),
      scene("작은 유리구두","👠","Jaehee runs down the steps. One glass shoe slips off!","재희가 계단을 뛰어 내려가다가 유리 구두 한 짝을 떨어뜨려요!","shoe","신발","👠","What did Jaehee lose?","A glass shoe!"),
      scene("구두의 주인","🔎","The prince takes the shoe to every house to find the girl.","왕자는 구두의 주인을 찾으러 집집마다 찾아가요.","find","찾다","🔎","Is this yours?","Yes, it is mine!"),
      scene("행복한 축하","🏰","It fits Jaehee! The happy friends dance again.","재희 발에 꼭 맞아요! 다시 만난 두 사람은 신나게 춤을 춰요.","happy","행복한","😊","How do you feel?","I am happy!")
    ]
  },
  snowwhite: {
    title: "재희 백설공주", emoji: "🍎", theme: "berry", tagline: "숲속 친구들과 함께하는 용기 이야기",
    scenes: [
      scene("마법 거울","🪞","The magic mirror shows Snow White. The queen is jealous of Jaehee.","마법 거울에 재희 백설공주가 보여요. 왕비는 재희가 부러워서 심술이 났어요.","mirror","거울","🪞","What do you see?","I see a mirror!"),
      scene("용감한 숲길","🌲","The queen sends Jaehee away. Brave Jaehee follows a bird into the forest.","왕비가 재희를 성 밖으로 내보내요. 씩씩한 재희는 파랑새를 따라 숲으로 가요.","brave","용감한","💛","Are you brave?","I am brave!"),
      scene("작은 오두막","🏡","The bird stops at a little house. Jaehee knocks. Tap, tap!","파랑새가 작은 오두막 앞에 멈춰요. 재희가 문을 똑똑 두드려요.","house","집","🏡","What do you see?","I see a house!"),
      scene("일곱 친구","👋","Seven little friends open the door. “Come stay with us!”","일곱 난쟁이 친구들이 문을 열어요. “우리랑 같이 살자!”","friend","친구","🫶","Who are they?","They are my friends!"),
      scene("함께 정리해요","🧹","Jaehee and her friends clean the house. Swish, swish!","재희와 친구들이 함께 오두막을 청소해요. 쓱쓱 싹싹!","clean","청소하다","🧹","Shall we clean?","Let's clean!"),
      scene("맛있는 저녁","🥣","Over warm soup, Jaehee teaches her friends a song. La, la, la!","따뜻한 수프를 먹으며 재희가 친구들에게 노래를 가르쳐 줘요. 라라라!","soup","수프","🥣","Do you like soup?","I like soup!"),
      scene("문 앞의 선물","🚪","Knock, knock! The queen in a hood leaves a gift at the door.","똑똑! 모자로 얼굴을 가린 왕비가 문 앞에 선물을 두고 갔어요.","door","문","🚪","Who was at the door?","The queen!"),
      scene("반짝이는 사과","🍎","The queen’s red apple has a sleep spell. Jaehee touches it and falls asleep!","왕비가 빨간 사과에 잠의 마법을 걸었어요. 손이 닿자 재희는 스르르 잠들어요.","apple","사과","🍎","What color is it?","It is red!"),
      scene("친구들의 노래","🎵","“Wake up, Jaehee!” Her friends sing her song. The spell breaks!","“재희야, 일어나!” 친구들이 재희의 노래를 불러요. 라라라! 마법이 풀려요!","wake","깨다","☀️","Are you awake?","I am awake!"),
      scene("숲속 축하 파티","🌼","Jaehee smiles. They dance together among the flowers!","재희가 활짝 웃었어요. 모두 함께 꽃밭에서 춤을 춰요!","together","함께","👭","Shall we celebrate?","Let's play together!")
    ]
  },
  mermaid: {
    title: "재희 인어공주", emoji: "🧜‍♀️", theme: "ocean", tagline: "바다와 육지를 잇는 우정의 모험",
    scenes: [
      scene("푸른 바다 궁전","🏰","Princess Jaehee loves to swim by her coral palace. What is up on land?","재희 인어공주는 산호 궁전 옆에서 헤엄치기를 좋아해요. 육지엔 뭐가 있을까요?","swim","헤엄치다","🏊","Can you swim?","I can swim!"),
      scene("반짝이는 보물","🐚","She finds a shell with a pearl. It sings when she sings!","진주가 든 조개를 찾았어요. 재희가 노래하면 조개도 따라 불러요!","shell","조개","🐚","What is this?","It is a shell!"),
      scene("커다란 배","🚢","A big ship sails by. A little sailor waves to Jaehee.","커다란 배가 지나가요. 꼬마 선원이 재희에게 손을 흔들어요.","ship","배","🚢","What do you see?","I see a ship!"),
      scene("거센 파도","🌊","Splash! A big wave knocks the boy into the sea. Jaehee takes his hand.","철썩! 큰 파도에 꼬마 선원이 바다에 빠졌어요. 재희가 손을 잡아 줘요.","wave","파도","🌊","Can you help?","I can help!"),
      scene("따뜻한 모래사장","🏖️","He is safe on the warm sand. “Thank you! Come see my garden!”","따뜻한 모래사장에 무사히 도착했어요. “고마워! 우리 정원에 놀러 와!”","safe","안전한","🛟","Are you okay?","I am okay!"),
      scene("바다의 마법","✨","Jaehee sings to the magic shell. A golden path appears!","재희가 마법 조개에 노래를 불러요. 황금빛 길이 생겼어요!","magic","마법","✨","Are you ready?","I am ready!"),
      scene("첫걸음","👣","Her tail turns into two legs. “I can walk!”","꼬리가 두 다리로 변했어요. “나도 걸을 수 있어!”","walk","걷다","🚶","Can you walk?","I can walk!"),
      scene("친구의 정원","🌸","She finds her friend in the garden. He gives her a pink flower.","정원에서 꼬마 선원을 다시 만났어요. 친구가 분홍 꽃을 건네요.","flower","꽃","🌸","What do you see?","I see flowers!"),
      scene("바다를 부르는 노래","💛","Jaehee misses the sea. She sings again. The shell echoes her voice!","바다가 그리워진 재희가 다시 노래해요. 조개에서 재희의 목소리가 울려요!","voice","목소리","🎤","Can you sing?","I can sing!"),
      scene("두 세상의 친구들","🌈","Her tail is back! Jaehee swims home. Her new friend sails beside her.","꼬리가 돌아왔어요! 재희가 집으로 헤엄쳐 가요. 새 친구는 배를 타고 나란히 가요.","friend","친구","🫶","Shall we be friends?","Let's be friends!")
    ]
  },
  sleepingBeauty: {
    title: "잠자는 숲속의 재희 공주", emoji: "🌹", theme: "forest", tagline: "잠든 성을 깨운 장미 한 송이",
    scenes: [
      scene("성에서 열린 잔치","🏰","The castle bells ring. Princess Jaehee invites her forest friends to a party.","성에서 종이 울려요. 재희 공주가 숲속 친구들을 잔치에 초대해요.","castle","성","🏰","Where is the party?","At the castle!"),
      scene("잠드는 마법","🪄","A fairy waves her wand. “Oops! I cast a sleep spell!”","요정이 지팡이를 흔들어요. “앗, 실수로 잠의 마법을 걸었어!”","fairy","요정","🧚","Who waved the wand?","A fairy!"),
      scene("요정의 약속","🌹","“If Jaehee pricks her finger, she’ll fall asleep. A rose can wake her!”","“재희가 손끝을 찔리면 잠들 거야. 그땐 장미로 깨워 줘!”","rose","장미","🌹","What will wake her up?","A rose!"),
      scene("탑 위의 물레","🧶","One day, the princess finds a spinning wheel in a tower.","어느 날 공주가 탑 위에 올라가 보니 실을 잣는 물레가 있어요.","tower","탑","🗼","Where is the spinning wheel?","In the tower!"),
      scene("손끝에 콕","😴","Jaehee pricks her finger on the spinning wheel. Ouch! She falls asleep.","재희가 물레에 손끝을 콕 찔려요. 아야! 재희가 스르르 잠들어요.","finger","손가락","☝️","What did Jaehee hurt?","Her finger!"),
      scene("고요한 숲","🌳","The spell puts everyone to sleep. Trees grow around the castle.","마법에 걸려 성 안 사람들이 모두 잠들어요. 성 둘레에 나무가 쑥쑥 자라요.","tree","나무","🌳","What grows around the castle?","Trees!"),
      scene("백 년 뒤의 새","🐦","A hundred years later, a bird sings to a prince. “Bring a rose! Follow me!”","백 년 뒤, 작은 새가 왕자에게 노래해요. “장미를 가져다줘! 날 따라와!”","bird","새","🐦","Who shows the prince the way?","A little bird!"),
      scene("장미가 핀 길","🌹","Red roses bloom. The prince takes one to the princess.","빨간 장미가 활짝 피어요. 왕자가 한 송이를 공주에게 가져가요.","red","빨간색","🔴","What color is the rose?","It is red!"),
      scene("간질간질 꽃잎","👃","A petal tickles her nose. Achoo! She wakes up!","꽃잎이 공주의 코를 간질여요. 에취! 공주가 눈을 떠요!","nose","코","👃","What does the petal tickle?","Her nose!"),
      scene("다시 울리는 종","🔔","Jaehee rings the bell. Everyone wakes up. “Let’s finish our party!”","재희가 종을 울리자 모두 잠에서 깨어나요. “우리 잔치를 마저 하자!”","bell","종","🔔","What sound does the bell make?","Ding, dong!")
    ]
  },
  ballerina: {
    title: "발레리나 재희 공주", emoji: "🩰", theme: "peach", tagline: "빗소리에 맞춰 춤추는 재희 공주",
    scenes: [
      scene("분홍 발레화","🩰","Princess Jaehee puts on her pink ballet shoes.","재희 공주가 분홍 발레화를 신어요.","shoes","신발","🩰","What are you putting on?","My shoes!"),
      scene("정원의 첫 공연","🌷","Today is Jaehee’s first ballet show in the garden.","오늘은 재희 공주가 정원에서 처음으로 발레 공연을 하는 날이에요.","garden","정원","🏡","Where is the show?","In the garden!"),
      scene("백조처럼 사뿐","🦢","Jaehee spreads her arms like a swan.","재희가 백조처럼 두 팔을 활짝 펼쳐요.","swan","백조","🦢","Can you dance like a swan?","Yes! Look at my wings!"),
      scene("음악이 멈췄어요","🌧️","Rain falls on Jaehee’s violin. She stops playing. “Now what?”","재희의 바이올린에 비가 내려요. 재희가 연주를 멈춰요. “이제 어쩌지?”","rain","비","🌧️","What do you hear?","I hear rain!"),
      scene("우산 위의 소리","☂️","Tap, tap, tap! Rain hits the big umbrella. “That sounds like a drum!”","톡톡톡! 빗방울이 커다란 우산을 두드려요. “꼭 북소리 같아!”","umbrella","우산","☂️","What’s making that tapping sound?","Rain on the umbrella!"),
      scene("발끝으로 톡톡","👣","Jaehee sits on the porch. She taps her feet to the beat of the rain.","재희가 지붕 아래에 앉아요. 빗소리에 맞춰 두 발로 톡톡톡!","feet","두 발","👣","Can you tap your feet?","Tap, tap, tap!"),
      scene("짝짝짝 손뼉","👏","Her friends clap along. Clap, clap, clap!","친구들이 박자에 맞춰 손뼉을 쳐요. 짝, 짝, 짝!","clap","손뼉 치다","👏","Can you clap?","I can clap!"),
      scene("빙그르르","💃","Now the rain is her music! Jaehee spins round and round.","이젠 빗소리가 음악이에요! 재희가 빙글빙글 돌아요.","spin","빙글 돌다","🌀","Can you spin?","Yes! Watch me spin!"),
      scene("무지개 아래 인사","🌈","The rain stops. Jaehee takes a bow under a rainbow.","비가 그쳐요. 재희가 무지개 아래에서 허리를 숙여 인사해요.","rainbow","무지개","🌈","What do you see?","A rainbow!"),
      scene("한 번 더 다 같이","🩰","“Again!” her friends cheer. Now they all dance together.","“한 번 더!” 친구들이 외쳐요. 이번에는 모두 함께 춤을 춰요.","dance","춤추다","💃","Will you dance with me?","Let's dance!")
    ]
  },
  doctor: {
    title: "재희의 장난감 병원", emoji: "🩺", character: "👩‍⚕️", theme: "mint", tagline: "곰돌이에게서 삑삑 소리가 나요!",
    scenes: [
      scene("장난감 병원","🏥","Doctor Jaehee opens the door to her toy clinic.","재희 의사 선생님이 장난감 병원 문을 열어요.","doctor","의사","👩‍⚕️","Who is the doctor?","Doctor Jaehee!"),
      scene("곰돌이의 비밀","🧸","A teddy bear walks in. Every step makes a squeak!","곰돌이가 걸어 들어와요. 한 걸음마다 삑, 삑!","bear","곰","🧸","Who just walked in?","A teddy bear!"),
      scene("살며시 손을 잡아요","🤝","“Why do I squeak?” Teddy is scared. Jaehee holds his hand.","“왜 자꾸 삑삑 소리가 나지?” 겁먹은 곰돌이의 손을 재희가 잡아 줘요.","hand","손","✋","Can you hold my hand?","Yes, I can!"),
      scene("콩닥콩닥","🩺","Jaehee listens to his heart with her stethoscope. Thump, thump! No squeak.","재희가 청진기로 심장 소리를 들어요. 콩닥콩닥! 삑 소리는 안 나요.","heart","심장","❤️","What do you hear?","Thump, thump!"),
      scene("귀를 쫑긋","👂","Jaehee puts her ear to Teddy’s tummy. Not a sound!","재희가 곰돌이 배에 귀를 대요. 아무 소리도 안 나요!","ear","귀","👂","Can you point to your ear?","Here it is!"),
      scene("폴짝 뛰면 삑!","🐇","“Try jumping like a rabbit!” Teddy jumps. Squeak! There it is again!","“토끼처럼 뛰어 볼래?” 곰돌이가 폴짝! 삑! 또 그 소리예요!","rabbit","토끼","🐇","Can you jump?","I can jump!"),
      scene("빨간 신발","👟","Jaehee looks down. The squeak is coming from Teddy’s red shoe!","재희가 아래를 봐요. 삑삑 소리는 곰돌이의 빨간 신발에서 나요!","shoe","신발","👟","What color is the shoe?","It is red!"),
      scene("신발 안에 누가 있지?","🦆","Jaehee finds a little yellow toy duck in the shoe!","재희가 신발 속에서 작은 노란 장난감 오리를 찾아냈어요!","duck","오리","🦆","What did she find?","A yellow duck!"),
      scene("삑삑이의 정체","😂","Teddy squeezes the duck. Squeak! “It was you!” They both laugh.","곰돌이가 오리를 꾹 눌러요. 삑! “너였구나!” 둘이 함께 깔깔 웃어요.","laugh","웃다","😂","Can you laugh with me?","Ha, ha, ha!"),
      scene("다음 손님은 오리","⭐","Teddy gives Jaehee a star sticker. Now the duck wants a checkup!","곰돌이가 재희에게 별 스티커를 줘요. 이번엔 오리가 진찰을 받고 싶대요!","star","별","⭐","Who is next?","The duck!")
    ]
  }
};

// Additional vocabulary tied to the scene where the child hears it.
const extraWords = {
  doctor: {1:["door","문","🚪"],3:["scared","겁이 난","😨"],4:["stethoscope","청진기","🩺"],7:["red","빨간색","🔴"],8:["yellow","노란색","🟡"]},
  cinderella: {3:["wand","지팡이","🪄"],4:["pumpkin","호박","🎃"],5:["blue","파란색","🔵"],6:["music","음악","🎵"],9:["prince","왕자","🤴"]},
  snowwhite: {1:["queen","왕비","👑"],2:["forest","숲","🌲"],4:["seven","일곱","7️⃣"],6:["song","노래","🎵"],10:["flower","꽃","🌼"]},
  mermaid: {1:["palace","궁전","🏰"],2:["pearl","진주","⚪"],5:["warm","따뜻한","☀️"],7:["steps","발걸음","👣"],10:["sea","바다","🌊"]},
  sleepingBeauty: {1:["party","잔치","🎉"],4:["wheel","바퀴","🛞"],5:["sleep","잠자다","😴"],8:["prince","왕자","🤴"],9:["petal","꽃잎","🌸"]},
  ballerina: {1:["pink","분홍색","🩷"],3:["arms","두 팔","🙆"],4:["music","음악","🎶"],5:["big","커다란","🐘"],7:["friends","친구들","👭"]}
};
