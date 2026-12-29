import { LessonEntry } from '../types/api';

export const BUILTIN_LESSONS: LessonEntry[] = [
  {
    id: 'lesson-ecs-fundamentals',
    order: 1,
    title: {
      en: 'ECS Architecture Fundamentals',
      ml: 'ECS ആർക്കിടെക്ചർ അടിസ്ഥാനങ്ങൾ',
    },
    subtitle: {
      en: 'Entities, Components, Systems & Data-Driven Design',
      ml: 'Entities, Components, Systems & Data-Driven Design',
    },
    level: 'Beginner',
    enthinu: {
      en: 'Doriax organizes every game object as a lightweight numeric Entity ID paired with pure-data Components (like Transform, MeshComponent, Body3D) processed by scene-scoped SubSystems.',
      ml: 'Doriax-ൽ എല്ലാ ഗെയിം ഒബ്‌ജക്റ്റുകളും ലളിതമായ Entity ID-യും, ഡാറ്റ മാത്രമുള്ള Components-ഉം (Transform, MeshComponent, Body3D), അവ പ്രോസസ്സ് ചെയ്യുന്ന SubSystems-ഉം ആയി വിഭജിച്ചിരിക്കുന്നു.',
    },
    enthukond: {
      en: 'Traditional deep OOP inheritance trees break down when a single object needs physics, UI, and audio behaviors together. ECS stores identical components contiguously in memory for fast CPU cache access and effortless composition.',
      ml: 'ഒരു ഒബ്‌ജക്റ്റിന് physics, UI, audio എന്നിവ ഒരുമിച്ച് വേണ്ടിവരുമ്പോൾ പരമ്പരാഗത OOP inheritance സങ്കീർണ്ണമാകും. ECS ഡാറ്റ memory-ൽ അടുക്കിവെച്ച് വേഗതയും വഴക്കവും നൽകുന്നു.',
    },
    eppoUse: [
      {
        en: 'Any scene with dozens or thousands of enemies, projectiles, pickups, or props.',
        ml: 'ധാരാളം ശത്രുക്കൾ, വെടിയുണ്ടകൾ, വസ്തുക്കൾ എന്നിവയുള്ള എല്ലാ സീനുകളിലും.',
      },
      {
        en: 'When sharing reusable gameplay traits (like Health or Interactable) across unrelated objects.',
        ml: 'വ്യത്യസ്ത ഒബ്‌ജക്റ്റുകൾക്ക് ഒരേ സ്വഭാവം (Health, Interactable പോലെയുള്ളവ) നൽകേണ്ടി വരുമ്പോൾ.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Tiny one-off math helpers or stateless utility functions — keep those as plain Lua tables or C++ functions.',
        ml: 'ലളിതമായ math/utility ഫംഗ്ഷനുകൾക്ക് ECS ആവശ്യമില്ല; സാധാരണ Lua/C++ ഫംഗ്ഷനുകൾ ഉപയോഗിക്കുക.',
      },
    ],
    enganeSteps: {
      en: [
        'Create an Entity inside the active Scene (or via Object wrappers like Mesh/Sprite).',
        'Attach data-only Components describing state (Transform, Health, Velocity).',
        'Process matching entities inside a scene-scoped SubSystem update loop.',
      ],
      ml: [
        'ആക്റ്റീവ് Scene-ൽ പുതിയ Entity സൃഷ്ടിക്കുക (അല്ലെങ്കിൽ Mesh/Sprite wrapper ഉപയോഗിക്കുക).',
        'Transform, Health തുടങ്ങിയ data-only Components അതിൽ ചേർക്കുക.',
        'SubSystem update ലൂപ്പിൽ ഇവയെ പ്രോസസ്സ് ചെയ്യുക.',
      ],
    },
    luaCode: `-- Compose an entity from pure data components
local enemy = self.scene:createEntity()
self.scene:addComponent(enemy, "Transform")
self.scene:addComponent(enemy, "Health", { current = 80, max = 80 })

if self.scene:hasComponent(enemy, "Health") then
    local hp = self.scene:getComponent(enemy, "Health")
    hp.current = hp.current - 20
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

struct Velocity { float vx = 0.0f, vy = 0.0f, vz = 0.0f; };

class MoveSystem : public SubSystem {
public:
    MoveSystem(Scene* s) : SubSystem(s) {
        signature.set(s->getComponentType<Transform>(), true);
        signature.set(s->getComponentType<Velocity>(), true);
    }
    void update(double dt) override {
        for (Entity e : entities) {
            auto& t = scene->getComponent<Transform>(e);
            auto& v = scene->getComponent<Velocity>(e);
            t.position += Vector3(v.vx, v.vy, v.vz) * (float)dt;
        }
    }
};`,
    parameters: [
      {
        name: 'Entity',
        type: 'unsigned',
        meaning: { en: 'Lightweight numeric registry key identifying an object.', ml: 'ഒരു ഒബ്‌ജക്റ്റിനെ തിരിച്ചറിയുന്ന ലളിതമായ ID.' },
      },
      {
        name: 'ComponentMask',
        type: 'bitset',
        meaning: { en: 'Signature bitmask telling a SubSystem which entities to track.', ml: 'ഏതെല്ലാം entities ട്രാക്ക് ചെയ്യണം എന്ന് SubSystem-നെ അറിയിക്കുന്ന bitmask.' },
      },
    ],
    rules: {
      en: [
        'Keep Components as plain data — never put rendering loops or scene pointers inside structs.',
        'Scope SubSystems to a Scene rather than storing mutable global arrays, so Play-mode resets stay clean.',
        'Always check hasComponent() before reading optional components.',
      ],
      ml: [
        'Components-ൽ ഡാറ്റ മാത്രം സൂക്ഷിക്കുക; വലിയ logic അതിനുള്ളിൽ എഴുതരുത്.',
        'Global singletons ഒഴിവാക്കി Scene-നകത്ത് SubSystems സൂക്ഷിക്കുക.',
        'Optional component-കൾ വായിക്കുന്നതിന് മുമ്പ് hasComponent() പരിശോധിക്കുക.',
      ],
    },
    relatedApiIds: ['entity-transform', 'custom-component-ecs', 'scene-system'],
  },
  {
    id: 'lesson-dual-scripting',
    order: 2,
    title: {
      en: 'Dual Scripting Rules (Lua vs C++)',
      ml: 'ഡ്യുവൽ സ്ക്രിപ്റ്റിംഗ് നിയമങ്ങൾ (Lua vs C++)',
    },
    subtitle: {
      en: 'When to pick Lua, when to pick C++, and lifecycle hooks',
      ml: 'എപ്പോൾ Lua, എപ്പോൾ C++, കൂടാതെ lifecycle hooks',
    },
    level: 'Beginner',
    enthinu: {
      en: 'Doriax exposes the same unified ECS API to both Lua (fast iteration via LuaBridge) and C++ (native compiled performance via Doriax.h), sharing standard init, update, and destroy lifecycle hooks.',
      ml: 'Doriax ഒരേ ECS API തന്നെ Lua-യിലും (വേഗത്തിലുള്ള എഡിറ്റിംഗ്) C++-ലും (ഉയർന്ന വേഗത) നൽകുന്നു. രണ്ടിലും init, update, destroy ഹുക്കുകളാണ് ഉപയോഗിക്കുന്നത്.',
    },
    enthukond: {
      en: 'You get rapid prototyping without recompiling for gameplay rules, UI, and cutscenes in Lua, while keeping heavy physics loops, procedural generation, and custom SubSystems blazing fast in C++.',
      ml: 'UI, gameplay rules എന്നിവ Lua-യിൽ compile ചെയ്യാതെ വേഗത്തിൽ മാറ്റാം; ഭാരിച്ച physics, procedural generation, custom systems എന്നിവ C++-ൽ ഉയർന്ന പ്രകടനത്തോടെ പ്രവർത്തിപ്പിക്കാം.',
    },
    eppoUse: [
      {
        en: 'Use Lua for UI menus, dialog logic, triggers, camera tweaks, and rapid prototyping.',
        ml: 'UI മെനുകൾ, dialog, triggers, വേഗത്തിലുള്ള പ്രോട്ടോടൈപ്പിംഗ് എന്നിവയ്ക്ക് Lua ഉപയോഗിക്കുക.',
      },
      {
        en: 'Use C++ for tight per-frame AI, thousands of particles, custom networking, or engine SubSystems.',
        ml: 'ഭാരമേറിയ AI, networking, custom SubSystems എന്നിവയ്ക്ക് C++ ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Avoid running nested O(n²) loops over thousands of entities inside Lua update(dt).',
        ml: 'ആയിരക്കണക്കിന് entities-ൽ വലിയ nested loop-ുകൾ Lua update(dt)-ൽ ഓടിക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Cache entity references and component handles inside init() instead of looking them up every frame.',
        'Multiply movement and timers by dt inside update(dt) for frame-rate independence.',
        'Disconnect callbacks and free manual resources inside destroy().',
      ],
      ml: [
        'Entity/component references init()-ൽ തന്നെ cache ചെയ്തു വെക്കുക.',
        'Frame-rate വ്യത്യാസമില്ലാതെ നീങ്ങാൻ update(dt)-ൽ dt ഗുണിക്കുക.',
        'Entity നീക്കം ചെയ്യുമ്പോൾ destroy()-ൽ listeners വൃത്തിയാക്കുക.',
      ],
    },
    luaCode: `-- Lua table script with standard lifecycle hooks
local PlayerHUD = {}

function PlayerHUD:init()
    self.elapsed = 0
end

function PlayerHUD:update(dt)
    self.elapsed = self.elapsed + dt
end

function PlayerHUD:destroy()
    self.elapsed = nil
end

return PlayerHUD`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Scene mainScene;

void onUpdate() {
    float dt = Engine::getDeltatime();
    // Native compiled per-frame logic
}

DORIAX_INIT void init() {
    Engine::setCanvasSize(1280, 720);
    Engine::setScene(&mainScene);
    Engine::setCallUpdate(onUpdate);
}`,
    parameters: [
      {
        name: 'dt',
        type: 'double',
        meaning: { en: 'Seconds elapsed since the previous frame.', ml: 'കഴിഞ്ഞ frame-ന് ശേഷമുള്ള സമയം (സെക്കൻഡിൽ).' },
      },
      {
        name: 'DORIAX_INIT',
        type: 'macro',
        meaning: { en: 'Required C++ startup entry-point marker replacing legacy macros.', ml: 'C++ startup entry point നിർവചിക്കുന്ന macro.' },
      },
    ],
    rules: {
      en: [
        'Keep game state deterministic inside fixedUpdate() when mixing Lua input with C++ physics.',
        'Never store Lua table references across scene reloads without clearing them in destroy().',
        'Use Doriax.h and namespace doriax — avoid deprecated Supernova names.',
      ],
      ml: [
        'Physics-നൊപ്പം ചേരുമ്പോൾ fixedUpdate() ഉപയോഗിക്കുക.',
        'Scene reload ചെയ്യുന്നതിന് മുമ്പ് പഴയ Lua references destroy()-ൽ നീക്കം ചെയ്യുക.',
        'പഴയ Supernova പേരുകൾ ഒഴിവാക്കി Doriax.h, namespace doriax ഉപയോഗിക്കുക.',
      ],
    },
    relatedApiIds: ['lifecycle-hooks', 'logic-graph', 'editor-plugin'],
  },
  {
    id: 'lesson-scene-hierarchy',
    order: 3,
    title: {
      en: 'Scene & 2D/3D Hierarchy',
      ml: 'സീൻ & 2D/3D ഹയറാർക്കി',
    },
    subtitle: {
      en: 'Transforms, parent-child rules, tilemaps, 2D skeletons & sprite sheets',
      ml: 'Transforms, parent-child rules, tilemaps, 2D skeletons & sprite sheets',
    },
    level: 'Beginner',
    enthinu: {
      en: 'Doriax unifies 2D and 3D worlds inside the same Transform hierarchy. Parent-child relationships let weapons follow hands, cameras follow vehicles, and UI panels anchor cleanly to screens.',
      ml: '2D, 3D ലോകങ്ങളെ ഒരേ Transform hierarchy-ലാണ് Doriax നിയന്ത്രിക്കുന്നത്. Parent-child വഴി ആയുധങ്ങൾ കൈകളോടും, ക്യാമറ വാഹനത്തോടും ചേർന്നു നീങ്ങുന്നു.',
    },
    enthukond: {
      en: 'Computing offsets manually every frame causes drifting rotations and jitter. Parenting lets the engine multiply local matrices once in native C++.',
      ml: 'ഓരോ frame-ലും സ്ഥാനം കൈകൊണ്ട് കണക്കുകൂട്ടുന്നത് പിശകിന് കാരണമാകും. Parent-child ഉപയോഗിച്ചാൽ engine തന്നെ അത് കൃത്യമായി കണക്കുകൂട്ടും.',
    },
    eppoUse: [
      {
        en: 'Attach accessories, lights, cameras, or hitboxes as children of animated characters or vehicles.',
        ml: 'ആയുധങ്ങൾ, ലൈറ്റുകൾ, ക്യാമറ, hitbox എന്നിവ കഥാപാത്രങ്ങളുടെ child ആക്കി ചേർക്കാൻ.',
      },
      {
        en: 'Combine packed Sprite Sheets and Tilemap layers for crisp, low-draw-call 2D worlds.',
        ml: 'കുറഞ്ഞ draw call-കളുള്ള 2D ലെവലുകൾക്ക് Sprite Sheet-ഉം Tilemap-ഉം ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Do not nest dynamic physics bodies under non-uniformly scaled parents — keep collider scale at (1, 1, 1).',
        ml: 'വ്യത്യസ്ത scale ഉള്ള parent-ന് കീഴിൽ physics body വയ്ക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Place world roots (Tilemap, Terrain, SkyBox) directly under the Scene.',
        'Pack loose PNG frames with 2 px padding inside Sprite Sheet Packer before creating Sprite animations.',
        'Use Skeleton2D with bone IK targets when 2D characters need smooth bending or ragdolls.',
      ],
      ml: [
        'Tilemap, Terrain, SkyBox എന്നിവ നേരിട്ട് Scene-ൽ ചേർക്കുക.',
        'PNG ഫ്രെയിമുകൾ Sprite Sheet Packer വഴി 2 px padding-ഓടെ atlas ആക്കുക.',
        'വഴക്കമുള്ള 2D കഥാപാത്രങ്ങൾക്ക് Skeleton2D ഉപയോഗിക്കുക.',
      ],
    },
    luaCode: `-- Parent a weapon sprite to a 2D character & paint a tilemap
local hero = Skeleton2D(self.scene)
hero:loadRig("characters/knight.d2skel")

local sword = Sprite(self.scene)
sword:setTexture("atlases/weapons_atlas.png")
sword:setPosition(28, -4, 0)
hero:addChild(sword)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Skeleton2D hero(&scene);
hero.loadRig("characters/knight.d2skel");

Sprite sword(&scene);
sword.setTexture("atlases/weapons_atlas.png");
sword.setPosition(28.0f, -4.0f, 0.0f);
hero.addChild(&sword);`,
    parameters: [
      {
        name: 'padding',
        type: 'int',
        meaning: { en: 'Atlas frame gap (2 px recommended) preventing UV bleed.', ml: 'UV bleed ഒഴിവാക്കാനുള്ള atlas padding.' },
      },
      {
        name: 'parent',
        type: 'Entity',
        meaning: { en: 'Parent node whose world matrix multiplies child transforms.', ml: 'Child-നെ നയിക്കുന്ന parent node.' },
      },
    ],
    rules: {
      en: [
        'Always rebuild tilemap colliders after mutating ground tiles at runtime.',
        'Keep parent hierarchy depth shallow (3–6 levels) for fast world-matrix updates.',
        'Use 2 px extrusion padding on sprite sheets to prevent seam lines when zooming cameras.',
      ],
      ml: [
        'Runtime-ൽ ടൈൽ മാറ്റിയാൽ rebuildColliders() വിളിക്കാൻ മറക്കരുത്.',
        'Hierarchy ആഴം പരമാവധി കുറച്ചു വെക്കുക (3–6 നിലകൾ).',
        'Sprite sheet-ൽ 2 px padding നിർബന്ധമായും നൽകുക.',
      ],
    },
    relatedApiIds: ['entity-transform', 'tilemap-editor', 'sprite-sheet-packer', 'skeleton-2d'],
  },
  {
    id: 'lesson-physics-characters',
    order: 4,
    title: {
      en: 'Physics & Characters',
      ml: 'ഫിസിക്സ് & ക്യാരക്ടേഴ്സ്',
    },
    subtitle: {
      en: 'Box2D (2D) vs Jolt (3D), Controllers, Ragdolls, IK & Cloth',
      ml: 'Box2D (2D) vs Jolt (3D), Controllers, Ragdolls, IK & Cloth',
    },
    level: 'Intermediate',
    enthinu: {
      en: 'Doriax pairs Box2D for deterministic 2D simulation with multi-threaded Jolt Physics for 3D rigid bodies, virtual character controllers, ragdolls, IK grounding, and XPBD cloth/soft bodies.',
      ml: '2D ഫിസിക്സിന് Box2D-യും 3D ഫിസിക്സിന് multi-threaded Jolt Physics-ഉം Doriax ഉപയോഗിക്കുന്നു. ഇതിൽ character controllers, ragdolls, IK, cloth എന്നിവ ഉൾപ്പെടുന്നു.',
    },
    enthukond: {
      en: 'Pushing a normal rigid body for a player character bounces awkwardly on stairs and slides off moving platforms. Dedicated CharacterControllers and IK give tight, predictable game feel.',
      ml: 'സാധാരണ rigid body ഉപയോഗിച്ച് player-നെ നീക്കിയാൽ പടികളിലും എലിവേറ്ററിലും തടസ്സങ്ങൾ ഉണ്ടാകും. CharacterController-ഉം IK-യും സുഗമമായ നിയന്ത്രണം നൽകുന്നു.',
    },
    eppoUse: [
      {
        en: 'Use CharacterController2D / 3D for playable avatars navigating slopes, stairs, and platforms.',
        ml: 'ചരിവുകളും പടികളും കയറുന്ന കളിക്കാരുടെ കഥാപാത്രങ്ങൾക്ക് CharacterController ഉപയോഗിക്കുക.',
      },
      {
        en: 'Use Ragdoll3D / Cloth sparingly on hero characters, capes, banners, and defeated enemies.',
        ml: 'മേലങ്കികൾ, കൊടികൾ, വീണുപോകുന്ന ശത്രുക്കൾ എന്നിവയ്ക്ക് Ragdoll3D / Cloth ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Never mix Box2D components with Jolt 3D components on the same entity.',
        ml: 'ഒരേ entity-യിൽ Box2D-യും Jolt 3D-യും ഒരുമിച്ച് ചേർക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Choose Body2D (Box2D) for 2D scenes or Body3D (Jolt) for 3D scenes.',
        'Configure maxSlopeAngle, maxStepHeight, and stickToFloor on CharacterController3D.',
        'Enable Ragdoll3D blendWeight smoothly on hit and drive foot placement via TwoBoneIK.',
      ],
      ml: [
        '2D-യ്ക്ക് Body2D (Box2D), 3D-യ്ക്ക് Body3D (Jolt) തിരഞ്ഞെടുക്കുക.',
        'CharacterController3D-ൽ maxSlopeAngle, maxStepHeight, stickToFloor സെറ്റ് ചെയ്യുക.',
        'ഇടി ഏൽക്കുമ്പോൾ Ragdoll3D ഓൺ ആക്കുകയും കാലുകൾ നിലത്തുറപ്പിക്കാൻ TwoBoneIK ഉപയോഗിക്കുകയും ചെയ്യുക.',
      ],
    },
    luaCode: `-- 3D controller + wind cloth setup
self.ctrl3d:setLinearVelocity(moveDir.x, self.vy, moveDir.z)
self.ctrl3d:update(dt)

local cloth = self.banner:getCloth()
cloth:setWind(math.sin(time) * 3.0, 0.2, 1.5)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

auto& cc = scene.getComponent<CharacterController3D>(player);
cc.maxSlopeAngle = 45.0f;
cc.maxStepHeight = 0.45f;
cc.stickToFloor = true;
cc.update(dt);

auto& rag = scene.getComponent<Ragdoll3D>(enemy);
rag.setBlendWeight(1.0f, 0.12f);`,
    parameters: [
      {
        name: 'motionQuality',
        type: 'MotionQuality',
        meaning: { en: 'Use LINEAR_CAST for fast projectiles to stop wall tunneling.', ml: 'വേഗത്തിലുള്ള ബുള്ളറ്റുകൾ ചുവരിലൂടെ പോകാതിരിക്കാൻ LINEAR_CAST.' },
      },
      {
        name: 'blendWeight',
        type: 'float',
        meaning: { en: 'Smooth mix from animation (0.0) to ragdoll physics (1.0).', ml: 'അനിമേഷൻ (0.0) മുതൽ റാഗ്ഡോൾ (1.0) വരെയുള്ള മിശ്രിതം.' },
      },
    ],
    rules: {
      en: [
        'Put all physics forces and impulse calls inside fixedUpdate(step) for determinism.',
        'Use simple primitives (box, sphere, capsule) instead of high-poly mesh colliders for dynamic objects.',
        'Keep cloth solverIterations at 4–8 to balance realism with frame budget.',
      ],
      ml: [
        'എല്ലാ physics impulse-കളും fixedUpdate(step)-ൽ മാത്രം വിളിക്കുക.',
        'Dynamic വസ്തുക്കൾക്ക് വലിയ mesh collider ഒഴിവാക്കി box/sphere/capsule ഉപയോഗിക്കുക.',
        'വേഗത നിലനിർത്താൻ cloth solverIterations 4 മുതൽ 8 വരെ വെക്കുക.',
      ],
    },
    relatedApiIds: ['body-2d-box2d', 'character-controller-2d', 'body-3d-jolt', 'character-controller-3d', 'ragdoll-3d', 'ik-solver', 'cloth-softbody'],
  },
  {
    id: 'lesson-graphs-shaders',
    order: 5,
    title: {
      en: 'Visual Graphs & Shaders',
      ml: 'വിഷ്വൽ ഗ്രാഫുകളും ഷേഡറുകളും',
    },
    subtitle: {
      en: 'Logic Graphs, Shader Graphs & GPU Compute Shaders',
      ml: 'Logic Graphs, Shader Graphs & GPU Compute Shaders',
    },
    level: 'Intermediate',
    enthinu: {
      en: 'Visual node editors let you author gameplay flows (.dlogic -> Lua/C++) and custom GPU shaders (.dshader -> GLSL), backed by raw ComputeShaders for massively parallel workloads.',
      ml: 'Node editor വഴി gameplay (.dlogic -> Lua/C++), GPU shaders (.dshader -> GLSL) എന്നിവ നിർമ്മിക്കാം. വലിയ കണക്കുകൂട്ടലുകൾക്ക് ComputeShader ഉപയോഗിക്കാം.',
    },
    enthukond: {
      en: 'Node graphs accelerate prototyping and artist collaboration while compiling down to clean, debuggable Lua/C++/GLSL source with zero hidden interpreter overhead.',
      ml: 'ആർട്ടിസ്റ്റുകൾക്കും പ്രോഗ്രാമർമാർക്കും ഒരുപോലെ വേഗത്തിൽ ജോലി ചെയ്യാം; compile ചെയ്യുമ്പോൾ ശുദ്ധമായ Lua/C++/GLSL കോഡ് തന്നെയാണ് ലഭിക്കുന്നത്.',
    },
    eppoUse: [
      {
        en: 'Use LogicGraph for doors, switches, enemy triggers, and level scripting.',
        ml: 'വാതിലുകൾ, സ്വിച്ചുകൾ, ചെറിയ trigger-കൾ എന്നിവയ്ക്ക് LogicGraph ഉപയോഗിക്കുക.',
      },
      {
        en: 'Use ShaderGraph for dissolve FX, water foam, stylized toon surfaces, and post-processing.',
        ml: 'Dissolve FX, water, toon surfaces, post-processing എന്നിവയ്ക്ക് ShaderGraph ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Do not cram complex inventory or networking state machines into one giant LogicGraph — split into Lua/C++ modules.',
        ml: 'വലിയ networking/inventory ലോജിക് ഒരൊറ്റ LogicGraph-ൽ നിറയ്ക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Build your node flow in a .dlogic or .dshader asset and expose runtime Parameters.',
        'Compile to Lua (iteration) or C++ (release speed).',
        'Animate ShaderGraph uniforms from scripts via setUniformFloat() / setUniformColor().',
      ],
      ml: [
        '.dlogic അല്ലെങ്കിൽ .dshader ഉണ്ടാക്കി runtime Parameters expose ചെയ്യുക.',
        'Lua അല്ലെങ്കിൽ C++ ആക്കി compile ചെയ്യുക.',
        'സ്ക്രിപ്റ്റിൽ നിന്ന് setUniformFloat() വഴി shader മാറ്റങ്ങൾ നൽകുക.',
      ],
    },
    luaCode: `-- Drive an exposed ShaderGraph uniform at runtime
local mat = self.mesh:getMaterial(0)
mat:setShader("shaders/dissolve.dshader")
mat:setUniformFloat("u_DissolveAmount", progress)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

ComputeShader cs("shaders/noise_gen.comp.glsl");
cs.bindStorageTexture(0, heightTexture);
cs.dispatch(64, 64, 1);`,
    parameters: [
      {
        name: 'domain',
        type: 'ShaderDomain',
        meaning: { en: 'Selects pipeline stage (Mesh PBR, Sprite, Sky, Water, UI, Post-Process).', ml: 'ഷേഡർ പ്രവർത്തിക്കുന്ന pipeline ഭാഗം.' },
      },
      {
        name: 'targetLang',
        type: '"lua" | "cpp"',
        meaning: { en: 'Output code language generated by LogicGraph.', ml: 'LogicGraph നിർമ്മിക്കേണ്ട ഭാഷ (Lua / C++).' },
      },
    ],
    rules: {
      en: [
        'Name exposed shader uniforms with a u_ prefix for consistency with Doriax GLSL output.',
        'Always place a memory barrier before sampling a ComputeShader output texture in a render pass.',
        'Commit generated LogicGraph source files so diffs remain easy to review.',
      ],
      ml: [
        'Shader uniform പേരുകൾക്ക് u_ എന്ന് തുടക്കത്തിൽ നൽകുക.',
        'ComputeShader ഔട്ട്പുട്ട് വായിക്കുന്നതിന് മുമ്പ് barrier ചേർക്കുക.',
        'Generate ചെയ്ത LogicGraph കോഡും version control-ൽ സൂക്ഷിക്കുക.',
      ],
    },
    relatedApiIds: ['logic-graph', 'shader-graph', 'compute-shader'],
  },
  {
    id: 'lesson-rendering-env',
    order: 6,
    title: {
      en: 'Rendering & Environment',
      ml: 'റെൻഡറിംഗും എൻവയോൺമെന്റും',
    },
    subtitle: {
      en: 'PBR Workflow, Ocean Waves, Volumetric Fog, HDR Skies & Clustered Lighting',
      ml: 'PBR, Ocean Waves, Volumetric Fog, HDR Skies & Clustered Lighting',
    },
    level: 'Advanced',
    enthinu: {
      en: 'Doriax v0.9 ships a modern PBR pipeline with metallic-roughness materials, GPU ocean surf, froxel volumetric fog light shafts, HDR skies (AgX/ACES), SSAO, and Clustered Forward+ lighting.',
      ml: 'PBR materials, GPU ocean surf, volumetric fog light shafts, AgX/ACES HDR skies, SSAO, Clustered Forward+ lighting എന്നിവ Doriax v0.9 റെൻഡറിംഗ് സിസ്റ്റത്തിലുണ്ട്.',
    },
    enthukond: {
      en: 'Clustered lighting lets outdoor scenes use dozens of torches, lamps, and explosions simultaneously without exploding fragment shader cost, while AgX tone mapping keeps bright skies natural.',
      ml: 'Clustered lighting ധാരാളം point/spot light-ുകൾ കുറഞ്ഞ ചെലവിൽ പ്രവർത്തിപ്പിക്കുന്നു; AgX tone mapping തിളക്കമുള്ള ആകാശത്തിന് സ്വാഭാവിക നിറം നൽകുന്നു.',
    },
    eppoUse: [
      {
        en: 'Enable Clustered Lighting whenever a scene has more than 8 dynamic point/spot lights.',
        ml: '8-ലധികം dynamic lights ഉള്ള സീനുകളിൽ Clustered Lighting ഓൺ ചെയ്യുക.',
      },
      {
        en: 'Pair HDR SkyBox + VolumetricFog anisotropy (0.55–0.75) for dramatic outdoor sunlight.',
        ml: 'മനോഹരമായ പ്രഭാത/സന്ധ്യാ വെളിച്ചത്തിന് HDR SkyBox-ഉം VolumetricFog-ഉം ചേർത്ത് ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Avoid enabling shadow casting on every point light — reserve shadows for key lights.',
        ml: 'എല്ലാ ചെറിയ ലൈറ്റുകൾക്കും shadow ഓൺ ആക്കരുത്; പ്രധാന ലൈറ്റുകൾക്ക് മാത്രം നൽകുക.',
      },
    ],
    enganeSteps: {
      en: [
        'Load an HDR environment map and switch scene tone mapping to AgX or ACES.',
        'Enable clustered lighting and subtle SSAO (intensity 0.6–0.9) on RenderSystem.',
        'Add Ocean and VolumetricFog, tuning foamThreshold and heightFalloff to fit your terrain.',
      ],
      ml: [
        'HDR environment map ലോഡ് ചെയ്ത് tone mapping AgX അല്ലെങ്കിൽ ACES ആക്കുക.',
        'RenderSystem-ൽ clustered lighting, SSAO എന്നിവ ഓൺ ചെയ്യുക.',
        'Ocean, VolumetricFog എന്നിവ ചേർത്ത് terrain-ന് അനുസരിച്ച് ക്രമീകരിക്കുക.',
      ],
    },
    luaCode: `-- Full v0.9 outdoor atmosphere setup
local rs = self.scene:getRenderSystem()
rs:setClusteredLighting(true)
rs:setAOEnabled(true)
self.scene:setToneMapping(ToneMapping.AGX)

local fog = self.scene:getFog()
fog:setVolumetricEnabled(true)
fog:setDensity(0.016)
fog:setAnisotropy(0.68)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

RenderSystem& rs = scene.getRenderSystem();
rs.setClusteredLighting(true);
rs.setAOEnabled(true);
scene.setToneMapping(ToneMapping::AGX);

Ocean ocean(&scene);
ocean.setWaveHeight(1.25f);`,
    parameters: [
      {
        name: 'toneMapping',
        type: 'ToneMapping',
        meaning: { en: 'ACES, AGX, or REINHARD curve converting HDR to display color.', ml: 'HDR നിറങ്ങളെ സ്ക്രീനിലേക്ക് മാറ്റുന്ന രീതി.' },
      },
      {
        name: 'anisotropy',
        type: 'float',
        meaning: { en: 'Controls how tightly volumetric light shafts hug the sun direction.', ml: 'Light shaft-ുകളുടെ തെളിച്ചവും വ്യാപ്തിയും.' },
      },
    ],
    rules: {
      en: [
        'Keep emissive values below 1.0 unless intentionally driving HDR bloom.',
        'Verify ocean height queries with sampleHeight(x, z) so floating props never detach from waves.',
        'Use lower SSAO radius on indoor rooms to avoid dark smears at ceiling edges.',
      ],
      ml: [
        'HDR bloom വേണ്ടാത്തിടത്ത് emissive 1.0-ന് താഴെ വെക്കുക.',
        'ബോട്ടുകളും മറ്റും പൊങ്ങിക്കിടക്കാൻ ocean:sampleHeight(x, z) ഉപയോഗിക്കുക.',
        'മുറികൾക്കുള്ളിൽ SSAO radius കുറച്ചു നൽകുക.',
      ],
    },
    relatedApiIds: ['pbr-material', 'ocean-waves', 'volumetric-fog', 'hdr-sky', 'ao-clustered-lighting'],
  },
  {
    id: 'lesson-multiplayer-tooling',
    order: 7,
    title: {
      en: 'Multiplayer & Tooling',
      ml: 'മൾട്ടിപ്ലെയറും ടൂളിംഗും',
    },
    subtitle: {
      en: 'Networking Basics, Editor Plugins, AI Assistant & MCP Server',
      ml: 'Networking Basics, Editor Plugins, AI Assistant & MCP Server',
    },
    level: 'Advanced',
    enthinu: {
      en: 'Doriax v0.9 includes built-in host/client networking with dedicated Linux server exports, dockable EditorPlugin extensions, and a local MCP Server bridging your scene directly to external coding tools.',
      ml: 'Host/client networking, dedicated Linux server export, EditorPlugin extensions, കൂടാതെ local MCP Server എന്നിവ Doriax v0.9 നൽകുന്നു.',
    },
    enthukond: {
      en: 'Having replication, RPCs, and editor automation built into the engine eliminates brittle third-party glue code and keeps tooling aligned with the ECS registry.',
      ml: 'Networking-ഉം editor automation-ഉം engine-ൽ തന്നെയുള്ളതിനാൽ അധിക third-party ലൈബ്രറികളുടെ ആവശ്യമില്ല.',
    },
    eppoUse: [
      {
        en: 'Use NetworkSystem RPCs (reliable = true) for discrete gameplay actions like firing, scoring, or match state.',
        ml: 'Shooting, scoring പോലുള്ള പ്രധാന ഇവന്റുകൾക്ക് reliable RPC ഉപയോഗിക്കുക.',
      },
      {
        en: 'Use MCPServer locally during development to inspect hierarchies, spawn light grids, and patch scripts.',
        ml: 'Development സമയത്ത് scene inspect ചെയ്യാനും automation-നും local MCPServer ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Never trust client-reported health or damage directly — always validate on the server.',
        ml: 'Client അയക്കുന്ന damage/health നേരിട്ട് വിശ്വസിക്കരുത്; server-ൽ പരിശോധിക്കുക.',
      },
      {
        en: 'Never bind MCPServer to 0.0.0.0 or expose port 9847 publicly.',
        ml: 'MCPServer ഒരിക്കലും പൊതു ഇന്റർനെറ്റിലേക്ക് തുറന്നിടരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Call startHost(7777) on your server or connect(host, 7777) on clients.',
        'Replicate transforms/state with unreliable ticks at 20–30 Hz and send actions with reliable RPCs.',
        'Add custom editor workflows under addons/ using EditorPlugin and register local MCP helpers.',
      ],
      ml: [
        'Server-ൽ startHost(7777), client-ൽ connect(host, 7777) വിളിക്കുക.',
        'Position updates unreliable ആയും പ്രധാന events reliable RPC ആയും അയക്കുക.',
        'addons/ ഫോൾഡറിൽ EditorPlugin-ഉം MCP helper-കളും ചേർക്കുക.',
      ],
    },
    luaCode: `-- Start host & send reliable RPC
local net = self.scene:getNetworkSystem()
net:startHost(7777)
net:sendRPC("onPlayerFire", { target = "server", reliable = true })`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

NetworkSystem& net = scene.getNetworkSystem();
net.startHost(7777);
net.registerRPC("onPlayerFire", [](PeerId sender, const NetPacket& pkt) {
    // Authoritative server check
});`,
    parameters: [
      {
        name: 'reliable',
        type: 'bool',
        meaning: { en: 'Use true for events, false for high-frequency position snapshots.', ml: 'Events-ന് true, position updates-ന് false.' },
      },
      {
        name: 'host',
        type: 'string',
        meaning: { en: 'Keep MCPServer bound strictly to "127.0.0.1".', ml: 'MCPServer എപ്പോഴും "127.0.0.1"-ൽ മാത്രം സൂക്ഷിക്കുക.' },
      },
    ],
    rules: {
      en: [
        'Keep MCPServer strictly loopback-only (127.0.0.1) during development.',
        'Validate every client RPC payload size and authority before mutating ECS state.',
        'Unregister custom EditorPlugin menus cleanly inside onUnload().',
      ],
      ml: [
        'MCPServer എപ്പോഴും 127.0.0.1-ൽ മാത്രം പ്രവർത്തിപ്പിക്കുക.',
        'എല്ലാ client RPC ഡാറ്റയും server-ൽ പരിശോധിക്കുക.',
        'EditorPlugin നീക്കുമ്പോൾ onUnload()-ൽ മെനു വൃത്തിയാക്കുക.',
      ],
    },
    relatedApiIds: ['multiplayer-session', 'editor-plugin', 'ai-mcp-server'],
  },
  {
    id: 'lesson-input-controls',
    order: 8,
    title: {
      en: 'Input Handling & Controls',
      ml: 'ഇൻപുട്ട് ഹാൻഡ്‌ലിംഗും കൺട്രോളുകളും',
    },
    subtitle: {
      en: 'Keyboard, mouse, touch, gamepad, delta-time movement & action mapping',
      ml: 'Keyboard, mouse, touch, gamepad, delta-time movement & action mapping',
    },
    level: 'Beginner',
    enthinu: {
      en: 'Doriax provides a unified Input polling and Action Mapping layer covering desktop keyboard/mouse, Android/iOS multi-touch pointers, and analog gamepad sticks and triggers.',
      ml: 'Desktop keyboard/mouse, Android/iOS multi-touch pointers, analog gamepad sticks എന്നിവയെല്ലാം ഒരേ രീതിയിൽ കൈകാര്യം ചെയ്യാനുള്ള Input & Action Mapping സിസ്റ്റം Doriax നൽകുന്നു.',
    },
    enthukond: {
      en: 'Hardcoding raw key checks directly inside gameplay scripts makes mobile and controller ports painful. Action mapping decouples player intent ("jump", "move_x") from hardware buttons and keeps controls responsive across every device.',
      ml: 'Raw key checks നേരിട്ട് gameplay കോഡിൽ എഴുതിയാൽ mobile/gamepad port ചെയ്യാൻ ബുദ്ധിമുട്ടാകും. Action mapping വഴി "jump", "move_x" പോലുള്ള പേരുകൾ എല്ലാ ഡിവൈസുകളിലും ഒരുപോലെ പ്രവർത്തിപ്പിക്കാം.',
    },
    eppoUse: [
      {
        en: 'Use isKeyPressed() / getGamepadAxis() for continuous movement, aiming, or throttle control.',
        ml: 'തുടർച്ചയായ ചലനങ്ങൾക്കും (നടത്തം, ഡ്രൈവിംഗ്, aiming) isKeyPressed() / getGamepadAxis() ഉപയോഗിക്കുക.',
      },
      {
        en: 'Use isKeyJustPressed() or Action Mapping whenever shipping across Desktop, Android, iOS, and HTML5.',
        ml: 'ചാട്ടം പോലുള്ള ഒറ്റത്തവണ action-കൾക്കും, Desktop/Android/iOS/HTML5 ക്രോസ്-പ്ലാറ്റ്‌ഫോം ഗെയിമുകൾക്കും Action Mapping ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Avoid binding core gameplay to single mouse right-click or hover-only states without a touch/gamepad alternative.',
        ml: 'Touch/gamepad പകരക്കാരില്ലാതെ mouse hover അല്ലെങ്കിൽ right-click മാത്രം ആശ്രയിച്ച് പ്രധാന ഗെയിംപ്ലേ ഉണ്ടാക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Register logical action names ("jump", "fire", "pause") once inside init().',
        'Multiply movement velocity by dt inside update(dt) so speed stays identical on 60 Hz and 144 Hz screens.',
        'Apply an analog deadzone (0.15–0.20) on gamepads and track mobile multi-touch fingers by pointer ID.',
      ],
      ml: [
        'init()-ൽ "jump", "fire", "pause" തുടങ്ങിയ action പേരുകൾ ഒരു തവണ രജിസ്റ്റർ ചെയ്യുക.',
        '60 Hz-ലും 144 Hz-ലും ഒരേ വേഗത കിട്ടാൻ update(dt)-ൽ dt കൊണ്ട് ഗുണിക്കുക.',
        'Gamepad-ൽ deadzone (0.15–0.20) നൽകുകയും, mobile multi-touch വിരലുകളെ pointer ID വഴി ട്രാക്ക് ചെയ്യുകയും ചെയ്യുക.',
      ],
    },
    luaCode: `-- Unified keyboard, gamepad & touch input with delta-time
Input.mapAction("jump", { keys = { Key.KEY_SPACE }, gamepadButtons = { 0 } })
Input.setAxisDeadzone(0.18)

function Player:update(dt)
    local move = Input.getGamepadAxis(0, 0)
    if Input.isKeyPressed(Key.KEY_D) then move = 1 end
    if Input.isKeyPressed(Key.KEY_A) then move = -1 end
    self.x = self.x + move * self.speed * dt

    if Input.isActionPressed("jump") then
        self:jump()
    end

    for i = 0, Input.getTouchCount() - 1 do
        local t = Input.getTouch(i)
        self:handleTouch(t.id, t.x, t.y)
    end
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Input::mapAction("jump", S_KEY_SPACE, S_GAMEPAD_BUTTON_A);
Input::setAxisDeadzone(0.18f);

float move = Input::getGamepadAxis(0, S_GAMEPAD_AXIS_LEFT_X);
if (Input::isKeyPressed(S_KEY_D)) move = 1.0f;
if (Input::isKeyPressed(S_KEY_A)) move = -1.0f;
playerX += move * speed * dt;

if (Input::isActionPressed("jump")) {
    playerJump();
}
for (int i = 0; i < Input::getTouchCount(); ++i) {
    TouchData t = Input::getTouch(i);
    handleTouch(t.id, t.position);
}`,
    parameters: [
      {
        name: 'deadzone',
        type: 'float',
        meaning: { en: 'Minimum analog stick deflection (0.15–0.20) ignoring idle drift.', ml: 'Idle drift ഒഴിവാക്കാൻ വേണ്ട കുറഞ്ഞ analog stick ചലനം (0.15–0.20).' },
      },
      {
        name: 'touchId',
        type: 'int',
        meaning: { en: 'Stable finger identifier for multi-touch controls on Android/iOS.', ml: 'Android/iOS multi-touch-ൽ ഓരോ വിരലിനെയും തിരിച്ചറിയുന്ന ID.' },
      },
      {
        name: 'dt',
        type: 'double',
        meaning: { en: 'Frame delta time keeping input movement frame-rate independent.', ml: 'Frame-rate വ്യത്യാസമില്ലാത്ത ചലനത്തിനുള്ള സമയം.' },
      },
    ],
    rules: {
      en: [
        'Use isKeyJustPressed() for jumping, firing semi-auto, and menu toggles to avoid repeated triggers every frame.',
        'Keep mobile touch targets large enough (minimum 44×44 logical units) and inside screen safe areas.',
        'Always poll movement multiplied by dt — never add fixed pixel offsets per frame.',
      ],
      ml: [
        'Jump, pause പോലുള്ള ഒറ്റത്തവണ action-കൾക്ക് isKeyJustPressed() മാത്രം ഉപയോഗിക്കുക.',
        'Mobile touch buttons കുറഞ്ഞത് 44×44 logical units വലിപ്പത്തിലും safe-area ഉള്ളിലും വയ്ക്കുക.',
        'എല്ലായ്‌പ്പോഴും movement വേഗതയെ dt കൊണ്ട് ഗുണിക്കുക.',
      ],
    },
    relatedApiIds: ['input-keyboard-mouse', 'input-touch-gamepad'],
  },
  {
    id: 'lesson-audio-spatial',
    order: 9,
    title: {
      en: 'Audio, Music & 3D Spatial Sound',
      ml: 'ഓഡിയോ, മ്യൂസിക് & 3D Spatial Sound',
    },
    subtitle: {
      en: 'SFX vs streaming music, mixer buses, attenuation & avoiding clipping',
      ml: 'SFX vs streaming music, mixer buses, attenuation & avoiding clipping',
    },
    level: 'Beginner',
    enthinu: {
      en: 'Powered by SoLoud, Doriax Audio handles low-latency sound effects (SFX), looping background music streams, mix buses (Master, Music, SFX, UI), and positional 3D spatial emitters.',
      ml: 'SoLoud ഉപയോഗിക്കുന്ന Doriax Audio വേഗത്തിലുള്ള SFX, background music streaming, mix buses (Master, Music, SFX, UI), കൂടാതെ 3D spatial audio എന്നിവ നൽകുന്നു.',
    },
    enthukond: {
      en: 'Uncompressed music eats RAM and stalls mobile devices, while unrouted sounds make volume sliders impossible. Mixing buses and streaming keep memory lean and audio balanced without harsh clipping.',
      ml: 'വലിയ music ഫയലുകൾ പൂർണ്ണമായി memory-ൽ കയറ്റിയാൽ RAM തീർന്നുപോകും. Mixer buses ഉപയോഗിച്ചാൽ settings volume slider-ുകൾ എളുപ്പത്തിൽ നിയന്ത്രിക്കാനും ശബ്ദം പൊട്ടുന്നത് (clipping) ഒഴിവാക്കാനും കഴിയും.',
    },
    eppoUse: [
      {
        en: 'Use short preloaded WAV/OGG clips on the "SFX" bus for footsteps, coins, impacts, and UI clicks.',
        ml: 'കാൽപ്പാടുകൾ, കോയിനുകൾ, UI ക്ലിക്കുകൾ എന്നിവയ്ക്ക് ചെറിയ WAV/OGG ഫയലുകൾ "SFX" bus-ൽ ഉപയോഗിക്കുക.',
      },
      {
        en: 'Use 3D spatial Audio with min/max distance on ambient world sources like campfires, waterfalls, or engines.',
        ml: 'തീക്കുണ്ഡം, വെള്ളച്ചാട്ടം, വാഹനങ്ങൾ എന്നിവയുടെ ശബ്ദത്തിന് min/max distance ഉള്ള 3D spatial Audio ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Avoid loading full 3–5 minute music tracks as uncompressed WAV or spawning dozens of overlapping identical SFX at once.',
        ml: 'നീണ്ട പാട്ടുകൾ വലിയ WAV ഫയലുകളായി ലോഡ് ചെയ്യരുത്; ഒരേ SFX ഒരേസമയം നിരവധി തവണ പ്ലേ ചെയ്ത് ശബ്ദം പൊട്ടിക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Route every Audio object to a named bus ("Music", "SFX", "UI") so settings menus adjust them cleanly.',
        'Enable setLooping(true) for OGG background music and vary SFX pitch slightly (0.94–1.06) to stay natural.',
        'For 3D scenes, call set3DEnabled(true) and tune setMinMaxDistance(min, max) to match world meters.',
      ],
      ml: [
        'ഓരോ Audio ഒബ്‌ജക്റ്റും "Music", "SFX", "UI" പോലുള്ള bus-ലേക്ക് ബന്ധിപ്പിക്കുക.',
        'Background music OGG ഫയലുകൾക്ക് setLooping(true) നൽകുകയും, ആവർത്തിക്കുന്ന SFX-ന് pitch ചെറുതായി മാറ്റുകയും ചെയ്യുക.',
        '3D സീനുകളിൽ set3DEnabled(true) ഓൺ ചെയ്ത് setMinMaxDistance(min, max) ക്രമീകരിക്കുക.',
      ],
    },
    luaCode: `-- Music bus loop + pitch-varied SFX + 3D emitter
local bgm = Audio(self.scene)
bgm:loadAudio("audio/theme.ogg")
bgm:setBus("Music")
bgm:setLooping(true)
bgm:setVolume(0.6)
bgm:play()

local fire = Audio(self.scene)
fire:loadAudio("audio/campfire.ogg")
fire:setBus("SFX")
fire:set3DEnabled(true)
fire:setMinMaxDistance(2.0, 20.0)
fire:setLooping(true)
fire:play()`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Audio bgm(&scene);
bgm.loadAudio("audio/theme.ogg");
bgm.setBus("Music");
bgm.setLooping(true);
bgm.setVolume(0.6f);
bgm.play();

AudioSystem::setBusVolume("SFX", 0.85f);

Audio fire(&scene);
fire.loadAudio("audio/campfire.ogg");
fire.set3DEnabled(true);
fire.setMinMaxDistance(2.0f, 20.0f);
fire.play();`,
    parameters: [
      {
        name: 'bus',
        type: 'string',
        meaning: { en: 'Mixer group ("Master", "Music", "SFX", "UI") driving player volume controls.', ml: 'Settings volume slider-ുമായി ബന്ധിപ്പിക്കുന്ന mixer group.' },
      },
      {
        name: 'volume',
        type: 'float',
        meaning: { en: 'Linear gain from 0.0 (mute) to 1.0 (full); keep <= 1.0 to avoid clipping.', ml: 'ശബ്ദ തീവ്രത (0.0 മുതൽ 1.0 വരെ; 1.0-ന് മുകളിൽ ഒഴിവാക്കുക).' },
      },
      {
        name: 'minDistance / maxDistance',
        type: 'float',
        meaning: { en: 'Meters defining full volume zone and silent falloff edge for 3D audio.', ml: '3D audio പൂർണ്ണമായും കേൾക്കുന്നതും അവസാനിക്കുന്നതുമായ ദൂരം.' },
      },
    ],
    rules: {
      en: [
        'Keep SFX volumes around 0.6–0.85 so overlapping impacts never clip the Master bus.',
        'Preload frequently used SFX during scene setup to prevent lag spikes on the first hit or jump.',
        'On HTML5 exports, trigger or resume audio only after the first user click or tap.',
      ],
      ml: [
        'ഒരേസമയം പല ശബ്ദങ്ങൾ വരുമ്പോൾ clipping ഒഴിവാക്കാൻ SFX volume 0.6–0.85 ആയി സൂക്ഷിക്കുക.',
        'ആദ്യ ഉപയോഗത്തിലെ lag ഒഴിവാക്കാൻ പ്രധാന SFX സീൻ തുടക്കത്തിൽ തന്നെ preload ചെയ്യുക.',
        'HTML5-ൽ ആദ്യ user click/tap-ന് ശേഷം മാത്രമേ browser audio അനുവദിക്കൂ.',
      ],
    },
    relatedApiIds: ['audio-sfx-music', 'audio-spatial-3d'],
  },
  {
    id: 'lesson-ui-responsive',
    order: 10,
    title: {
      en: 'UI / GUI & Responsive Layouts',
      ml: 'UI / GUI & റെസ്പോൺസീവ് ലേഔട്ടുകൾ',
    },
    subtitle: {
      en: 'Anchors, aspect ratios, menus, HUDs & phone vs desktop scaling',
      ml: 'Anchors, aspect ratios, menus, HUDs & phone vs desktop scaling',
    },
    level: 'Intermediate',
    enthinu: {
      en: 'Doriax retained-mode UI widgets (Button, Text, Panel, ProgressBar, TextEdit) pair with AnchorPresets and Canvas Scaling modes to build menus and HUDs that adapt from ultrawide monitors to narrow phones.',
      ml: 'Button, Text, Panel, ProgressBar, TextEdit എന്നീ UI widget-കളും AnchorPreset, Scaling modes-ഉം ചേർന്ന് ultrawide മോണിറ്റർ മുതൽ ചെറിയ ഫോണുകൾ വരെ കൃത്യമായി നിൽക്കുന്ന HUD/മെനുകൾ നിർമ്മിക്കാം.',
    },
    enthukond: {
      en: 'Placing buttons at fixed raw pixel coordinates causes them to vanish off-screen on mobile phones or drift into the center on 4K displays. Anchoring and virtual reference scaling guarantee predictable alignment everywhere.',
      ml: 'Fixed pixel coordinates നൽകിയാൽ ഫോണുകളിൽ ബട്ടണുകൾ സ്ക്രീനിന് പുറത്തുപോകും. Anchor-ഉം virtual scaling-ഉം ഉപയോഗിച്ചാൽ എല്ലാ സ്ക്രീൻ വലിപ്പത്തിലും UI കൃത്യമായ സ്ഥാനത്തുനിൽക്കും.',
    },
    eppoUse: [
      {
        en: 'Use corner anchors (TOP_LEFT, TOP_RIGHT, BOTTOM_CENTER) for health bars, minimaps, and dialogue panels.',
        ml: 'Health bar, minimap, dialogue box എന്നിവയ്ക്ക് corner anchor-ുകൾ (TOP_LEFT, TOP_RIGHT, BOTTOM_CENTER) ഉപയോഗിക്കുക.',
      },
      {
        en: 'Use a virtual reference resolution (e.g. 1280×720) with FITHEIGHT or FITWIDTH scaling for multi-platform games.',
        ml: 'മൾട്ടി-പ്ലാറ്റ്‌ഫോം ഗെയിമുകൾക്ക് 1280×720 പോലൊരു reference resolution-ഉം FITHEIGHT/FITWIDTH-ഉം നൽകുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Never assume a single 16:9 ratio or leave clickable mobile buttons right underneath camera notches and gesture bars.',
        ml: 'എല്ലാ സ്ക്രീനും 16:9 ആണെന്ന് കരുതരുത്; camera notch അല്ലെങ്കിൽ gesture bar-ന് താഴെ ബട്ടണുകൾ വയ്ക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Configure Engine canvas reference size and scaling mode (FITHEIGHT/FITWIDTH) at startup.',
        'Attach panels to AnchorPreset edges and add comfortable margins (16+ units) away from safe-area borders.',
        'Load custom TTF/OTF fonts (including fallback glyphs if displaying Malayalam/Unicode text) and bind widget callbacks.',
      ],
      ml: [
        'ആരംഭത്തിൽ തന്നെ reference canvas size-ഉം scaling mode-ഉം (FITHEIGHT/FITWIDTH) സെറ്റ് ചെയ്യുക.',
        'Panel-ുകൾ AnchorPreset-ൽ ഉറപ്പിച്ച് safe-area border-ൽ നിന്ന് 16+ margin നൽകുക.',
        'TTF/OTF ഫോണ്ട് ലോഡ് ചെയ്ത് (മലയാളത്തിന് fallback glyph ഉൾപ്പെടെ) onClick/onTextChanged callbacks ചേർക്കുക.',
      ],
    },
    luaCode: `-- Responsive top-left HUD with anchored panel & health bar
Engine.setScalingMode(Scaling.FITHEIGHT)

local hud = Panel(self.scene)
hud:setAnchorPreset(AnchorPreset.TOP_LEFT)
hud:setMargins(16, 16, 0, 0)

local hpBar = ProgressBar(self.scene)
hpBar:setSize(220, 20)
hpBar:setValue(0.85)
hud:addChild(hpBar)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Engine::setCanvasSize(1280, 720);
Engine::setScalingMode(Scaling::FITHEIGHT);

Panel hud(&scene);
hud.setAnchorPreset(AnchorPreset::TOP_LEFT);
hud.setMargins(16, 16, 0, 0);

Button playBtn(&scene);
playBtn.setLabel("Start");
playBtn.setFont("fonts/ui_medium.ttf");
playBtn.setSize(160, 48);
playBtn.onClick = []() { startGame(); };`,
    parameters: [
      {
        name: 'anchorPreset',
        type: 'AnchorPreset',
        meaning: { en: 'Viewport attachment point (TOP_LEFT, CENTER, BOTTOM_RIGHT, STRETCH_ALL).', ml: 'സ്ക്രീനിൽ UI ഉറപ്പിക്കേണ്ട ഭാഗം.' },
      },
      {
        name: 'scalingMode',
        type: 'Scaling',
        meaning: { en: 'FITHEIGHT, FITWIDTH, or STRETCH policy for different aspect ratios.', ml: 'വ്യത്യസ്ത screen aspect ratio-കളിൽ UI സ്കെയിൽ ചെയ്യുന്ന രീതി.' },
      },
      {
        name: 'font',
        type: 'string',
        meaning: { en: 'TTF/OTF font asset path matching your supported scripts.', ml: 'TTF/OTF ഫോണ്ട് ഫയലിന്റെ path.' },
      },
    ],
    rules: {
      en: [
        'Test every HUD screen in both 16:9 desktop and narrow mobile aspect ratios (e.g. 9:19.5) before shipping.',
        'Respect SafeArea margins on Android/iOS so notches never cover health bars or pause buttons.',
        'Keep button hitboxes generous on touch devices and keep font sizes readable without zooming.',
      ],
      ml: [
        'Desktop (16:9), narrow mobile സ്ക്രീനുകൾ എന്നിവയിൽ UI നിർബന്ധമായും പരിശോധിച്ച് ഉറപ്പിക്കുക.',
        'Android/iOS notch-കൾ മറയ്ക്കാതിരിക്കാൻ SafeArea margin പാലിക്കുക.',
        'Touch ഡിവൈസുകളിൽ ബട്ടണുകൾക്ക് ആവശ്യത്തിന് വലിപ്പവും വ്യക്തമായ ഫോണ്ട് സൈസും നൽകുക.',
      ],
    },
    relatedApiIds: ['ui-widgets-controls', 'ui-layout-anchoring'],
  },
  {
    id: 'lesson-save-assets',
    order: 11,
    title: {
      en: 'Save/Load, JSON & Asset Management',
      ml: 'Save/Load, JSON & അസെറ്റ് മാനേജ്‌മെന്റ്',
    },
    subtitle: {
      en: 'Safe user save paths, JSON versioning, atomic writes & dynamic asset pools',
      ml: 'Safe user save paths, JSON versioning, atomic writes & dynamic asset pools',
    },
    level: 'Intermediate',
    enthinu: {
      en: 'Doriax pairs cross-platform writable user storage (File.getUserDataPath()) and JSON serialization with AssetManager caching so games persist settings/scores safely and manage memory across levels.',
      ml: 'ഗെയിം settings, high scores, level progress എന്നിവ സുരക്ഷിതമായി സൂക്ഷിക്കാൻ File.getUserDataPath(), JSON serialization, കൂടാതെ memory നിയന്ത്രിക്കാൻ AssetManager എന്നിവ Doriax നൽകുന്നു.',
    },
    enthukond: {
      en: 'Writing directly inside the game install directory fails on Android, iOS, macOS, and HTML5 because bundled assets are read-only. Atomic JSON writes and AssetManager unloading prevent corrupted saves and mobile out-of-memory crashes.',
      ml: 'Android, iOS, macOS, HTML5 എന്നിവയിൽ game install folder read-only ആണ്. Atomic JSON write വഴി crash ആയാലും save file നഷ്ടപ്പെടാതിരിക്കാം; AssetManager.clearUnused() വഴി mobile memory ലാഭിക്കാം.',
    },
    eppoUse: [
      {
        en: 'Use File.writeAtomic() with versioned JSON for player progress, settings, keybinds, and high scores.',
        ml: 'Player progress, settings, high scores എന്നിവയ്ക്ക് version നമ്പറുള്ള JSON-ഉം File.writeAtomic()-ഉം ഉപയോഗിക്കുക.',
      },
      {
        en: 'Use AssetManager.preload() during loading screens and clearUnused() during scene transitions.',
        ml: 'Loading screen-ൽ AssetManager.preload()-ഉം, സീൻ മാറുമ്പോൾ clearUnused()-ഉം ഉപയോഗിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Never save files beside executables or assets/, and never use Windows backslashes (\\) in asset paths.',
        ml: 'assets/ ഫോൾഡറിനുള്ളിലോ executable-നരികിലോ save ഫയൽ എഴുതരുത്; Windows backslash (\\) path-ൽ ഉപയോഗിക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Build save paths exclusively from File.getUserDataPath() + "/save.json" (auto-maps to IndexedDB on HTML5).',
        'Include a schema "version" field inside every JSON save file so future patches can migrate old saves cleanly.',
        'Preload heavy boss meshes/textures upfront and call AssetManager.clearUnused() when leaving large scenes.',
      ],
      ml: [
        'Save path എല്ലായ്‌പ്പോഴും File.getUserDataPath() + "/save.json" ആയി നിർമ്മിക്കുക.',
        'ഭാവി അപ്‌ഡേറ്റുകൾക്കായി JSON ഡാറ്റയിൽ "version" ഫീൽഡ് നിർബന്ധമായും ഉൾപ്പെടുത്തുക.',
        'വലിയ level assets loading screen-ൽ preload ചെയ്ത്, സീൻ വിടുമ്പോൾ clearUnused() വിളിക്കുക.',
      ],
    },
    luaCode: `-- Atomic versioned JSON save + scene asset cleanup
local savePath = File.getUserDataPath() .. "/save.json"
local jsonText = Json.encode({
    version = 1,
    level = self.level,
    highScore = self.highScore,
    sfxVolume = 0.8
})
File.writeAtomic(savePath, jsonText)

if File.exists(savePath) then
    local loaded = Json.decode(File.readText(savePath))
    self.level = loaded.level or 1
end

AssetManager.clearUnused()
AssetManager.preload("models/arena.gltf")`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

std::string path = File::getUserDataPath() + "/save.json";
Json save = {
    {"version", 1},
    {"level", currentLevel},
    {"highScore", highScore}
};
File::writeAtomic(path, save.dump(2));

AssetManager::clearUnused();
AssetManager::preload("models/arena.gltf");`,
    parameters: [
      {
        name: 'path',
        type: 'string',
        meaning: { en: 'Writable location returned by getUserDataPath() across desktop, mobile & web.', ml: 'എല്ലാ പ്ലാറ്റ്‌ഫോമിലും സുരക്ഷിതമായി എഴുതാൻ കഴിയുന്ന user data path.' },
      },
      {
        name: 'version',
        type: 'int',
        meaning: { en: 'JSON schema version number enabling backward-compatible migrations.', ml: 'ഭാവി save migration-നുള്ള version നമ്പർ.' },
      },
      {
        name: 'assetPath',
        type: 'string',
        meaning: { en: 'Forward-slash case-sensitive path inside the project assets directory.', ml: 'assets ഫോൾഡറിനുള്ളിലെ forward-slash path.' },
      },
    ],
    rules: {
      en: [
        'Always write via writeAtomic() so a power cut or crash never leaves a half-written, corrupted save file.',
        'Check File.exists() and supply safe fallback defaults for missing JSON fields when loading.',
        'Use exact-case forward-slash (/) asset paths everywhere so Linux, Android, iOS, and HTML5 builds never break.',
      ],
      ml: [
        'Save file corrupt ആകാതിരിക്കാൻ writeAtomic() മാത്രം ഉപയോഗിക്കുക.',
        'ലോഡ് ചെയ്യുമ്പോൾ File.exists() പരിശോധിക്കുകയും missing ഫീൽഡുകൾക്ക് default value നൽകുകയും ചെയ്യുക.',
        'Linux, Android, iOS, HTML5 build-ുകൾക്കായി കൃത്യമായ case-ഉം forward slash (/) ഉം മാത്രം ഉപയോഗിക്കുക.',
      ],
    },
    relatedApiIds: ['storage-save-json', 'storage-assets-runtime'],
  },
  {
    id: 'lesson-camera-export',
    order: 12,
    title: {
      en: 'Camera Systems & Multi-Platform Export',
      ml: 'ക്യാമറ സിസ്റ്റങ്ങളും മൾട്ടി-പ്ലാറ്റ്‌ഫോം എക്സ്പോർട്ടും',
    },
    subtitle: {
      en: 'Smooth follow/shake, basic lighting & shipping to Win, Linux, macOS, Android, iOS & HTML5',
      ml: 'Smooth follow/shake, lighting & Win, Linux, macOS, Android, iOS, HTML5 export',
    },
    level: 'Advanced',
    enthinu: {
      en: 'Doriax unifies 2D/3D Camera control, core Directional/Point/Spot lighting with shadows, and one-project export pipelines targeting Windows, Linux, macOS, Android, iOS, and HTML5 (WebAssembly).',
      ml: '2D/3D Camera control, Directional/Point/Spot lighting, കൂടാതെ Windows, Linux, macOS, Android, iOS, HTML5 (WebAssembly) എന്നിവയിലേക്കുള്ള ഒറ്റ export pipeline Doriax നൽകുന്നു.',
    },
    enthukond: {
      en: 'A stiff camera ruins game feel even with great physics, and unoptimized shadows or platform mismatches tank frame rates on mobile and browser exports. Tuning camera smoothing and platform presets lets one codebase ship everywhere.',
      ml: 'കൃത്യമായ smoothing ഇല്ലാത്ത ക്യാമറ ഗെയിം ഫീൽ നശിപ്പിക്കും; വലിയ shadow map-ുകൾ മൊബൈലിലും വെബ്ബിലും lag ഉണ്ടാക്കും. Camera tuning-ഉം platform presets-ഉം വഴി ഒരേ കോഡ് എല്ലായിടത്തും വേഗത്തിൽ ഓടിക്കാം.',
    },
    eppoUse: [
      {
        en: 'Use exponential lerp follow (1 - exp(-speed * dt)) and short decaying shake for polished 2D/3D cameras.',
        ml: 'സുഗമമായ camera follow-വിന് exponential lerp-ഉം impacts-ന് ചെറിയ shake-ഉം ഉപയോഗിക്കുക.',
      },
      {
        en: 'Branch quality defaults via Engine.getPlatform() (e.g. 1024 shadow maps on Android/iOS/HTML5, 2048 on desktop).',
        ml: 'Android/iOS/HTML5-ൽ shadowMapSize 1024 ആയും desktop-ൽ 2048 ആയും Engine.getPlatform() വഴി ക്രമീകരിക്കുക.',
      },
    ],
    eppoAvoid: [
      {
        en: 'Never set nearClip close to 0.001 on 3D cameras (causes Z-fighting) and never turn on shadows for every small point light.',
        ml: '3D camera nearClip 0.001 പോലെ വളരെ ചെറുതാക്കരുത് (Z-fighting ഉണ്ടാകും); എല്ലാ ചെറിയ ലൈറ്റുകൾക്കും shadow ഓൺ ആക്കരുത്.',
      },
    ],
    enganeSteps: {
      en: [
        'Configure perspective FOV (55–70°), aspect ratio via Engine.getAspectRatio(), and nearClip >= 0.1.',
        'Place one primary Directional sun light with shadows and keep secondary fill lights unshadowed.',
        'Before exporting: check case-sensitive asset paths, Android/iOS icons & signing keys, macOS permissions, Linux server mode if multiplayer, and HTML5 bundle size.',
      ],
      ml: [
        '3D perspective camera-യിൽ FOV (55–70°), Engine.getAspectRatio(), nearClip >= 0.1 എന്നിവ നൽകുക.',
        'പ്രധാന Directional light-ന് മാത്രം shadow ഓൺ ചെയ്യുക.',
        'Export-ന് മുമ്പ് asset path case, Android/iOS signing & safe-area, macOS/Linux permissions, HTML5 bundle size എന്നിവ പരിശോധിക്കുക.',
      ],
    },
    luaCode: `-- Smooth camera follow + platform-aware shadow quality
local alpha = 1.0 - math.exp(-7.0 * dt)
local cur = self.cam:getPosition()
local goal = self.player:getPosition()
self.cam:setPosition(
    cur.x + (goal.x - cur.x) * alpha,
    cur.y + (goal.y + 3.0 - cur.y) * alpha,
    cur.z + (goal.z + 10.0 - cur.z) * alpha
)
self.cam:lookAt(goal.x, goal.y + 1.2, goal.z)

local p = Engine.getPlatform()
if p == "android" or p == "ios" or p == "html5" then
    self.scene:getRenderSystem():setShadowMapSize(1024)
else
    self.scene:getRenderSystem():setShadowMapSize(2048)
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Camera cam(&scene);
cam.setPerspective(60.0f, Engine::getAspectRatio(), 0.1f, 300.0f);
scene.setCamera(&cam);

Light sun(&scene);
sun.setType(LightType::DIRECTIONAL);
sun.setShadows(true);

const Platform p = Engine::getPlatform();
if (p == Platform::ANDROID || p == Platform::IOS || p == Platform::HTML5) {
    scene.getRenderSystem().setShadowMapSize(1024);
} else {
    scene.getRenderSystem().setShadowMapSize(2048);
}`,
    parameters: [
      {
        name: 'nearClip / farClip',
        type: 'float',
        meaning: { en: '3D depth bounds; keep nearClip >= 0.1 to preserve Z-buffer precision.', ml: 'Z-fighting ഒഴിവാക്കാൻ nearClip >= 0.1 ആയി സൂക്ഷിക്കുക.' },
      },
      {
        name: 'platform',
        type: 'Platform',
        meaning: { en: 'WINDOWS, LINUX, MACOS, ANDROID, IOS, or HTML5 runtime target.', ml: 'WINDOWS, LINUX, MACOS, ANDROID, IOS, അല്ലെങ്കിൽ HTML5.' },
      },
      {
        name: 'shadowMapSize',
        type: 'int',
        meaning: { en: 'Shadow texture resolution (2048 desktop, 1024 mobile/HTML5).', ml: 'Shadow map റെസല്യൂഷൻ (desktop 2048, mobile/web 1024).' },
      },
    ],
    rules: {
      en: [
        'Use exact-case forward-slash asset paths — Linux, Android, iOS, and HTML5 filesystems are strictly case-sensitive.',
        'Keep HTML5 initial asset packs small, compress textures/OGG audio, and handle browser audio unlock on first click.',
        'Test Android/iOS APK/AAB & Xcode builds on real devices for touch safe-areas, thermal throttling, and signing setup.',
      ],
      ml: [
        'Linux, Android, iOS, HTML5 എന്നിവ case-sensitive ആയതിനാൽ കൃത്യമായ forward-slash path ഉപയോഗിക്കുക.',
        'HTML5 bundle ചെറുതാക്കി വയ്ക്കുക; compressed textures/OGG ഉപയോഗിച്ച് ആദ്യ user click-ൽ audio unlock ചെയ്യുക.',
        'Android/iOS builds യഥാർത്ഥ ഫോണുകളിൽ safe-area, signing, frame-rate എന്നിവയ്ക്കായി പരിശോധിക്കുക.',
      ],
    },
    relatedApiIds: ['camera-follow-shake', 'lighting-shadows-basic', 'export-multiplatform'],
  },
];
