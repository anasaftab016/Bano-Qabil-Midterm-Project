/* AI Fitness Assistant - integration-ready via Fetch API */
const AI_API_KEY = 'YOUR_API_KEY'; // replace with your key
const AI_ENDPOINT = 'https://api.openai.com/v1/chat/completions'; // change as needed
const SYSTEM_PROMPT = `You are an expert fitness coach for the "Zero To Fit" platform. 
You provide personalized workout plans, diet suggestions, weight-loss & muscle-gain advice, and beginner guidance.
Ask the user about their age, gender, height, weight, goal and experience level before giving plans. Keep replies concise, motivating and actionable.`;
const history = [{ role:'system', content: SYSTEM_PROMPT }];
function appendMsg(text, who='bot', typing=false){
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  div.innerHTML = typing ? '<div class="typing"><span></span><span></span><span></span></div>' : text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
  return div;
}
async function sendChat(text){
  if (!text.trim()) return;
  appendMsg(text, 'user');
  history.push({ role:'user', content:text });
  const t = appendMsg('', 'bot', true);
  try {
    // Real API call — replace YOUR_API_KEY to enable
    if (AI_API_KEY && AI_API_KEY !== 'YOUR_API_KEY') {
      const res = await fetch(AI_ENDPOINT, {
        method:'POST',
        headers:{ 'Content-Type':'application/json', 'Authorization':`Bearer ${AI_API_KEY}` },
        body: JSON.stringify({ model:'gpt-4o-mini', messages:history, temperature:0.7 })
      });
      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content || 'No response.';
      t.innerHTML = reply.replace(/\n/g,'<br>');
      history.push({ role:'assistant', content:reply });
    } else {
      // Demo fallback
      await new Promise(r => setTimeout(r, 900));
      const demo = demoReply(text);
      t.innerHTML = demo;
      history.push({ role:'assistant', content:demo });
    }
  } catch (e) {
    t.innerHTML = '⚠️ Error reaching AI service. Check your API key.';
  }
  document.getElementById('chatBody').scrollTop = 1e9;
}
function demoReply(q){
  q = q.toLowerCase();
  if (q.includes('lose') || q.includes('weight loss')) 
    return '🔥 <b>Weight Loss Plan:</b><br>• 30-min HIIT 4x/week<br>• 7k steps daily<br>• High-protein meals, 400-kcal deficit<br>• Sleep 7-8h<br>Want a 7-day schedule?';
  if (q.includes('muscle') || q.includes('gain')) 
    return '💪 <b>Muscle Gain Plan:</b><br>• Push/Pull/Legs split 5x/week<br>• Progressive overload<br>• 1.6-2g protein/kg body weight<br>• Slight calorie surplus<br>Want sample meals?';
  if (q.includes('beginner') || q.includes('start')) 
    return '🚀 <b>Beginner Routine:</b><br>Day 1 Full Body • Day 3 Cardio + Core • Day 5 Strength • 8h sleep + 2.5L water. Start with bodyweight basics this week.';
  if (q.includes('diet') || q.includes('meal') || q.includes('eat')) 
    return '🥗 <b>Simple Diet:</b><br>• Breakfast: oats + eggs + berries<br>• Lunch: chicken/rice/veg<br>• Snack: Greek yogurt + nuts<br>• Dinner: fish + sweet potato + greens';
  return 'Tell me your age, weight, height and goal (lose fat / gain muscle / get fit), and I’ll build a personalized plan for you!';
}
function initChat(){
  const input = document.getElementById('chatInput');
  document.getElementById('chatForm').addEventListener('submit', e => {
    e.preventDefault();
    sendChat(input.value);
    input.value='';
  });
  document.querySelectorAll('.suggested button').forEach(b => {
    b.onclick = () => sendChat(b.textContent);
  });
  appendMsg("Hi! I'm your AI Fitness Coach 💪 Tell me your goal and I'll craft your plan.", 'bot');
}