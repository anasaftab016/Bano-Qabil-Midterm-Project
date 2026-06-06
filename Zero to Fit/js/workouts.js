/* Workout data + rendering */
const WORKOUTS = [
  // Weight Loss
  { id:'jumping-jacks', cat:'Weight Loss', name:'Jumping Jacks', diff:'Easy', cal:120, dur:'15 min', sets:'3', reps:'30', rest:'30s', muscles:'Full Body, Cardio',
    img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    gif:'https://media.giphy.com/media/3o7TKsrfkAjVB0K8WI/giphy.gif',
    instructions:['Stand upright, feet together, arms at sides','Jump while spreading legs and raising arms overhead','Return to start position and repeat at a steady pace'],
    tips:['Keep your core engaged','Land softly on the balls of your feet','Breathe rhythmically'],
    mistakes:['Slouching shoulders','Landing flat-footed','Holding breath'] },
  { id:'burpees', cat:'Weight Loss', name:'Burpees', diff:'Hard', cal:200, dur:'12 min', sets:'4', reps:'15', rest:'45s', muscles:'Full Body',
    img:'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600',
    gif:'https://media.giphy.com/media/3o7TKEP6YngkCKFofC/giphy.gif',
    instructions:['Drop into a squat with hands on the floor','Kick feet back into a plank','Do a push-up, jump feet forward and explode up'],
    tips:['Maintain a tight core throughout','Modify by stepping back instead of jumping'],
    mistakes:['Sagging hips during plank','Skipping the push-up'] },
  { id:'mountain-climbers', cat:'Weight Loss', name:'Mountain Climbers', diff:'Medium', cal:150, dur:'10 min', sets:'3', reps:'40', rest:'30s', muscles:'Core, Legs, Shoulders',
    img:'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600',
    gif:'https://media.giphy.com/media/3oEjI105rmEC22CJFK/giphy.gif',
    instructions:['Start in a high plank position','Drive one knee toward the chest, then switch quickly','Continue alternating at a fast pace'],
    tips:['Keep hips level','Engage your core'],
    mistakes:['Bouncing hips up and down','Hands too far forward'] },
  { id:'jump-rope', cat:'Weight Loss', name:'Jump Rope', diff:'Easy', cal:180, dur:'15 min', sets:'5', reps:'1 min', rest:'30s', muscles:'Calves, Shoulders, Cardio',
    img:'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=600',
    gif:'https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif',
    instructions:['Hold rope handles, elbows close to body','Use wrists to swing rope and jump just enough to clear it','Maintain a consistent rhythm'],
    tips:['Stay on the balls of your feet','Keep jumps low'],
    mistakes:['Using arms instead of wrists','Jumping too high'] },
  { id:'running', cat:'Weight Loss', name:'Running', diff:'Medium', cal:300, dur:'30 min', sets:'1', reps:'30 min', rest:'-', muscles:'Legs, Cardio',
    img:'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600',
    gif:'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif',
    instructions:['Warm up with brisk walking for 5 minutes','Maintain steady breathing and upright posture','Cool down with a slow walk and stretch'],
    tips:['Wear supportive shoes','Hydrate before and after'],
    mistakes:['Overstriding','Looking down at feet'] },
  // Muscle Gain
  { id:'bench-press', cat:'Muscle Gain', name:'Bench Press', diff:'Hard', cal:160, dur:'20 min', sets:'4', reps:'8-10', rest:'90s', muscles:'Chest, Triceps, Shoulders',
    img:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
    gif:'https://media.giphy.com/media/3o6Zt6KHxJTbXCnSvu/giphy.gif',
    instructions:['Lie on bench, grip bar slightly wider than shoulders','Lower bar to chest with control','Press up to full extension'],
    tips:['Keep feet planted','Retract shoulder blades'],
    mistakes:['Bouncing the bar off chest','Flaring elbows too wide'] },
  { id:'deadlift', cat:'Muscle Gain', name:'Deadlift', diff:'Hard', cal:220, dur:'25 min', sets:'4', reps:'6-8', rest:'2 min', muscles:'Back, Legs, Core',
    img:'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=600',
    gif:'https://media.giphy.com/media/3o6Zt0hNCfak3QCqsw/giphy.gif',
    instructions:['Stand with feet hip-width, bar over mid-foot','Hinge at hips, grip bar with straight back','Drive through heels and stand tall'],
    tips:['Brace core tightly','Keep bar close to body'],
    mistakes:['Rounding lower back','Jerking the bar'] },
  { id:'squats', cat:'Muscle Gain', name:'Barbell Squats', diff:'Medium', cal:180, dur:'20 min', sets:'4', reps:'10', rest:'90s', muscles:'Quads, Glutes, Core',
    img:'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600',
    gif:'https://media.giphy.com/media/3oEjHWbXcpzlnxA8K4/giphy.gif',
    instructions:['Bar on upper back, feet shoulder-width','Descend by bending knees and hips','Drive up through heels to standing'],
    tips:['Knees track over toes','Chest up throughout'],
    mistakes:['Knees caving inward','Heels lifting off floor'] },
  { id:'pull-ups', cat:'Muscle Gain', name:'Pull Ups', diff:'Hard', cal:140, dur:'15 min', sets:'4', reps:'6-10', rest:'90s', muscles:'Back, Biceps',
    img:'https://images.unsplash.com/photo-1598971639058-a4575d9d4baf?w=600',
    gif:'https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/giphy.gif',
    instructions:['Grip bar with palms facing away, shoulder-width','Pull chest toward bar','Lower with control to full extension'],
    tips:['Engage lats first','Avoid swinging'],
    mistakes:['Partial range of motion','Using momentum'] },
  { id:'shoulder-press', cat:'Muscle Gain', name:'Shoulder Press', diff:'Medium', cal:130, dur:'15 min', sets:'4', reps:'10', rest:'75s', muscles:'Shoulders, Triceps',
    img:'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600',
    gif:'https://media.giphy.com/media/l46Cy1rHbQ7qbLNUI/giphy.gif',
    instructions:['Hold dumbbells at shoulder height','Press overhead until arms straight','Lower with control'],
    tips:['Keep core tight','Don’t arch lower back'],
    mistakes:['Pressing behind head','Locking elbows aggressively'] },
  // Home Workout
  { id:'pushups', cat:'Home Workout', name:'Pushups', diff:'Easy', cal:100, dur:'10 min', sets:'3', reps:'15', rest:'45s', muscles:'Chest, Triceps, Core',
    img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    gif:'https://media.giphy.com/media/7Z1uVPushQYzlTfBM3/giphy.gif',
    instructions:['Hands shoulder-width, body in straight line','Lower chest to floor','Press back to start position'],
    tips:['Keep elbows ~45°','Engage glutes'], mistakes:['Sagging hips','Flared elbows'] },
  { id:'situps', cat:'Home Workout', name:'Sit Ups', diff:'Easy', cal:90, dur:'10 min', sets:'3', reps:'20', rest:'30s', muscles:'Abs, Core',
    img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    gif:'https://media.giphy.com/media/26gsohuvkcGM6ZIKk/giphy.gif',
    instructions:['Lie on back, knees bent','Curl torso up to knees','Lower with control'],
    tips:['Don’t pull on neck','Exhale on the way up'], mistakes:['Yanking neck','Using momentum'] },
  { id:'planks', cat:'Home Workout', name:'Plank', diff:'Medium', cal:60, dur:'8 min', sets:'3', reps:'60s', rest:'45s', muscles:'Core, Shoulders',
    img:'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600',
    gif:'https://media.giphy.com/media/3o7TKr3jxNCKpyG0xq/giphy.gif',
    instructions:['Forearms on ground, body straight','Hold position with tight core','Breathe steadily'],
    tips:['Squeeze glutes','Look down at floor'], mistakes:['Hips too high','Hips sagging'] },
  { id:'lunges', cat:'Home Workout', name:'Lunges', diff:'Easy', cal:120, dur:'12 min', sets:'3', reps:'12/leg', rest:'45s', muscles:'Quads, Glutes, Hamstrings',
    img:'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=600',
    gif:'https://media.giphy.com/media/3o6Ztb5OSrAycV3oqQ/giphy.gif',
    instructions:['Step forward into a lunge','Lower back knee toward floor','Push back to standing'],
    tips:['Front knee over ankle','Torso upright'], mistakes:['Knee past toes','Leaning forward'] },
  { id:'bodyweight-squats', cat:'Home Workout', name:'Bodyweight Squats', diff:'Easy', cal:110, dur:'10 min', sets:'3', reps:'20', rest:'30s', muscles:'Quads, Glutes',
    img:'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600',
    gif:'https://media.giphy.com/media/3oEjHWbXcpzlnxA8K4/giphy.gif',
    instructions:['Feet shoulder-width apart','Sit back and down keeping chest up','Stand back up'],
    tips:['Heels down','Knees track over toes'], mistakes:['Rounded back','Heels rising'] },
  // Yoga
  { id:'cobra-pose', cat:'Yoga', name:'Cobra Pose', diff:'Easy', cal:40, dur:'8 min', sets:'3', reps:'30s', rest:'15s', muscles:'Back, Spine',
    img:'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600',
    gif:'https://media.giphy.com/media/3o6gE4z9zE9I3pYbBu/giphy.gif',
    instructions:['Lie face down, palms under shoulders','Press chest up while keeping hips down','Hold and breathe slowly'],
    tips:['Relax shoulders','Lengthen the spine'], mistakes:['Crunching neck','Pushing too hard'] },
  { id:'child-pose', cat:'Yoga', name:'Child Pose', diff:'Easy', cal:25, dur:'5 min', sets:'2', reps:'60s', rest:'15s', muscles:'Back, Hips',
    img:'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=600',
    gif:'https://media.giphy.com/media/3o7TKzD2N8mZkE9KfS/giphy.gif',
    instructions:['Kneel and sit on heels','Fold forward, arms extended','Rest forehead on the mat'],
    tips:['Breathe deeply','Relax shoulders'], mistakes:['Tensing shoulders','Holding breath'] },
  { id:'warrior-pose', cat:'Yoga', name:'Warrior Pose', diff:'Medium', cal:50, dur:'10 min', sets:'2', reps:'45s/side', rest:'20s', muscles:'Legs, Core, Shoulders',
    img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    gif:'https://media.giphy.com/media/3o7TKxq49O4QbjB9G0/giphy.gif',
    instructions:['Lunge forward with arms overhead','Front knee at 90°, back leg straight','Hold while breathing'],
    tips:['Square hips forward','Engage core'], mistakes:['Knee past toes','Arching lower back'] },
  { id:'tree-pose', cat:'Yoga', name:'Tree Pose', diff:'Easy', cal:35, dur:'6 min', sets:'2', reps:'30s/side', rest:'15s', muscles:'Legs, Core, Balance',
    img:'https://images.unsplash.com/photo-1593810451137-5dc55105dace?w=600',
    gif:'https://media.giphy.com/media/3o7TKQNJ3VqYg5lLLi/giphy.gif',
    instructions:['Stand tall, shift weight to one foot','Place other foot on inner thigh or calf','Bring palms together at chest'],
    tips:['Fix gaze on one point','Engage standing leg'], mistakes:['Foot on knee','Hips uneven'] },
  // HIIT
  { id:'high-knees', cat:'HIIT', name:'High Knees', diff:'Medium', cal:160, dur:'10 min', sets:'4', reps:'45s', rest:'15s', muscles:'Legs, Cardio',
    img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    gif:'https://media.giphy.com/media/3o7TKqnN349PBUtGFO/giphy.gif',
    instructions:['Run in place lifting knees high','Pump arms to chest level','Maintain fast pace'],
    tips:['Land softly','Stay tall through torso'], mistakes:['Leaning back','Slow tempo'] },
  { id:'jump-squats', cat:'HIIT', name:'Jump Squats', diff:'Hard', cal:170, dur:'12 min', sets:'4', reps:'15', rest:'30s', muscles:'Legs, Glutes',
    img:'https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=600',
    gif:'https://media.giphy.com/media/3o6Ztb5OSrAycV3oqQ/giphy.gif',
    instructions:['Drop into a squat','Explode up into a jump','Land softly and repeat'],
    tips:['Soft knees on landing','Arms drive momentum'], mistakes:['Stiff landing','Forward lean'] },
  { id:'sprint-intervals', cat:'HIIT', name:'Sprint Intervals', diff:'Hard', cal:250, dur:'20 min', sets:'8', reps:'30s sprint', rest:'60s', muscles:'Legs, Cardio',
    img:'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600',
    gif:'https://media.giphy.com/media/l46CtPo3eGo2ImyJa/giphy.gif',
    instructions:['Sprint at max effort for set time','Walk slowly during rest','Repeat for total rounds'],
    tips:['Warm up thoroughly','Hydrate'], mistakes:['Skipping warm-up','Holding breath'] }
];
function workoutCard(w){
  return `
  <div class="col-md-6 col-lg-4" data-aos="fade-up">
    <div class="card-glass">
      <img src="${w.img}" class="card-img-top" loading="lazy" alt="${w.name}">
      <div class="card-body">
        <span class="badge-diff ${w.diff.toLowerCase()}">${w.diff}</span>
        <h5 class="mt-3 mb-1">${w.name}</h5>
        <small class="text-soft">${w.cat}</small>
        <div class="workout-meta">
          <span><i class="bi bi-fire"></i>${w.cal} kcal</span>
          <span><i class="bi bi-clock"></i>${w.dur}</span>
          <span><i class="bi bi-bar-chart"></i>${w.sets}x${w.reps}</span>
        </div>
        <a href="workout-details.html?id=${w.id}" class="btn-neon w-100 d-inline-block text-center">Start Workout</a>
      </div>
    </div>
  </div>`;
}
function renderWorkouts(target, filter='All', limit){
  let list = filter==='All' ? WORKOUTS : WORKOUTS.filter(w => w.cat === filter);
  if (limit) list = list.slice(0, limit);
  document.querySelector(target).innerHTML = list.map(workoutCard).join('') || '<p class="text-center text-soft">No workouts found.</p>';
}