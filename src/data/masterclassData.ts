import { MasterclassChapter } from '../types/api';

export const MASTERCLASS_CHAPTERS: MasterclassChapter[] = [
  {
    id: 'ch-1-jumpstart',
    number: 1,
    title: {
      en: "The Lazy Dev's Jumpstart",
      ml: 'Lazy Dev ജമ്പ്സ്റ്റാർട്ട് (Zero to Moving Box)',
    },
    tagline: {
      en: 'Zero setup to your very first moving game object in minutes.',
      ml: 'സെറ്റപ്പിൽ തുടങ്ങി മിനിറ്റുകൾക്കുള്ളിൽ നിങ്ങളുടെ ആദ്യ ഗെയിം ഒബ്‌ജക്റ്റ് ചലിപ്പിക്കാം.',
    },
    modules: [
      {
        id: 'mc-1-1-what-is-doriax',
        chapterId: 'ch-1-jumpstart',
        code: '1.1',
        title: {
          en: 'What is Doriax? (Architecture & First Project)',
          ml: 'എന്താണ് Doriax? (Doriax Engine-ന്റെ ഘടന)',
        },
        subtitle: {
          en: 'Zero setup to launching v0.9 and creating your clean project folder',
          ml: 'v0.9 തുറന്ന് നിങ്ങളുടെ ആദ്യ പ്രോജക്റ്റ് എളുപ്പത്തിൽ തുടങ്ങാം',
        },
        duration: '5 min',
        level: 'Zero to Hero',
        enthinu: {
          en: 'Doriax Engine v0.9 is a fast, modern 2D/3D game engine that compiles one project for Windows, Linux, macOS, Android, iOS, and HTML5 without heavy installers or mandatory cloud logins.',
          ml: 'ഒരൊറ്റ പ്രോജക്റ്റിൽ നിന്ന് Windows, Linux, macOS, Android, iOS, HTML5 എന്നിവയിലേക്ക് 2D/3D ഗെയിമുകൾ നിർമ്മിക്കാൻ കഴിയുന്ന ലളിതമായ game engine ആണ് Doriax v0.9.',
        },
        enthukond: {
          en: 'Most beginners quit before writing line one because engines eat 20 GB of disk space and take minutes to open. Doriax keeps a lean C++ core, instant Lua scripting, an ECS runtime, and built-in visual graph editors in one tiny binary.',
          ml: 'വലിയ engine-കൾ തുറക്കാൻ തന്നെ മിനിറ്റുകൾ എടുക്കും. എന്നാൽ Doriax-ന്റെ ഭാരം കുറഞ്ഞ C++ core, വേഗതയുള്ള Lua scripting, ECS runtime, visual graph editor എന്നിവ തുടക്കക്കാർക്ക് ആവേശത്തോടെ ജോലി തുടങ്ങാൻ സഹായിക്കുന്നു.',
        },
        eppoUse: [
          {
            en: 'When you want fast game-jam prototypes or indie games with zero engine bloat.',
            ml: 'വേഗത്തിലുള്ള game-jam prototype-കൾക്കോ ഭാരമില്ലാത്ത indie ഗെയിമുകൾക്കോ.',
          },
          {
            en: 'When shipping the same codebase to low-end laptops, Android/iOS phones, and Web/HTML5.',
            ml: 'ഒരേ കോഡ് തന്നെ സാധാരണ laptop, Android/iOS ഫോൺ, Web/HTML5 എന്നിവയിൽ ഓടിക്കേണ്ടി വരുമ്പോൾ.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Do not fight with giant multi-team AAA asset pipelines when starting out — start small, build a moving box first, then expand.',
            ml: 'ആദ്യ ദിവസം തന്നെ വലിയ AAA പ്രോജക്റ്റ് പ്ലാൻ ചെയ്യരുത് — ആദ്യം ഒരു ബോക്സ് ചലിപ്പിച്ച് തുടങ്ങുക.',
          },
        ],
        enganeSteps: {
          en: [
            'Download the Doriax v0.9 AppImage (Linux) or portable ZIP (Windows/macOS) and extract it to a simple folder.',
            'Launch the Doriax Editor, click New Project, and name it "doriax-quest".',
            'Keep all sprites, audio, models, and scripts neatly inside your project assets/ folder.',
            'Press Play to verify the blank scene boots cleanly at 60+ FPS — congrats, you already beat tutorial fatigue!',
          ],
          ml: [
            'Doriax v0.9 AppImage (Linux) അല്ലെങ്കിൽ ZIP (Windows/macOS) ഡൗൺലോഡ് ചെയ്ത് unzip ചെയ്യുക.',
            'Doriax Editor തുറന്ന് New Project ക്ലിക്ക് ചെയ്ത് "doriax-quest" എന്ന് പേര് നൽകുക.',
            'നിങ്ങളുടെ sprites, audio, models, scripts എന്നിവയെല്ലാം assets/ ഫോൾഡറിൽ സൂക്ഷിക്കുക.',
            'Play അമർത്തി blank scene തുറക്കുന്നത് കാണുക — ഇനി നമുക്ക് കോഡ് എഴുതി തുടങ്ങാം!',
          ],
        },
        luaCode: `-- assets/scripts/hello_doriax.lua
-- Attach this to any entity for your first heartbeat
local Hello = {}

function Hello:init()
    self.time = 0
    print("Doriax Quest started! Zero stress mode ON.")
end

function Hello:update(dt)
    self.time = self.time + dt
    local bobY = math.sin(self.time * 3.0) * 0.5
    self.entity:setPosition(0, bobY, 0)
end

return Hello`,
        cppCode: `#include "Doriax.h"
using namespace doriax;

Scene mainScene;

void onUpdate() {
    float dt = Engine::getDeltatime();
    static float t = 0.0f;
    t += dt;
    // Engine loop running natively at full speed
}

DORIAX_INIT void init() {
    Engine::setCanvasSize(1280, 720);
    Engine::setScene(&mainScene);
    Engine::setCallUpdate(onUpdate);
}`,
        rules: {
          en: [
            'Keep all images, audio, models, and shaders under assets/ with lowercase forward-slash paths.',
            'Never edit internal engine runtime files directly — extend behavior through project scripts or EditorPlugin addons.',
            'Ship a moving box in your first 10 minutes before thinking about story or menus.',
          ],
          ml: [
            'എല്ലാ images, audio, models, shaders ഫയലുകളും assets/ ഫോൾഡറിൽ forward-slash path-ഓടെ സൂക്ഷിക്കുക.',
            'Internal engine files ഒരിക്കലും നേരിട്ട് മാറ്റരുത് — project scripts വഴി മാത്രം വിപുലീകരിക്കുക.',
            'കഥയും മെനുവും ചിന്തിക്കുന്നതിന് മുമ്പ് ആദ്യ 10 മിനിറ്റിൽ ഒരു ബോക്സ് ചലിപ്പിച്ചു കാണിക്കുക.',
          ],
        },
        proTip: {
          label: {
            en: 'Lazy Dev Hack — Start With a Colored Box',
            ml: 'Lazy Dev Hack — ആദ്യം നിറമുള്ള ഒരു Box മതി',
          },
          body: {
            en: 'Never spend 3 hours hunting art before coding gameplay. Drop a white square/cube, tint it bright blue, make it move and jump — instant dopamine, real progress!',
            ml: 'ആദ്യം മണിക്കൂറുകളോളം art തിരയരുത്. ഒരു സാധാരണ square/cube ഇട്ട് അതിനെ നീക്കുകയും ചാടിക്കുകയും ചെയ്യൂ — അതാണ് യഥാർത്ഥ ഗെയിം നിർമ്മാണത്തിന്റെ തുടക്കം!',
          },
        },
        cheatSheet: [
          {
            id: 'cs-1-1-folders',
            title: { en: 'Clean Project Folder Layout', ml: 'ശുദ്ധമായ Project Folder ഘടന' },
            lang: 'shell',
            code: `doriax-quest/
  assets/
    sprites/
    audio/
    models/
    scripts/
    shaders/
    ui/`,
          },
          {
            id: 'cs-1-1-linux',
            title: { en: 'Make Linux AppImage Executable', ml: 'Linux AppImage റൺ ചെയ്യാനുള്ള കമാൻഡ്' },
            lang: 'shell',
            code: `chmod +x Doriax-v0.9-x86_64.AppImage
./Doriax-v0.9-x86_64.AppImage`,
          },
        ],
        relatedApiIds: ['scene-system', 'lifecycle-hooks', 'entity-transform'],
      },
      {
        id: 'mc-1-2-ecs-secrets',
        chapterId: 'ch-1-jumpstart',
        code: '1.2',
        title: {
          en: 'ECS Secrets (Entities, Components, Systems)',
          ml: 'ECS രഹസ്യങ്ങൾ (Entities, Components, Systems)',
        },
        subtitle: {
          en: 'Why Doriax stays lightning-fast even with thousands of game objects',
          ml: 'ആയിരക്കണക്കിന് ഒബ്‌ജക്റ്റുകളുണ്ടെങ്കിലും lag ഇല്ലാതെ ഓടാൻ ECS സഹായിക്കുന്നു',
        },
        duration: '7 min',
        level: 'Zero to Hero',
        enthinu: {
          en: 'Entity Component System (ECS) splits every object in your game into three simple pieces: an Entity (just a unique ID), Components (pure data like position or sprite), and Systems (logic loops processing matching entities).',
          ml: 'ECS എല്ലാ ഗെയിം ഒബ്‌ജക്റ്റുകളെയും മൂന്നായി തിരിക്കുന്നു: Entity (ഒരു ID), Components (data മാത്രം — position, sprite), Systems (logic പ്രവർത്തിപ്പിക്കുന്ന ലൂപ്പുകൾ).',
        },
        enthukond: {
          en: 'Deep OOP inheritance trees ("GameObject -> LivingThing -> Enemy -> FlyingBoss") get tangled fast. With ECS, you simply mix and match components like LEGO blocks — and Doriax packs data neatly in memory so CPUs process thousands of objects effortlessly.',
          ml: 'വലിയ OOP inheritance ("GameObject -> Enemy -> FlyingBoss") പെട്ടെന്ന് സങ്കീർണ്ണമാകും. ECS എന്നാൽ LEGO കട്ടകൾ പോലെയാണ് — വേണ്ട components മാത്രം ഒരു Entity-യിൽ ചേർക്കാം!',
        },
        eppoUse: [
          {
            en: 'Players, enemies, coins, bullets, doors, and pickups — literally everything inside your game scene.',
            ml: 'Player, ശത്രുക്കൾ, coins, bullets, വാതിലുകൾ — സീനിലുള്ള എല്ലാ ഒബ്‌ജക്റ്റുകൾക്കും.',
          },
          {
            en: 'When sharing traits like HealthComponent or CollectableComponent across completely different objects.',
            ml: 'വ്യത്യസ്ത ഒബ്‌ജക്റ്റുകൾക്ക് ഒരേ സ്വഭാവം (HealthComponent പോലെ) നൽകേണ്ടി വരുമ്പോൾ.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Do not create an Entity for tiny one-line math helpers — put those in normal functions.',
            ml: 'ചെറിയ math helper ഫംഗ്ഷനുകൾക്ക് Entity ഉണ്ടാക്കേണ്ടതില്ല; സാധാരണ functions ഉപയോഗിക്കുക.',
          },
        ],
        enganeSteps: {
          en: [
            'Create an empty Entity ID inside your world/scene.',
            'Attach TransformComponent (where it is) and SpriteComponent (what it looks like).',
            'Keep all movement, collision, and scoring logic inside a System or update(dt) script.',
          ],
          ml: [
            'World/Scene-നകത്ത് ഒരു empty Entity ID സൃഷ്ടിക്കുക.',
            'അതിൽ TransformComponent-ഉം SpriteComponent-ഉം ചേർക്കുക.',
            'ചലനം, collision, score എന്നിവയെല്ലാം ഒരു System-ൽ അല്ലെങ്കിൽ update(dt)-ൽ മാത്രം എഴുതുക.',
          ],
        },
        luaCode: `-- Lua: Creating Player entity
local player = doriax.Entity.create()
player:add(doriax.TransformComponent({ x = 0, y = 0, z = 0 }))
player:add(doriax.SpriteComponent("assets/player.png"))`,
        cppCode: `#include "Doriax.h"
using namespace doriax;

// C++ equivalent
Entity player = world.createEntity();
player.addComponent<TransformComponent>(0.0f, 0.0f, 0.0f);
player.addComponent<SpriteComponent>("assets/player.png");`,
        rules: {
          en: [
            'Never put game logic inside Components — keep them as plain data structs/tables.',
            'Always process gameplay, AI, and physics logic inside Systems!',
            'Check hasComponent() before reading optional components so missing data never crashes play mode.',
          ],
          ml: [
            'Components-നകത്ത് ഒരിക്കലും game logic എഴുതരുത് — data മാത്രം സൂക്ഷിക്കുക.',
            'എല്ലാ logic-ഉം എപ്പോഴും Systems-ൽ മാത്രം പ്രോസസ്സ് ചെയ്യുക!',
            'Optional components വായിക്കുന്നതിന് മുമ്പ് hasComponent() പരിശോധിക്കുക.',
          ],
        },
        proTip: {
          label: {
            en: 'Lazy Dev Hack — The LEGO Checklist',
            ml: 'Lazy Dev Hack — LEGO ചെക്ക്‌ലിസ്റ്റ്',
          },
          body: {
            en: 'Need a flying flaming coin? Don’t make a new class! Just take a normal Entity and snap on Transform + Sprite + Velocity + Spin + Light.',
            ml: 'തീ കത്തി പറക്കുന്ന കോയിൻ വേണോ? പുതിയ ക്ലാസ് എഴുതേണ്ട! ഒരു Entity എടുത്ത് Transform + Sprite + Spin + Light ചേർത്താൽ മതി.',
          },
        },
        cheatSheet: [
          {
            id: 'cs-1-2-lua',
            title: { en: '1-Line Enemy Spawner (Lua)', ml: 'ഒരു വരി Enemy Spawner (Lua)' },
            lang: 'lua',
            code: `local enemy = doriax.Entity.create()
enemy:add(doriax.TransformComponent({ x = 4, y = 0, z = 0 }))
enemy:add(doriax.SpriteComponent("assets/slime.png"))`,
          },
          {
            id: 'cs-1-2-cpp',
            title: { en: 'Data-Only Health Struct (C++)', ml: 'Data-Only Health Struct (C++)' },
            lang: 'cpp',
            code: `struct HealthComponent {
    float current = 100.0f;
    float max = 100.0f;
};`,
          },
        ],
        relatedApiIds: ['entity-transform', 'custom-component-ecs', 'scene-system'],
      },
    ],
  },
  {
    id: 'ch-2-scripting-trio',
    number: 2,
    title: {
      en: 'The Scripting Trio',
      ml: 'സ്ക്രിപ്റ്റിംഗ് ത്രയം (Lua, C++ & Logic Graphs)',
    },
    tagline: {
      en: 'Pick the right superpower for every job: Lua speed, C++ muscle, or Visual Logic Graphs.',
      ml: 'ഓരോ ജോലിക്കും അനുയോജ്യമായത് തിരഞ്ഞെടുക്കുക: Lua, C++, അല്ലെങ്കിൽ Visual Logic Graphs.',
    },
    modules: [
      {
        id: 'mc-2-1-lua-scripting',
        chapterId: 'ch-2-scripting-trio',
        code: '2.1',
        title: {
          en: 'Lua Scripting (Speed & Gameplay)',
          ml: 'Lua സ്ക്രിപ്റ്റിംഗ് (വേഗതയും ഗെയിംപ്ലേയും)',
        },
        subtitle: {
          en: 'Input handling, delta-time movement, events & zero-recompile hot reloading',
          ml: 'Input, delta-time ചലനം, events & hot-reload hacks',
        },
        duration: '8 min',
        level: 'Beginner',
        enthinu: {
          en: 'Lua is Doriax’s fast-iteration scripting language designed for player controls, enemy AI, quest triggers, cutscenes, and UI logic — all without waiting for a C++ compiler.',
          ml: 'C++ compile ചെയ്യാതെ തന്നെ player controls, enemy AI, quest triggers, UI എന്നിവ വേഗത്തിൽ നിർമ്മിക്കാനുള്ള ഭാഷയാണ് Lua.',
        },
        enthukond: {
          en: 'When tuning jump height or enemy speed, editing and testing in 1 second saves hours per week. Lua’s clean syntax makes it approachable even if you have never coded before.',
          ml: 'ചാട്ടത്തിന്റെ ഉയരമോ വേഗതയോ 1 സെക്കൻഡിൽ മാറ്റി ടെസ്റ്റ് ചെയ്യാം. തുടക്കക്കാർക്കും എളുപ്പത്തിൽ പഠിക്കാൻ കഴിയും.',
        },
        eppoUse: [
          {
            en: 'Player movement, camera tweaks, dialogue, inventory rules, and rapid prototyping.',
            ml: 'Player controls, camera, dialogue, inventory, വേഗത്തിലുള്ള prototype നിർമ്മാണം.',
          },
          {
            en: 'Level-specific triggers like opening doors, spawning waves, or collecting keys.',
            ml: 'വാതിൽ തുറക്കുക, കീ എടുക്കുക പോലുള്ള level trigger-ുകൾക്ക്.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Avoid running heavy nested loops over 10,000+ objects every frame in Lua — move those hot loops to C++.',
            ml: '10,000+ ഒബ്‌ജക്റ്റുകളിൽ വലിയ nested loop-ുകൾ ഓരോ frame-ലും Lua-യിൽ ഓടിക്കരുത്.',
          },
        ],
        enganeSteps: {
          en: [
            'Create a Lua script returning a table with init(), update(dt), and destroy() hooks.',
            'Read Input states: isKeyPressed() for walking and isKeyJustPressed() for jumping.',
            'Multiply velocity by dt so movement speed stays identical on 60 Hz and 144 Hz monitors.',
            'Connect EventBus listeners for decoupled signals like "coin_collected" or "player_hurt".',
          ],
          ml: [
            'init(), update(dt), destroy() എന്നിവയുള്ള ഒരു Lua table സൃഷ്ടിക്കുക.',
            'നടത്തത്തിന് isKeyPressed()-ഉം ചാട്ടത്തിന് isKeyJustPressed()-ഉം ഉപയോഗിക്കുക.',
            '60 Hz-ലും 144 Hz-ലും ഒരേ വേഗത കിട്ടാൻ dt കൊണ്ട് ഗുണിക്കുക.',
            '"coin_collected", "player_hurt" പോലുള്ള ഇവന്റുകൾക്ക് EventBus listener ചേർക്കുക.',
          ],
        },
        luaCode: `-- assets/scripts/player_controller.lua
local Player = {}

function Player:init()
    self.speed = 6.0
    self.score = 0
    EventBus.on("coin_collected", function(value)
        self.score = self.score + (value or 1)
        print("Score:", self.score)
    end)
end

function Player:update(dt)
    local mx = 0
    if Input.isKeyPressed(Key.KEY_D) then mx = 1 end
    if Input.isKeyPressed(Key.KEY_A) then mx = -1 end

    local pos = self.entity:getPosition()
    self.entity:setPosition(pos.x + mx * self.speed * dt, pos.y, pos.z)

    if Input.isKeyJustPressed(Key.KEY_SPACE) then
        EventBus.emit("player_jump", self.entity)
    end
end

return Player`,
        cppCode: `#include "Doriax.h"
using namespace doriax;

// Mirror of the same delta-time movement in C++
void updatePlayer(Entity player, float dt, float speed) {
    float mx = 0.0f;
    if (Input::isKeyPressed(S_KEY_D)) mx = 1.0f;
    if (Input::isKeyPressed(S_KEY_A)) mx = -1.0f;

    auto& t = player.getComponent<TransformComponent>();
    t.position.x += mx * speed * dt;
}`,
        rules: {
          en: [
            'Always multiply movement and timers by dt — never assume 60 FPS.',
            'Unsubscribe EventBus listeners inside destroy() so scene reloads do not duplicate callbacks.',
            'Prefer local variables inside update(dt) to avoid garbage-collection spikes.',
          ],
          ml: [
            'എല്ലാ movement വേഗതയും timer-ഉം dt കൊണ്ട് ഗുണിക്കുക.',
            'Scene reload ചെയ്യുമ്പോൾ പ്രശ്നങ്ങൾ വരാതിരിക്കാൻ destroy()-ൽ listeners നീക്കുക.',
            'Performance-നായി update(dt)-നകത്ത് local variables ഉപയോഗിക്കുക.',
          ],
        },
        proTip: {
          label: {
            en: 'Pro Hack — Live Hot-Reloading While Playing',
            ml: 'Pro Hack — ഗെയിം ഓടുമ്പോൾ തന്നെ Hot-Reload',
          },
          body: {
            en: 'Keep your game running in Play mode, tweak self.speed or jumpCurve inside your .lua file, and hit Save (Ctrl+S). Doriax hot-reloads the script live so you feel game changes instantly!',
            ml: 'ഗെയിം Play mode-ൽ ഓടുമ്പോൾ തന്നെ .lua ഫയലിൽ speed മാറ്റി Save (Ctrl+S) ചെയ്യുക. Recompile ചെയ്യാതെ മാറ്റം തത്സമയം കാണാം!',
          },
        },
        cheatSheet: [
          {
            id: 'cs-2-1-dt',
            title: { en: 'Delta-Time Movement Template', ml: 'Delta-Time ചലന ടെംപ്ലേറ്റ്' },
            lang: 'lua',
            code: `local dx = (Input.isKeyPressed(Key.KEY_D) and 1 or 0) - (Input.isKeyPressed(Key.KEY_A) and 1 or 0)
self.entity:translate(dx * self.speed * dt, 0, 0)`,
          },
          {
            id: 'cs-2-1-event',
            title: { en: 'One-Line Event Emit & Listen', ml: 'ഒരു വരി Event Emit & Listen' },
            lang: 'lua',
            code: `EventBus.on("score_add", function(n) self.score = self.score + n end)
EventBus.emit("score_add", 10)`,
          },
        ],
        relatedApiIds: ['lifecycle-hooks', 'input-keyboard-mouse', 'input-touch-gamepad'],
      },
      {
        id: 'mc-2-2-cpp-native',
        chapterId: 'ch-2-scripting-trio',
        code: '2.2',
        title: {
          en: 'C++ Native Coding (Maximum Performance)',
          ml: 'C++ നേറ്റീവ് കോഡിംഗ് (പരമാവധി വേഗത)',
        },
        subtitle: {
          en: 'Custom components, tight ECS loops, multi-threading & Lua bindings',
          ml: 'Custom components, ECS loops, multi-threading & Lua bindings',
        },
        duration: '10 min',
        level: 'Intermediate',
        enthinu: {
          en: 'C++ is Doriax’s native superpower for building custom ECS components, heavy physics controllers, procedural world generation, compute shaders, and low-latency engine systems.',
          ml: 'Custom ECS components, ഭാരിച്ച physics, procedural world generation, compute shaders എന്നിവയ്ക്ക് ഉയർന്ന വേഗത നൽകുന്ന ഭാഷയാണ് C++.',
        },
        enthukond: {
          en: 'Compiled C++ talks directly to CPU caches and Jolt Physics without scripting overhead. Even better, you only write C++ for the heavy 10% and keep the fun 90% in fast Lua!',
          ml: 'C++ നേരിട്ട് CPU-വിലും Jolt Physics-ലും പ്രവർത്തിക്കുന്നു. ഭാരിച്ച 10% ജോലി C++-ലും, ബാക്കി 90% ഗെയിംപ്ലേ Lua-യിലും എഴുതാം.',
        },
        eppoUse: [
          {
            en: 'Procedural terrain/dungeons, bullet-hell swarms, custom Jolt queries, or dedicated multiplayer servers.',
            ml: 'Procedural terrain, ആയിരക്കണക്കിന് bullets, custom Jolt physics, multiplayer servers.',
          },
          {
            en: 'When profiling shows a specific Lua loop taking more than 2–3 ms per frame.',
            ml: 'ഒരു Lua loop frame-ൽ 2–3 ms-ൽ കൂടുതൽ എടുക്കുന്നുണ്ടെന്ന് കണ്ടാൽ.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Do not write dialogue menus or simple button click sounds in C++ — Lua saves tons of compile time.',
            ml: 'Dialogue മെനുവോ ചെറിയ UI ക്ലിക്കുകളോ C++-ൽ എഴുതി സമയം കളയരുത്.',
          },
        ],
        enganeSteps: {
          en: [
            'Declare a lightweight data-only struct component (e.g., BoidVelocity).',
            'Write a scene-scoped SubSystem iterating densely packed entities with zero heap allocations.',
            'Offload independent batch math (like chunk noise generation) to worker threads using JobSystem.',
            'Expose fast C++ helper functions to Lua using Doriax LuaBridge bindings.',
          ],
          ml: [
            'BoidVelocity പോലൊരു ചെറിയ data-only struct component നിർവചിക്കുക.',
            'Heap allocation ഒഴിവാക്കി entities loop ചെയ്യുന്ന ഒരു SubSystem എഴുതുക.',
            'Noise generation പോലുള്ള വലിയ കണക്കുകൾക്ക് JobSystem multi-threading ഉപയോഗിക്കുക.',
            'LuaBridge വഴി C++ ഫംഗ്ഷനുകൾ Lua-യിലേക്ക് expose ചെയ്യുക.',
          ],
        },
        luaCode: `-- Calling your exposed C++ helper right from Lua!
local height = TerrainNative.sampleNoise(playerX, playerZ, 42)
self.entity:setPosition(playerX, height + 1.0, playerZ)`,
        cppCode: `#include "Doriax.h"
using namespace doriax;

struct BoidVelocity { float vx = 0.0f, vy = 0.0f, vz = 0.0f; };

class SwarmSystem : public SubSystem {
public:
    explicit SwarmSystem(Scene* s) : SubSystem(s) {
        signature.set(s->getComponentType<Transform>(), true);
        signature.set(s->getComponentType<BoidVelocity>(), true);
    }
    void update(double dt) override {
        JobSystem::parallelFor(entities.size(), [&](size_t i) {
            Entity e = entities[i];
            auto& t = scene->getComponent<Transform>(e);
            auto& v = scene->getComponent<BoidVelocity>(e);
            t.position += Vector3(v.vx, v.vy, v.vz) * static_cast<float>(dt);
        });
    }
};`,
        rules: {
          en: [
            'Keep hot loops allocation-free — never push new std::string or heap vectors every frame.',
            'Use JobSystem::parallelFor only when mutating disjoint entity data to avoid race conditions.',
            'Profile first, optimize second — never rewrite working Lua code in C++ blindly.',
          ],
          ml: [
            'Update loop-നകത്ത് unnecessary memory allocation ഒഴിവാക്കുക.',
            'Multi-threading ഉപയോഗിക്കുമ്പോൾ data race വരാതെ ശ്രദ്ധിക്കുക.',
            'ആവശ്യമുള്ളപ്പോൾ മാത്രം (profile ചെയ്ത ശേഷം) Lua കോഡ് C++-ലേക്ക് മാറ്റുക.',
          ],
        },
        proTip: {
          label: {
            en: 'Pro Hack — Expose Any C++ Function to Lua in 4 Lines',
            ml: 'Pro Hack — 4 വരിയിൽ C++ ഫംഗ്ഷൻ Lua-യിലേക്ക്',
          },
          body: {
            en: 'Use LuaBridge bindings once at startup so designers and your own Lua scripts can call blazing-fast native C++ math or terrain helpers directly.',
            ml: 'LuaBridge വഴി native C++ function ഒരിക്കൽ bind ചെയ്താൽ നിങ്ങളുടെ Lua scripts-ൽ നിന്ന് തന്നെ അത് നേരിട്ട് വിളിക്കാം.',
          },
        },
        cheatSheet: [
          {
            id: 'cs-2-2-bind',
            title: { en: 'Bind C++ Helper to Lua', ml: 'C++ Function Lua-യിലേക്ക് Bind ചെയ്യാൻ' },
            lang: 'cpp',
            code: `luabridge::getGlobalNamespace(L)
    .beginNamespace("TerrainNative")
        .addFunction("sampleNoise", &sampleNoise)
    .endNamespace();`,
          },
          {
            id: 'cs-2-2-cmake',
            title: { en: 'Fast Release Build Flag', ml: 'വേഗമേറിയ Release Build Flag' },
            lang: 'shell',
            code: `cmake -B build -DCMAKE_BUILD_TYPE=Release && cmake --build build -j`,
          },
        ],
        relatedApiIds: ['custom-component-ecs', 'compute-shader', 'body-3d-jolt'],
      },
      {
        id: 'mc-2-3-logic-graphs',
        chapterId: 'ch-2-scripting-trio',
        code: '2.3',
        title: {
          en: 'Visual Logic Graphs (No-Code to Real Code)',
          ml: 'വിഷ്വൽ ലോജിക് ഗ്രാഫുകൾ (No-Code മുതൽ Real Code വരെ)',
        },
        subtitle: {
          en: 'Connect nodes visually and compile straight into optimized Lua or C++',
          ml: 'Node-ുകൾ ബന്ധിപ്പിച്ച് വേഗമേറിയ Lua അല്ലെങ്കിൽ C++ കോഡ് നിർമ്മിക്കാം',
        },
        duration: '6 min',
        level: 'Zero to Hero',
        enthinu: {
          en: 'Visual Logic Graphs (.dlogic) let artists, designers, and beginners wire gameplay interactions visually with nodes — then automatically compile them into clean, real Lua or C++ code.',
          ml: 'കോഡ് എഴുതാതെ തന്നെ node-ുകൾ ബന്ധിപ്പിച്ച് gameplay നിർമ്മിക്കാനും, അത് നേരിട്ട് Lua അല്ലെങ്കിൽ C++ ആക്കി compile ചെയ്യാനും Visual Logic Graphs (.dlogic) സഹായിക്കുന്നു.',
        },
        enthukond: {
          en: 'No syntax typos, instant visual clarity of how signals flow from input to effects, and zero black-box runtime bloat because Doriax exports real editable source code.',
          ml: 'Syntax error പേടിക്കേണ്ടതില്ല! Input മുതൽ effect വരെ കാര്യങ്ങൾ എങ്ങനെ നടക്കുന്നു എന്ന് കണ്ണുകൊണ്ട് വ്യക്തമായി കാണാം.',
        },
        eppoUse: [
          {
            en: 'Doors, switches, treasure chests, traps, UI button transitions, and animation triggers.',
            ml: 'വാതിലുകൾ, സ്വിച്ചുകൾ, treasure chests, traps, UI transitions.',
          },
          {
            en: 'Collaborating with non-programmer artists/designers on level interactions.',
            ml: 'ആർട്ടിസ്റ്റുകൾക്കും ഡിസൈനർമാർക്കും എളുപ്പത്തിൽ level logic ഉണ്ടാക്കാൻ.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Avoid stuffing an entire RPG inventory or multiplayer rollback engine inside one giant spaghetti graph.',
            ml: 'വലിയ inventory അല്ലെങ്കിൽ multiplayer സിസ്റ്റം മുഴുവൻ ഒരൊറ്റ graph-ൽ നിറയ്ക്കരുത്.',
          },
        ],
        enganeSteps: {
          en: [
            'Right-click in assets/graphs/ and create a new Logic Graph (.dlogic).',
            'Wire Input Node -> Move Node -> Collide Trigger -> Spawn Effect in sequence.',
            'Click Compile and pick Lua (fast testing) or C++ (release speed).',
            'Attach the compiled graph directly to your player, door, or hazard entity.',
          ],
          ml: [
            'assets/graphs/-ൽ പുതിയൊരു Logic Graph (.dlogic) സൃഷ്ടിക്കുക.',
            'Input Node -> Move Node -> Collide Trigger -> Spawn Effect എന്ന ക്രമത്തിൽ ബന്ധിപ്പിക്കുക.',
            'Compile ക്ലിക്ക് ചെയ്ത് Lua അല്ലെങ്കിൽ C++ തിരഞ്ഞെടുക്കുക.',
            'നിങ്ങളുടെ player അല്ലെങ്കിൽ door entity-യിൽ അത് attach ചെയ്യുക.',
          ],
        },
        graphNodes: [
          {
            id: 'gn-input',
            label: 'Input Node',
            role: 'input',
            detail: { en: 'On Key "Space" / Touch', ml: 'Key "Space" / Touch' },
          },
          {
            id: 'gn-move',
            label: 'Move Node',
            role: 'logic',
            detail: { en: 'Apply Velocity * dt', ml: 'Velocity * dt നൽകുക' },
          },
          {
            id: 'gn-collide',
            label: 'Collide Trigger',
            role: 'physics',
            detail: { en: 'On Enter "Enemy"', ml: '"Enemy"-ൽ തട്ടുമ്പോൾ' },
          },
          {
            id: 'gn-fx',
            label: 'Spawn Effect',
            role: 'output',
            detail: { en: 'Burst Sparks + SFX', ml: 'Sparks + SFX പ്ലേ ചെയ്യുക' },
          },
        ],
        luaCode: `-- Auto-generated Lua from .dlogic graph (Input -> Move -> Collide -> Spawn)
function GeneratedGraph:onInput(dt)
    if Input.isKeyPressed(Key.KEY_SPACE) then
        self.entity:setVelocity(0, 8.5, 0)
    end
end

function GeneratedGraph:onTriggerEnter(other)
    if other:hasTag("Enemy") then
        ParticleFX.spawn("assets/fx/sparks.dpart", self.entity:getPosition())
    end
end`,
        cppCode: `// Auto-generated C++ from .dlogic graph
void GeneratedGraph::onInput(float dt) {
    if (Input::isKeyPressed(S_KEY_SPACE)) {
        body->setLinearVelocity(Vector3(0.0f, 8.5f, 0.0f));
    }
}

void GeneratedGraph::onTriggerEnter(Entity other) {
    if (scene->hasTag(other, "Enemy")) {
        ParticleFX::spawn("assets/fx/sparks.dpart", transform->position);
    }
}`,
        rules: {
          en: [
            'Keep each graph focused on one job (max 10–15 nodes); break complex logic into sub-graphs or Lua.',
            'Commit generated Lua/C++ files to Git so diffs remain clean and reviewable.',
            'Name graph variables clearly (e.g., isDoorOpen, spawnDelay) so designers understand them later.',
          ],
          ml: [
            'ഓരോ graph-ഉം ഒരു ചെറിയ ജോലിയിൽ ഒതുക്കുക (10–15 nodes വരെ).',
            'Generate ചെയ്ത Lua/C++ ഫയലുകളും Git-ൽ സൂക്ഷിക്കുക.',
            'Variables-ന് വ്യക്തമായ പേരുകൾ (isDoorOpen, spawnDelay) നൽകുക.',
          ],
        },
        proTip: {
          label: {
            en: 'Pro Hack — Mix Graphs With Real Code',
            ml: 'Pro Hack — Visual Graphs + Real Code ഒരുമിച്ച്',
          },
          body: {
            en: 'Use Visual Logic Graphs for UI popups, animations, and level triggers — while keeping core health, saving, and networking systems tidy inside Lua/C++ scripts.',
            ml: 'UI animations-നും level triggers-നും Visual Graphs ഉപയോഗിക്കുക; core health, save, networking എന്നിവ Lua/C++-ൽ സൂക്ഷിക്കുക.',
          },
        },
        cheatSheet: [
          {
            id: 'cs-2-3-combo',
            title: { en: 'Golden Hybrid Rule', ml: 'Hybrid Golden Rule' },
            lang: 'shell',
            code: `UI / Doors / FX   -> Logic Graph (.dlogic)
Gameplay / AI     -> Lua Script (.lua)
Heavy Math / Net  -> C++ Native (.cpp)`,
          },
        ],
        relatedApiIds: ['logic-graph', 'shader-graph', 'editor-plugin'],
      },
    ],
  },
  {
    id: 'ch-3-physics-action',
    number: 3,
    title: {
      en: 'Physics, Action & Mechanics',
      ml: 'ഫിസിക്സ്, ആക്ഷൻ & മെക്കാനിക്സ്',
    },
    tagline: {
      en: 'Make movement feel snappy, hits feel crunchy, and levels actually fun to play.',
      ml: 'ചലനങ്ങൾ സുഗമമാക്കാം, ആക്ഷൻ ഗംഭീരമാക്കാം!',
    },
    modules: [
      {
        id: 'mc-3-1-character-controllers',
        chapterId: 'ch-3-physics-action',
        code: '3.1',
        title: {
          en: '2D/3D Character Controllers & Movement',
          ml: '2D/3D ക്യാരക്ടർ കൺട്രോളറുകളും ചലനവും',
        },
        subtitle: {
          en: 'Slopes, stairs, wall-jumps, 2D Skeletons, Ragdolls & Box2D/Jolt controllers',
          ml: 'Slopes, stairs, wall-jumps, 2D Skeletons, Ragdolls & Box2D/Jolt',
        },
        duration: '9 min',
        level: 'Intermediate',
        enthinu: {
          en: 'CharacterController2D (Box2D) and CharacterController3D (Jolt) give you tight, arcade-ready movement with slope handling, step climbing, coyote time, wall-jumps, plus optional 2D Skeleton rigs and 3D Ragdolls.',
          ml: 'Slopes, stairs, wall-jumps എന്നിവ സുഗമമായി കൈകാര്യം ചെയ്യാൻ Box2D CharacterController2D-യും Jolt CharacterController3D-യും Doriax നൽകുന്നു.',
        },
        enthukond: {
          en: 'If you move a normal physics ball or box by editing its transform directly, players snag on stairs, clip through walls, and bounce strangely off ramps. CharacterControllers solve all of that out of the box.',
          ml: 'സാധാരണ physics body-യുടെ transform നേരിട്ട് മാറ്റിയാൽ പടികളിൽ കുടുങ്ങുകയും ചുവരുകൾ തുളച്ചുപോവുകയും ചെയ്യും. CharacterController ഇത് എളുപ്പത്തിൽ പരിഹരിക്കുന്നു.',
        },
        eppoUse: [
          {
            en: '2D platformers, metroidvanias, top-down RPGs, and 3D third-person/FPS heroes.',
            ml: '2D platformers, top-down RPGs, 3D third-person / FPS കഥാപാത്രങ്ങൾക്ക്.',
          },
          {
            en: 'Pair Skeleton2D for smooth bone animations or Ragdoll3D when enemies get defeated.',
            ml: 'സുഗമമായ 2D അനിമേഷന് Skeleton2D-യും, ശത്രുക്കൾ വീഴുമ്പോൾ Ragdoll3D-യും ഉപയോഗിക്കുക.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Never attach both Box2D (2D) and Jolt (3D) physics components on the same entity.',
            ml: 'ഒരേ entity-യിൽ Box2D-യും Jolt 3D-യും ഒരുമിച്ച് ചേർക്കരുത്.',
          },
        ],
        enganeSteps: {
          en: [
            'Attach CharacterController2D (Box2D) or CharacterController3D (Jolt) to your player entity.',
            'Configure maxSlopeAngle (45°), maxStepHeight (0.45 m), and stickToFloor = true.',
            'Drive movement with velocity and jump impulses — add wall-jump check when touching side walls.',
            'Optional: trigger Skeleton2D IK or Ragdoll3D blendWeight on heavy knockbacks.',
          ],
          ml: [
            'Player entity-യിൽ CharacterController2D അല്ലെങ്കിൽ CharacterController3D ചേർക്കുക.',
            'maxSlopeAngle (45°), maxStepHeight (0.45 m), stickToFloor = true സെറ്റ് ചെയ്യുക.',
            'Transform മാറ്റാതെ velocity/impulse ഉപയോഗിച്ച് നീക്കുക; wall-jump check ചേർക്കുക.',
            'Heavy knockback വരുമ്പോൾ Skeleton2D IK അല്ലെങ്കിൽ Ragdoll3D blendWeight ഓൺ ചെയ്യുക.',
          ],
        },
        luaCode: `-- Smooth 3D / 2D controller with coyote time & wall-jump
function Hero:update(dt)
    if self.ctrl:isGrounded() then
        self.coyote = 0.12
    else
        self.coyote = math.max(0, self.coyote - dt)
    end

    local moveX = (Input.isKeyPressed(Key.KEY_D) and 1 or 0) - (Input.isKeyPressed(Key.KEY_A) and 1 or 0)
    self.ctrl:setLinearVelocity(moveX * 7.5, self.vy, 0)

    if Input.isKeyJustPressed(Key.KEY_SPACE) then
        if self.coyote > 0 then
            self.vy = 11.5 -- Normal / coyote jump
            self.coyote = 0
        elseif self.ctrl:isOnWall() then
            self.vy = 11.0 -- Wall jump!
        end
    end
    self.ctrl:update(dt)
end`,
        cppCode: `#include "Doriax.h"
using namespace doriax;

auto& cc = scene.getComponent<CharacterController3D>(player);
cc.maxSlopeAngle = 45.0f;
cc.maxStepHeight = 0.45f;
cc.stickToFloor = true;

Vector3 vel = inputDir * 7.5f;
if (cc.isGrounded() && Input::isKeyJustPressed(S_KEY_SPACE)) {
    vel.y = 11.5f;
}
cc.setLinearVelocity(vel);
cc.update(dt);`,
        rules: {
          en: [
            'Never use direct transform position updates on physics bodies — always use velocity and forces!',
            'Run force/impulse math inside fixedUpdate() for jitter-free, deterministic collisions.',
            'Keep dynamic capsule/box collider scales uniform at (1, 1, 1).',
          ],
          ml: [
            'Physics body-കളിൽ transform position നേരിട്ട് മാറ്റരുത് — എപ്പോഴും velocity/forces ഉപയോഗിക്കുക!',
            'Jitter ഒഴിവാക്കാൻ forces എല്ലാം fixedUpdate()-ൽ നൽകുക.',
            'Collider scale എല്ലായ്‌പ്പോഴും (1, 1, 1) ആയി സൂക്ഷിക്കുക.',
          ],
        },
        proTip: {
          label: {
            en: 'Lazy Dev Hack — 0.12s Coyote Time = Instant Triple-A Feel',
            ml: 'Lazy Dev Hack — 0.12s Coyote Time ചേർക്കൂ',
          },
          body: {
            en: 'Let players jump for 0.12 seconds after walking off a ledge. Players won’t notice the trick — they will just think your platformer feels amazing!',
            ml: 'Ledge-ൽ നിന്ന് ഇറങ്ങി 0.12 സെക്കൻഡ് കഴിഞ്ഞാലും jump അനുവദിക്കുക. കളിക്കാർക്ക് നിയന്ത്രണം അതിശയകരമായി തോന്നും!',
          },
        },
        cheatSheet: [
          {
            id: 'cs-3-1-ragdoll',
            title: { en: 'Smooth Knockback to Ragdoll', ml: 'Smooth Ragdoll Switch (C++)' },
            lang: 'cpp',
            code: `auto& rag = scene.getComponent<Ragdoll3D>(enemy);
rag.setBlendWeight(1.0f, 0.15f);`,
          },
          {
            id: 'cs-3-1-2d-rig',
            title: { en: 'Load 2D Skeleton Rig', ml: '2D Skeleton Rig ലോഡ് ചെയ്യാൻ' },
            lang: 'lua',
            code: `local rig = Skeleton2D(self.scene)
rig:loadRig("assets/characters/hero.d2skel")
rig:playAnimation("run", true)`,
          },
        ],
        relatedApiIds: ['character-controller-2d', 'character-controller-3d', 'skeleton-2d', 'ragdoll-3d', 'body-2d-box2d', 'body-3d-jolt'],
      },
      {
        id: 'mc-3-2-collision-combat',
        chapterId: 'ch-3-physics-action',
        code: '3.2',
        title: {
          en: 'Collision, Combat & Weapons',
          ml: 'Collision, Combat & ആയുധങ്ങൾ',
        },
        subtitle: {
          en: 'Hitboxes, trigger zones, raycasting, bullets, health & particle bursts',
          ml: 'Hitboxes, triggers, raycasting, bullets, health & particles',
        },
        duration: '8 min',
        level: 'Intermediate',
        enthinu: {
          en: 'Combat combines trigger zones (hitboxes/hurtboxes), fast raycasts (hitscan guns/lasers), projectile spawning, a clean IDamageable interface, and juicy particle/camera-shake feedback.',
          ml: 'Trigger zones (hitboxes), raycasting, bullet spawning, damage interface, particle bursts എന്നിവ ചേർന്നതാണ് Doriax combat സിസ്റ്റം.',
        },
        enthukond: {
          en: 'Separating "who hits" from "who takes damage" with a tiny damage interface means swords, fireballs, spikes, and lasers all work identically on crates, bosses, and players.',
          ml: 'ഒരു common damage interface ഉപയോഗിച്ചാൽ വാൾ, ബുള്ളറ്റ്, തീ എന്നിവയെല്ലാം ശത്രുക്കൾക്കും പെട്ടികൾക്കും ഒരുപോലെ പ്രവർത്തിക്കും.',
        },
        eppoUse: [
          {
            en: 'Use Raycasting for instant sniper shots, line-of-sight AI checks, and melee range tests.',
            ml: 'Instant shots (sniper/laser), AI കാഴ്ച പരിശോധന, melee range എന്നിവയ്ക്ക് Raycasting ഉപയോഗിക്കുക.',
          },
          {
            en: 'Use Trigger zones for coin pickups, lava hazards, sword swing hitboxes, and checkpoint gates.',
            ml: 'Coin pickup, lava, sword hitbox, checkpoint എന്നിവയ്ക്ക് Trigger zones ഉപയോഗിക്കുക.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Never give slow discrete collisions to supersonic bullets — use LINEAR_CAST or Raycasting so they never tunnel through walls.',
            ml: 'വേഗത്തിലുള്ള bullets ചുവരിലൂടെ തുളച്ചുപോകാതിരിക്കാൻ LINEAR_CAST അല്ലെങ്കിൽ Raycasting ഉപയോഗിക്കുക.',
          },
        ],
        enganeSteps: {
          en: [
            'Attach a Trigger collider tagged "Hitbox" to weapons/bullets and "Hurtbox" to targets.',
            'Fire a raycast from the camera/muzzle forward to detect instant hits.',
            'Call applyDamage(target, amount) to subtract Health, spawn sparks, and flash the sprite/mesh.',
            'Add a 0.08s hitstop or tiny camera shake so every punch feels powerful.',
          ],
          ml: [
            'ആയുധങ്ങളിൽ "Hitbox" trigger-ഉം ശത്രുക്കളിൽ "Hurtbox"-ഉം ചേർക്കുക.',
            'Instant shot-നായി muzzle/camera-യിൽ നിന്ന് raycast അയക്കുക.',
            'applyDamage(target, amount) വിളിച്ച് Health കുറയ്ക്കുകയും particle burst കാണിക്കുകയും ചെയ്യുക.',
            'ചെറിയ screen shake കൂടി നൽകിയാൽ combat ഉഗ്രൻ ഫീൽ തരും!',
          ],
        },
        graphNodes: [
          { id: 'c-fire', label: 'Fire Input', role: 'input', detail: { en: 'Mouse1 / Action', ml: 'Mouse1 / Action' } },
          { id: 'c-ray', label: 'Raycast / Bullet', role: 'physics', detail: { en: 'Mask: Enemy', ml: 'Layer: Enemy' } },
          { id: 'c-dmg', label: 'Apply Damage', role: 'logic', detail: { en: 'hp -= 25', ml: 'hp -= 25' } },
          { id: 'c-fx', label: 'Hit FX + Shake', role: 'output', detail: { en: 'Sparks + SFX', ml: 'Sparks + SFX' } },
        ],
        luaCode: `-- Simple raycast weapon + reusable damage function in Lua
function Weapon:fire(origin, dir)
    local hit = Physics.raycast(origin, dir, 60.0, "Enemy")
    if hit then
        self:applyDamage(hit.entity, 25)
        ParticleFX.spawn("assets/fx/hit_sparks.dpart", hit.point)
        Camera.shake(0.18, 0.12)
    end
end

function Weapon:applyDamage(target, amount)
    if target:hasComponent("Health") then
        local hp = target:getComponent("Health")
        hp.current = math.max(0, hp.current - amount)
        if hp.current == 0 then
            EventBus.emit("entity_defeated", target)
        end
    end
end`,
        cppCode: `#include "Doriax.h"
using namespace doriax;

struct IDamageable {
    virtual void takeDamage(float amount) = 0;
    virtual ~IDamageable() = default;
};

void fireHitscan(Scene& scene, const Vector3& origin, const Vector3& dir) {
    RayHit hit;
    if (Physics::raycast(scene, origin, dir, 60.0f, hit)) {
        if (scene.hasComponent<Health>(hit.entity)) {
            auto& hp = scene.getComponent<Health>(hit.entity);
            hp.current = std::max(0.0f, hp.current - 25.0f);
        }
        ParticleFX::spawn("assets/fx/hit_sparks.dpart", hit.point);
    }
}`,
        rules: {
          en: [
            'Pool frequently fired bullets instead of creating and destroying hundreds of objects per second.',
            'Always clamp health to >= 0 and guard against double-death triggers.',
            'Give players 0.5–1.0s invincibility frames (i-frames) after taking damage so enemies cannot insta-kill them.',
          ],
          ml: [
            'സെക്കൻഡിൽ നൂറുകണക്കിന് bullets create/destroy ചെയ്യാതെ object pooling ഉപയോഗിക്കുക.',
            'Health എല്ലായ്‌പ്പോഴും >= 0 ആയി clamp ചെയ്യുക.',
            'Player-ന് ഇടി കൊണ്ടാൽ 0.5–1.0s invincibility frames നൽകുക.',
          ],
        },
        proTip: {
          label: {
            en: 'Lazy Dev Hack — The "Juice Triangle"',
            ml: 'Lazy Dev Hack — Juice Triangle',
          },
          body: {
            en: 'Every hit needs 3 tiny things: 1) white flash for 0.08s, 2) 6-pixel camera shake, 3) pitch-randomized hit sound. Takes 5 minutes, makes combat feel 10x better!',
            ml: 'ഏത് ഇടിയിലും 3 ചെറിയ കാര്യങ്ങൾ ചേർക്കുക: 1) 0.08s white flash, 2) ചെറിയ camera shake, 3) pitch മാറ്റിയ hit sound. 5 മിനിറ്റിൽ ഗെയിം pro ലെവലാകും!',
          },
        },
        cheatSheet: [
          {
            id: 'cs-3-2-bullet',
            title: { en: 'Fast Bullet Spawner (Lua)', ml: 'വേഗത്തിലുള്ള Bullet Spawner' },
            lang: 'lua',
            code: `local b = doriax.Entity.create()
b:add(doriax.TransformComponent(muzzlePos))
b:add(doriax.VelocityComponent(dir * 28))`,
          },
        ],
        relatedApiIds: ['body-3d-jolt', 'body-2d-box2d', 'camera-follow-shake', 'audio-sfx-music'],
      },
    ],
  },
  {
    id: 'ch-4-doriax-quest',
    number: 4,
    title: {
      en: 'Complete Game — "Doriax Quest" (Build & Ship)',
      ml: 'പൂർണ്ണ ഗെയിം — "Doriax Quest" (Build & Ship)',
    },
    tagline: {
      en: 'Wire menus, HUD, sound, high-score saves, and ship to PC, Android & Web in one click.',
      ml: 'Menu, HUD, Sound, Save System എന്നിവ ചേർത്ത് PC, Android, Web എന്നിവയിലേക്ക് എക്സ്പോർട്ട് ചെയ്യാം.',
    },
    modules: [
      {
        id: 'mc-4-1-game-loop-save-ui-audio',
        chapterId: 'ch-4-doriax-quest',
        code: '4.1',
        title: {
          en: 'Game Loop, Save System, UI & Sound',
          ml: 'Game Loop, Save System, UI & Sound',
        },
        subtitle: {
          en: 'Complete blueprint: Main Menu, HUD, Sound Manager & High Score Saver',
          ml: 'Main Menu, HUD, Sound Manager, High Score Saver എന്നിവയുടെ പൂർണ്ണ blueprint',
        },
        duration: '10 min',
        level: 'Pro Ship',
        enthinu: {
          en: 'This module glues every piece into a real shippable game loop: Main Menu -> Playing HUD -> Pause -> Game Over, backed by a clean Sound Manager and persistent High Score saver (native JSON & HTML5 localStorage).',
          ml: 'Main Menu -> Playing HUD -> Pause -> Game Over എന്ന പൂർണ്ണ game loop-ഉം, Sound Manager, High Score Saver (native JSON / HTML5 localStorage) എന്നിവയും ഇവിടെ യോജിപ്പിക്കുന്നു.',
        },
        enthukond: {
          en: 'Players judge whether a game feels "finished" in the first 10 seconds based on crisp menus, sound sliders, and whether their high score stays saved when they reopen the game.',
          ml: 'വൃത്തിയുള്ള മെനു, ശബ്ദ നിയന്ത്രണം, high score save ആകുന്നത് എന്നിവയാണ് ഒരു demo-യെ ഒരു യഥാർത്ഥ ഗെയിം ആക്കി മാറ്റുന്നത്.',
        },
        eppoUse: [
          {
            en: 'As the backbone state machine for "Doriax Quest" or any commercial 2D/3D release.',
            ml: '"Doriax Quest" അല്ലെങ്കിൽ നിങ്ങളുടെ ഏത് പൂർണ്ണ 2D/3D ഗെയിമിനും.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Never write save files into the read-only assets/ folder — use File.getUserDataPath() on desktop/mobile and localStorage on HTML5.',
            ml: 'assets/ ഫോൾഡറിനുള്ളിൽ ഒരിക്കലും save ഫയൽ എഴുതരുത് — getUserDataPath() അല്ലെങ്കിൽ localStorage ഉപയോഗിക്കുക.',
          },
        ],
        enganeSteps: {
          en: [
            'Track game state clearly: "menu" | "playing" | "paused" | "gameover".',
            'Anchor your Play button (CENTER), Score/Health HUD (TOP_LEFT), and Mute toggle (TOP_RIGHT) with SafeArea margins.',
            'Route background music to the "Music" bus and coin/hit clips to "SFX" so volume toggles work everywhere.',
            'Persist highScore safely with atomic JSON on native platforms and localStorage on HTML5/Web.',
          ],
          ml: [
            'Game state വ്യക്തമായി വയ്ക്കുക: "menu" | "playing" | "paused" | "gameover".',
            'Play button (CENTER), Score/Health HUD (TOP_LEFT), Mute button (TOP_RIGHT) എന്നിങ്ങനെ anchor ചെയ്യുക.',
            'Music "Music" bus-ലും, SFX "SFX" bus-ലും പ്ലേ ചെയ്യുക.',
            'Native-ൽ atomic JSON വഴിയും Web-ൽ localStorage വഴിയും highScore save ചെയ്യുക.',
          ],
        },
        graphNodes: [
          { id: 'q-menu', label: 'Main Menu', role: 'input', detail: { en: 'Click Play', ml: 'Play ക്ലിക്ക്' } },
          { id: 'q-play', label: 'Playing HUD', role: 'action', detail: { en: 'Score + Audio', ml: 'Score + Audio' } },
          { id: 'q-save', label: 'Save HighScore', role: 'logic', detail: { en: 'JSON / Storage', ml: 'JSON / Storage' } },
          { id: 'q-over', label: 'Game Over / Retry', role: 'output', detail: { en: '1-Click Restart', ml: '1-Click Restart' } },
        ],
        luaCode: `-- assets/scripts/doriax_quest.lua — Complete Mini Game Loop
local Quest = { state = "menu", score = 0, highScore = 0 }

function Quest:init()
    self.savePath = File.getUserDataPath() .. "/doriax_quest.json"
    self:loadHighScore()

    self.bgm = Audio(self.scene)
    self.bgm:loadAudio("assets/audio/theme.ogg")
    self.bgm:setBus("Music")
    self.bgm:setLooping(true)
    self.bgm:play()
end

function Quest:saveHighScore()
    if self.score > self.highScore then
        self.highScore = self.score
        local json = Json.encode({ version = 1, highScore = self.highScore })
        if Engine.getPlatform() == "html5" then
            WebStorage.setItem("doriax_quest_high", json) -- localStorage
        else
            File.writeAtomic(self.savePath, json)
        end
    end
end

function Quest:loadHighScore()
    local raw = nil
    if Engine.getPlatform() == "html5" then
        raw = WebStorage.getItem("doriax_quest_high")
    elseif File.exists(self.savePath) then
        raw = File.readText(self.savePath)
    end
    if raw then
        self.highScore = Json.decode(raw).highScore or 0
    end
end

return Quest`,
        cppCode: `#include "Doriax.h"
using namespace doriax;

enum class GameState { MENU, PLAYING, PAUSED, GAMEOVER };

void saveHighScore(int score, int& highScore) {
    if (score <= highScore) return;
    highScore = score;
    Json data = { {"version", 1}, {"highScore", highScore} };
    std::string path = File::getUserDataPath() + "/doriax_quest.json";
    File::writeAtomic(path, data.dump(2));
}

void setupHud(Scene& scene, Button& playBtn) {
    Engine::setCanvasSize(1280, 720);
    Engine::setScalingMode(Scaling::FITHEIGHT);
    playBtn.setAnchorPreset(AnchorPreset::CENTER);
    playBtn.setLabel("Play Doriax Quest");
}`,
        rules: {
          en: [
            'Always include a "version" field inside save JSON so future patches migrate gracefully.',
            'Pause audio cleanly when the app goes into background on Android/iOS.',
            'Make Restart take 1 click / 1 keypress from Game Over — players love instant retries.',
          ],
          ml: [
            'Save JSON-ൽ എല്ലായ്‌പ്പോഴും "version" ഫീൽഡ് ചേർക്കുക.',
            'Android/iOS-ൽ app minimize ചെയ്യുമ്പോൾ audio pause ചെയ്യുക.',
            'Game Over-ൽ നിന്ന് 1 click-ൽ Restart ചെയ്യാൻ കഴിയണം.',
          ],
        },
        proTip: {
          label: {
            en: 'Lazy Dev Hack — Add Instant Retry (Key R)',
            ml: 'Lazy Dev Hack — R അമർത്തിയാൽ Instant Restart',
          },
          body: {
            en: 'Binding "R" to reload your current scene during testing AND leaving it in as a quick-retry shortcut saves hundreds of clicks and delights speedrunners.',
            ml: 'R കീ അമർത്തിയാൽ സീൻ പെട്ടെന്ന് reload ചെയ്യുന്നത് testing എളുപ്പമാക്കുകയും speedrunner കളിക്കാർക്ക് ഇഷ്ടമാവുകയും ചെയ്യും.',
          },
        },
        cheatSheet: [
          {
            id: 'cs-4-1-local',
            title: { en: 'Web / HTML5 localStorage Save', ml: 'Web / HTML5 localStorage Save' },
            lang: 'lua',
            code: `WebStorage.setItem("doriax_quest_high", Json.encode({ highScore = self.highScore }))
local saved = Json.decode(WebStorage.getItem("doriax_quest_high") or "{}")`,
          },
          {
            id: 'cs-4-1-mute',
            title: { en: '1-Line Audio Bus Mute Toggle', ml: 'ഒരു വരി Mute Toggle' },
            lang: 'lua',
            code: `self.muted = not self.muted
AudioSystem.setBusVolume("Master", self.muted and 0.0 or 1.0)`,
          },
        ],
        relatedApiIds: ['ui-widgets-controls', 'ui-layout-anchoring', 'audio-sfx-music', 'storage-save-json'],
      },
      {
        id: 'mc-4-2-build-export',
        chapterId: 'ch-4-doriax-quest',
        code: '4.2',
        title: {
          en: 'Build, Optimization & 1-Click Export',
          ml: 'Build, Optimization & 1-Click Export',
        },
        subtitle: {
          en: 'Ship Windows (.exe), Linux (.AppImage), Android (.apk) & Web/HTML5',
          ml: 'Windows (.exe), Linux (.AppImage), Android (.apk), Web/HTML5 എന്നിവയിലേക്ക് എക്സ്പോർട്ട്',
        },
        duration: '7 min',
        level: 'Pro Ship',
        enthinu: {
          en: 'The Doriax Export Pipeline packages the exact same project into a standalone Windows .exe, Linux .AppImage, Android .apk/.aab, iOS Xcode bundle, and browser-ready HTML5/WebAssembly build.',
          ml: 'ഒരേ പ്രോജക്റ്റ് തന്നെ Windows .exe, Linux .AppImage, Android .apk/.aab, iOS Xcode bundle, HTML5/WASM എന്നിവയിലേക്ക് മാറ്റാൻ Doriax Export Pipeline സഹായിക്കുന്നു.',
        },
        enthukond: {
          en: 'Games do not count until someone else can run them without installing an editor. Optimizing shadows, textures, and asset bundles keeps downloads tiny and frame rates silky smooth everywhere.',
          ml: 'മറ്റുള്ളവർക്ക് editor ഇല്ലാതെ തന്നെ കളിക്കാൻ കഴിയുമ്പോഴാണ് ഒരു ഗെയിം പൂർണ്ണമാകുന്നത്. Textures, shadows എന്നിവ optimize ചെയ്താൽ ചെറിയ ഫയൽ സൈസിലും മികച്ച വേഗത കിട്ടും.',
        },
        eppoUse: [
          {
            en: 'Sharing demos on itch.io (HTML5 + Windows + Linux) or publishing to Google Play (Android .apk/.aab).',
            ml: 'itch.io-യിൽ (HTML5 + Win + Linux) ഷെയർ ചെയ്യാനോ Google Play-യിൽ (.apk/.aab) പബ്ലിഷ് ചെയ്യാനോ.',
          },
        ],
        eppoAvoid: [
          {
            en: 'Do not ship unoptimized 4K PNG textures or uncompressed WAV music inside an HTML5/Android bundle.',
            ml: 'HTML5/Android build-ൽ വലിയ 4K PNG അല്ലെങ്കിൽ uncompressed WAV ഫയലുകൾ വെച്ച് ഫയൽ സൈസ് കൂട്ടരുത്.',
          },
        ],
        enganeSteps: {
          en: [
            'Run a quick pre-flight check: exact-case forward-slash asset paths, compressed OGG audio, and clearUnused() on scene switches.',
            'Auto-tune shadow map resolution by platform (1024 on Android/HTML5, 2048 on Windows/Linux).',
            'Open File -> Export in Doriax Editor, select target (.exe, .AppImage, .apk, or HTML5), set app icon & name.',
            'Click Build & Export — test the exported build on a clean folder or real phone before uploading!',
          ],
          ml: [
            'Asset path case, forward slash (/), compressed OGG audio, clearUnused() എന്നിവ ഉറപ്പാക്കുക.',
            'Android/HTML5-ൽ shadowMapSize 1024 ആയും Desktop-ൽ 2048 ആയും നൽകുക.',
            'Doriax Editor-ൽ File -> Export തുറന്ന് .exe / .AppImage / .apk / HTML5 തിരഞ്ഞെടുക്കുക.',
            'Build & Export ക്ലിക്ക് ചെയ്ത് upload ചെയ്യുന്നതിന് മുമ്പ് ഒരിക്കൽ നേരിട്ട് ടെസ്റ്റ് ചെയ്യുക!',
          ],
        },
        luaCode: `-- Auto-apply crisp platform quality presets at boot
local p = Engine.getPlatform()
local rs = self.scene:getRenderSystem()

if p == "android" or p == "ios" or p == "html5" then
    rs:setShadowMapSize(1024)
    rs:setAOEnabled(false)
else
    rs:setShadowMapSize(2048)
    rs:setAOEnabled(true)
end`,
        cppCode: `#include "Doriax.h"
using namespace doriax;

void applyPlatformPreset(Scene& scene) {
    const Platform p = Engine::getPlatform();
    auto& rs = scene.getRenderSystem();
    if (p == Platform::ANDROID || p == Platform::IOS || p == Platform::HTML5) {
        rs.setShadowMapSize(1024);
        rs.setAOEnabled(false);
    } else {
        rs.setShadowMapSize(2048);
        rs.setAOEnabled(true);
    }
}`,
        rules: {
          en: [
            'Linux, Android, iOS, and HTML5 are strictly case-sensitive — Player.png != player.png!',
            'On HTML5 exports, unlock/start audio after the first click or tap so browsers never mute your game.',
            'Keep a zipped backup of your Android signing keystore in a safe place for future updates.',
          ],
          ml: [
            'Linux, Android, iOS, HTML5 എന്നിവ case-sensitive ആണ് — Player.png != player.png!',
            'HTML5-ൽ ആദ്യ user click-ന് ശേഷമേ browser audio അനുവദിക്കൂ.',
            'ഭാവി update-കൾക്കായി Android signing keystore സുരക്ഷിതമായി backup ചെയ്യുക.',
          ],
        },
        proTip: {
          label: {
            en: 'Final Ship Hack — Ship Imperfect & Patch v1.0.1!',
            ml: 'Final Ship Hack — ആദ്യം Ship ചെയ്യൂ, പിന്നെ Update ചെയ്യാം!',
          },
          body: {
            en: 'Your first shipped game beats ten unfinished masterpieces sitting on your hard drive. Upload "Doriax Quest" to itch.io today, grab feedback, and celebrate finishing!',
            ml: 'കമ്പ്യൂട്ടറിൽ പൂർത്തിയാകാതെ കിടക്കുന്ന 10 വലിയ ഗെയിമുകളേക്കാൾ മികച്ചതാണ് പുറത്തിറക്കിയ നിങ്ങളുടെ ആദ്യ ഗെയിം. ഇന്ന് തന്നെ ship ചെയ്യൂ!',
          },
        },
        cheatSheet: [
          {
            id: 'cs-4-2-targets',
            title: { en: '1-Click Export Target Checklist', ml: '1-Click Export Checklist' },
            lang: 'shell',
            code: `Windows : Release .exe + DLL folder (or ZIP)
Linux   : Portable .AppImage (chmod +x)
Android : Signed .apk (test) / .aab (Play Store)
Web     : HTML5 / WASM bundle (gzip enabled)`,
          },
          {
            id: 'cs-4-2-mem',
            title: { en: 'Clean Scene VRAM Before Level Load', ml: 'ലെവൽ ലോഡിന് മുമ്പ് VRAM ക്ലീൻ ചെയ്യാൻ' },
            lang: 'lua',
            code: `AssetManager.clearUnused()
AssetManager.preload("assets/models/boss_arena.gltf")`,
          },
        ],
        relatedApiIds: ['export-multiplatform', 'storage-assets-runtime', 'lighting-shadows-basic', 'ao-clustered-lighting'],
      },
    ],
  },
];
