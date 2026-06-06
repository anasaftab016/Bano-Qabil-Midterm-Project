function calcBMI(){
  const h = parseFloat(document.getElementById('bmiHeight').value);
  const w = parseFloat(document.getElementById('bmiWeight').value);
  const out = document.getElementById('bmiResult');
  if (!h || !w || h <= 0 || w <= 0) { out.innerHTML = '<p class="text-soft">Enter valid height and weight.</p>'; return; }
  const m = h / 100;
  const bmi = (w / (m*m)).toFixed(1);
  let cat='', tip='', color='var(--primary)';
  if (bmi < 18.5){ cat='Underweight'; tip='Add nutrient-dense meals and strength training.'; color='#00c2ff'; }
  else if (bmi < 25){ cat='Normal Weight'; tip='Maintain your routine with balanced workouts.'; color='#00ff88'; }
  else if (bmi < 30){ cat='Overweight'; tip='Focus on cardio + clean diet, 4-5 sessions/week.'; color='#ffc200'; }
  else { cat='Obese'; tip='Start with low-impact cardio and consult a coach.'; color='#ff5050'; }
  out.innerHTML = `<h2 style="color:${color};text-shadow:0 0 18px ${color}">${bmi}</h2>
    <h5>${cat}</h5><p class="text-soft mb-0">${tip}</p>`;
}