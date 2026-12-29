import { ApiEntry } from '../types/api';

export const ENTRIES_PART_1: ApiEntry[] = [
  {
    id: 'entity-transform',
    name: 'Entity & Transform',
    signature: 'Object / Entity + Transform component',
    kind: 'component',
    category: 'core-ecs',
    header: 'Doriax.h',
    source: 'builtin',
    whatItIs: {
      en: 'An Entity is a lightweight unsigned ID inside a Scene registry. Attaching a Transform component gives it spatial position, quaternion rotation, scale, and parent-child hierarchy, wrapped cleanly by Object helpers in both Lua and C++.',
      ml: 'ഒരു Scene registry-യിലെ ലഘുവായ unsigned ID ആണ് Entity. Transform component ചേർക്കുമ്പോൾ position, quaternion rotation, scale, parent-child hierarchy എന്നിവ ലഭിക്കും. Lua-യിലും C++-ലും Object wrapper വഴി ഇത് എളുപ്പത്തിൽ ഉപയോഗിക്കാം.',
    },
    includedItems: ['Entity ID', 'Transform', 'setPosition()', 'setRotation()', 'setScale()', 'addChild()'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene', 'UI'],
    whereNote: {
      en: 'Required by every visible mesh, sprite, camera, light, and physics body placed in a scene.',
      ml: 'ഒരു സീനിൽ കാണുന്ന എല്ലാ mesh, sprite, camera, light, physics body എന്നിവയ്ക്കും ഇത് നിർബന്ധമാണ്.',
    },
    howToUse: {
      en: [
        'Create a new entity through a Scene or Object wrapper (Mesh, Sprite, Camera).',
        'Set initial position, rotation, and scale via the Transform methods.',
        'Attach child entities using addChild() to inherit local transforms automatically.',
      ],
      ml: [
        'Scene അല്ലെങ്കിൽ Object wrapper (Mesh, Sprite, Camera) വഴി പുതിയ entity സൃഷ്ടിക്കുക.',
        'Transform രീതികൾ ഉപയോഗിച്ച് position, rotation, scale എന്നിവ സെറ്റ് ചെയ്യുക.',
        'Parent-നൊപ്പം നീങ്ങുന്നതിന് addChild() ഉപയോഗിച്ച് child entities ചേർക്കുക.',
      ],
    },
    luaCode: `-- Move an entity and attach a child marker in Lua
local Mover = {}

function Mover:init()
    self.speed = 3.5
    self.entity:setPosition(0, 1.5, 0)
    self.entity:setScale(1, 1, 1)
    self.child = self.scene:createEntity()
    self.child:setPosition(0, 2.0, 0)
    self.entity:addChild(self.child)
end

function Mover:update(dt)
    local pos = self.entity:getPosition()
    self.entity:setPosition(pos.x + self.speed * dt, pos.y, pos.z)
end

return Mover`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Scene scene;
Object player(&scene);
Object marker(&scene);

DORIAX_INIT void init() {
    player.setPosition(0.0f, 1.5f, 0.0f);
    player.setScale(1.0f, 1.0f, 1.0f);

    marker.setPosition(0.0f, 2.0f, 0.0f);
    player.addChild(&marker);

    Engine::setScene(&scene);
}`,
    parameters: [
      {
        name: 'position',
        type: 'Vector3',
        defaultValue: '(0, 0, 0)',
        meaning: {
          en: 'World or local-space coordinates relative to the parent entity.',
          ml: 'Parent entity-യുമായി താരതമ്യം ചെയ്തുള്ള local/world സ്ഥാനം.',
        },
      },
      {
        name: 'rotation',
        type: 'Quaternion',
        defaultValue: 'identity (0,0,0,1)',
        meaning: {
          en: 'Orientation stored as a unit quaternion to avoid gimbal lock.',
          ml: 'Gimbal lock ഒഴിവാക്കാൻ quaternion ആയി സൂക്ഷിക്കുന്ന തിരിവ് (rotation).',
        },
      },
      {
        name: 'scale',
        type: 'Vector3',
        defaultValue: '(1, 1, 1)',
        meaning: {
          en: 'Non-uniform scaling factor along X, Y, and Z axes.',
          ml: 'X, Y, Z അക്ഷങ്ങളിലുള്ള വലിപ്പ മാറ്റ ഘടകം.',
        },
      },
      {
        name: 'parent',
        type: 'Entity',
        defaultValue: 'NULL_ENTITY',
        meaning: {
          en: 'Optional parent entity whose world matrix multiplies this transform.',
          ml: 'ഈ transform പിന്തുടരേണ്ട parent entity.',
        },
      },
    ],
    notes: {
      en: 'Avoid calling setWorldPosition() inside tight loops; prefer local updates when parenting hierarchies are deep.',
      ml: 'ഓരോ frame-ലും വലിയ hierarchy-ൽ setWorldPosition() ഒഴിവാക്കി local updates ഉപയോഗിക്കുക.',
    },
    tags: ['ecs', 'entity', 'transform', 'position', 'rotation', 'scale', 'parent', 'object', 'core'],
  },
  {
    id: 'custom-component-ecs',
    name: 'Component & Registry',
    signature: 'scene:addComponent<T>(entity) / Component',
    kind: 'component',
    category: 'core-ecs',
    header: 'ecs/EntityManager.h',
    source: 'builtin',
    whatItIs: {
      en: 'Pure data structs attached to Entities. Doriax keeps components in contiguous arrays per Scene so systems iterate cache-friendly memory without virtual call overhead.',
      ml: 'Entities-ൽ ചേർക്കുന്ന ശുദ്ധമായ data struct-കളാണ് Components. വേഗത്തിലുള്ള CPU cache access-നായി Doriax ഇവയെ തുടർച്ചയായ memory array-കളിലാണ് സൂക്ഷിക്കുന്നത്.',
    },
    includedItems: ['addComponent()', 'getComponent()', 'hasComponent()', 'removeComponent()', 'ComponentMask'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene'],
    howToUse: {
      en: [
        'Define a plain data component struct (no heavy heap allocations or render handles).',
        'Attach it to any entity using addComponent() and read/write fields via getComponent().',
        'Always verify presence with hasComponent() before mutating optional components.',
      ],
      ml: [
        'ലളിതമായ data struct ആയി custom component നിർവചിക്കുക.',
        'addComponent() ഉപയോഗിച്ച് entity-യിൽ ചേർക്കുകയും getComponent() വഴി വായിക്കുകയും മാറ്റുകയും ചെയ്യുക.',
        'Optional component-കൾ മാറ്റുന്നതിന് മുമ്പ് hasComponent() ഉപയോഗിച്ച് പരിശോധിക്കുക.',
      ],
    },
    luaCode: `-- Custom gameplay state component in Lua
local HealthSystem = {}

function HealthSystem:applyDamage(entity, amount)
    if not self.scene:hasComponent(entity, "Health") then
        return
    end
    local hp = self.scene:getComponent(entity, "Health")
    hp.current = math.max(0, hp.current - amount)
    if hp.current == 0 then
        self.scene:destroyEntity(entity)
    end
end

return HealthSystem`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

struct HealthComponent {
    float current = 100.0f;
    float max = 100.0f;
    bool invulnerable = false;
};

void damageEntity(Scene& scene, Entity e, float amount) {
    if (!scene.hasComponent<HealthComponent>(e)) return;
    auto& hp = scene.getComponent<HealthComponent>(e);
    if (!hp.invulnerable) {
        hp.current = std::max(0.0f, hp.current - amount);
    }
}`,
    parameters: [
      {
        name: 'entity',
        type: 'Entity',
        defaultValue: 'required',
        meaning: {
          en: 'Target entity identifier inside the scene registry.',
          ml: 'Scene registry-യിലെ target entity ID.',
        },
      },
      {
        name: 'componentType',
        type: 'string | Type<T>',
        defaultValue: 'required',
        meaning: {
          en: 'Registered component name in Lua or C++ struct type.',
          ml: 'Lua-യിലെ component പേര് അല്ലെങ്കിൽ C++ struct type.',
        },
      },
    ],
    tags: ['ecs', 'component', 'struct', 'registry', 'data-oriented', 'hasComponent'],
  },
  {
    id: 'scene-system',
    name: 'Scene & SubSystem',
    signature: 'Scene / SubSystem (Scene-Scoped)',
    kind: 'system',
    category: 'core-ecs',
    header: 'Scene.h',
    source: 'builtin',
    whatItIs: {
      en: 'Every Scene owns its own entities, component storage, and scoped subsystems (RenderSystem, MeshSystem, PhysicsSystem, AudioSystem, UISystem, ActionSystem). This enables instant editor Play-mode snapshots and clean scene resets.',
      ml: 'ഓരോ Scene-നും സ്വന്തമായ entities, component storage, scoped subsystems എന്നിവയുണ്ട്. ഇത് Editor Play-mode snapshot-കളും സുരക്ഷിതമായ scene reset-ഉം എളുപ്പമാക്കുന്നു.',
    },
    includedItems: ['RenderSystem', 'MeshSystem', 'PhysicsSystem', 'AudioSystem', 'UISystem', 'ActionSystem'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene'],
    whereNote: {
      en: 'Register custom SubSystems per Scene rather than storing mutable global singletons.',
      ml: 'Global singletons ഉപയോഗിക്കുന്നതിന് പകരം Scene-നകത്ത് custom SubSystems register ചെയ്യുക.',
    },
    howToUse: {
      en: [
        'Instantiate a Scene and configure ambient light, gravity, or UI root.',
        'Activate it using Engine::setScene(&scene) or transition safely between scenes.',
        'Register custom SubSystem implementations to process entities matching a component signature.',
      ],
      ml: [
        'പുതിയ Scene സൃഷ്ടിച്ച് ambient light, gravity തുടങ്ങിയ ക്രമീകരണങ്ങൾ നൽകുക.',
        'Engine::setScene(&scene) വഴി അത് ആക്റ്റീവ് സീൻ ആക്കുക.',
        'നിർദ്ദിഷ്ട component-കളുള്ള entities പ്രോസസ്സ് ചെയ്യാൻ SubSystem register ചെയ്യുക.',
      ],
    },
    luaCode: `-- Create and switch to a scene in Lua
local scene = Scene()
scene:setAmbientLight(0.18, 0.22, 0.30)

local cam = Camera(scene)
cam:setPosition(0, 4, 10)
cam:lookAt(0, 1, 0)
scene:setCamera(cam)

Engine.setScene(scene)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

class SpinSystem : public SubSystem {
public:
    SpinSystem(Scene* scene) : SubSystem(scene) {
        signature.set(scene->getComponentType<Transform>(), true);
    }

    void update(double dt) override {
        for (Entity e : entities) {
            auto& t = scene->getComponent<Transform>(e);
            t.rotation = t.rotation * Quaternion::fromEuler(0, 45.0f * (float)dt, 0);
        }
    }
};`,
    parameters: [
      {
        name: 'signature',
        type: 'ComponentMask',
        defaultValue: 'empty',
        meaning: {
          en: 'Bitmask defining which components an entity must have to be tracked by this system.',
          ml: 'ഈ system ട്രാക്ക് ചെയ്യേണ്ട entities-ൽ ഉണ്ടായിരിക്കേണ്ട component-കളുടെ bitmask.',
        },
      },
      {
        name: 'dt',
        type: 'double',
        defaultValue: 'frame delta',
        meaning: {
          en: 'Elapsed time in seconds since the previous update tick.',
          ml: 'മുൻപ് update നടന്നതിന് ശേഷമുള്ള സെക്കൻഡുകൾ.',
        },
      },
    ],
    tags: ['scene', 'subsystem', 'RenderSystem', 'PhysicsSystem', 'AudioSystem', 'UISystem', 'core'],
  },
  {
    id: 'lifecycle-hooks',
    name: 'Lifecycle Hooks',
    signature: 'init() / update(dt) / destroy()',
    kind: 'hook',
    category: 'core-ecs',
    header: 'Doriax.h',
    source: 'builtin',
    whatItIs: {
      en: 'Standard entry points executed by the Doriax runtime during scene startup, each simulation tick, and entity/scene teardown. C++ uses DORIAX_INIT while Lua script tables implement init, update, and destroy callbacks.',
      ml: 'സീൻ തുടങ്ങുമ്പോഴും, ഓരോ frame-ലും, entity/scene നീക്കം ചെയ്യുമ്പോഴും Doriax runtime വിളിക്കുന്ന പ്രധാന ഫംഗ്ഷനുകളാണ് init, update, destroy എന്നിവ.',
    },
    includedItems: ['DORIAX_INIT', 'init()', 'update(dt)', 'fixedUpdate(step)', 'destroy()'],
    whereToUse: ['Lua Script', 'C++ Script', 'Logic Graph', '2D Scene', '3D Scene'],
    howToUse: {
      en: [
        'Use init() to cache component references, load assets, and bind input actions.',
        'Put frame-rate-independent movement inside update(dt) or physics inside fixedUpdate(step).',
        'Clean up event listeners, timers, and custom buffers inside destroy().',
      ],
      ml: [
        'Component references, asset loading, input bindings എന്നിവ init()-ൽ സജ്ജമാക്കുക.',
        'Movement ലോജിക് update(dt)-ലും physics ലോജിക് fixedUpdate(step)-ലും എഴുതുക.',
        'Entity നീക്കം ചെയ്യുമ്പോൾ listeners, timers എന്നിവ destroy()-ൽ വൃത്തിയാക്കുക.',
      ],
    },
    luaCode: `-- Standard Lua script lifecycle hooks
local EnemyAI = {}

function EnemyAI:init()
    self.timer = 0
    self.alive = true
end

function EnemyAI:update(dt)
    if not self.alive then return end
    self.timer = self.timer + dt
    -- Patrol logic driven by delta time
end

function EnemyAI:destroy()
    self.alive = false
    self.timer = nil
end

return EnemyAI`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Scene mainScene;

void onUpdate() {
    float dt = Engine::getDeltatime();
    // Per-frame logic
}

void onDestroy() {
    // Release custom allocations before exit
}

DORIAX_INIT void init() {
    Engine::setCanvasSize(1280, 720);
    Engine::setScene(&mainScene);
    Engine::setCallUpdate(onUpdate);
    Engine::setCallShutdown(onDestroy);
}`,
    parameters: [
      {
        name: 'dt',
        type: 'double',
        defaultValue: '0.0166',
        meaning: {
          en: 'Delta time in seconds since the last rendered frame.',
          ml: 'കഴിഞ്ഞ frame-ന് ശേഷമുള്ള സമയം (സെക്കൻഡിൽ).',
        },
      },
      {
        name: 'step',
        type: 'float',
        defaultValue: '0.01667',
        meaning: {
          en: 'Fixed physics timestep (60 Hz default) for deterministic simulation.',
          ml: 'കൃത്യമായ ഫിസിക്സ് കണക്കുകൂട്ടലിനുള്ള നിശ്ചിത സമയം (60 Hz).',
        },
      },
    ],
    tags: ['init', 'update', 'destroy', 'DORIAX_INIT', 'lifecycle', 'hooks', 'loop', 'core'],
  },
  {
    id: 'tilemap-editor',
    name: 'Tilemap & TilemapEditor',
    signature: 'Tilemap(scene) / Editor Tile Brushes',
    kind: 'class',
    category: '2d-tools',
    header: 'object/Tilemap.h',
    source: 'builtin',
    whatItIs: {
      en: 'High-performance 2D tilemap renderer paired with the built-in Tilemap Editor featuring brush painting, multi-tile stamps, flood fill, layer ordering, and automatic Box2D collision tile generation.',
      ml: 'Brush painting, stamps, flood fill, layer ordering, ഓട്ടോമാറ്റിക് Box2D collision എന്നിവയുള്ള 2D Tilemap renderer & Editor.',
    },
    includedItems: ['Brushes', 'Stamps', 'Flood Fill', 'Tile Layers', 'Auto-Colliders', 'setTile()'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', 'Editor Tool'],
    howToUse: {
      en: [
        'Paint tiles, stamp room patterns, or flood-fill terrain inside the Editor Tilemap panel.',
        'Bind the exported .tmap asset to a Tilemap object in your 2D scene.',
        'Read or modify tile indices dynamically at runtime via setTile() and getTile().',
      ],
      ml: [
        'Editor Tilemap പാനലിൽ brushes, stamps, fill എന്നിവ ഉപയോഗിച്ച് ലെവൽ വരയ്ക്കുക.',
        'എക്സ്പോർട്ട് ചെയ്ത .tmap ഫയൽ 2D സീനിലെ Tilemap object-ലേക്ക് ലോഡ് ചെയ്യുക.',
        'Runtime-ൽ setTile(), getTile() ഉപയോഗിച്ച് ടൈലുകൾ മാറ്റാം.',
      ],
    },
    luaCode: `-- Load and mutate a 2D tilemap layer in Lua
local map = Tilemap(self.scene)
map:loadFromFile("levels/forest.tmap")
map:setTileSize(32, 32)
map:setLayerVisible("Hazards", true)

-- Replace tile at grid coordinate (12, 5) with tile index 4
map:setTile("Ground", 12, 5, 4)
map:rebuildColliders("Ground")`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Tilemap map(&scene);
map.loadFromFile("levels/forest.tmap");
map.setTileSize(32, 32);
map.setLayerVisible("Hazards", true);

// Swap tile at (12, 5) and sync Box2D shapes
map.setTile("Ground", 12, 5, 4);
map.rebuildColliders("Ground");`,
    parameters: [
      {
        name: 'layer',
        type: 'string',
        defaultValue: '"Ground"',
        meaning: {
          en: 'Named tile layer inside the loaded tilemap asset.',
          ml: 'Tilemap-ലെ layer-ന്റെ പേര്.',
        },
      },
      {
        name: 'x, y',
        type: 'int',
        defaultValue: 'required',
        meaning: {
          en: 'Zero-based tile grid coordinates.',
          ml: 'Zero-based ഗ്രിഡ് കോർഡിനേറ്റുകൾ.',
        },
      },
      {
        name: 'tileId',
        type: 'int',
        defaultValue: '-1 (empty)',
        meaning: {
          en: 'Atlas tile index to paint; pass -1 to erase the cell.',
          ml: 'Atlas-ലെ tile index; -1 നൽകിയാൽ ആ ഭാഗം മായ്ക്കും.',
        },
      },
    ],
    tags: ['2d', 'tilemap', 'brush', 'stamp', 'fill', 'editor', 'collider', 'platformer'],
  },
  {
    id: 'sprite-sheet-packer',
    name: 'Sprite & SpriteSheetPacker',
    signature: 'Sprite(scene) / Atlas .json packer',
    kind: 'tool',
    category: '2d-tools',
    header: 'object/Sprite.h',
    source: 'builtin',
    whatItIs: {
      en: 'Built-in Sprite Sheet Packer that merges individual PNG frames into a single GPU texture atlas with padding and trim metadata to minimize draw calls, consumed directly by Sprite animations.',
      ml: 'പ്രത്യേക PNG ഫ്രെയിമുകളെ ഒരൊറ്റ GPU texture atlas ആക്കി മാറ്റുന്ന Sprite Sheet Packer. ഇത് draw calls കുറയ്ക്കുകയും Sprite animation-നായി വേഗത്തിൽ പ്രവർത്തിക്കുകയും ചെയ്യുന്നു.',
    },
    includedItems: ['Texture Atlas', 'Auto Trim', 'Extrusion Padding', 'addFrame()', 'playAnimation()'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', 'Editor Tool', 'UI'],
    howToUse: {
      en: [
        'Drop frame folders into the Editor Sprite Sheet Packer and enable padding (2 px recommended) to prevent texture bleeding.',
        'Attach the generated atlas image and JSON layout to a Sprite object.',
        'Trigger frame ranges using playAnimation() with loop and FPS settings.',
      ],
      ml: [
        'PNG ഫ്രെയിമുകൾ Sprite Sheet Packer-ലേക്ക് ഇട്ട് padding (2 px) ഓൺ ചെയ്ത് atlas നിർമ്മിക്കുക.',
        'നിർമ്മിച്ച atlas ചിത്രവും JSON ഡാറ്റയും Sprite object-ൽ നൽകുക.',
        'playAnimation() ഉപയോഗിച്ച് ഫ്രെയിം അനിമേഷൻ പ്ലേ ചെയ്യുക.',
      ],
    },
    luaCode: `-- Play a packed sprite sheet animation in Lua
local hero = Sprite(self.scene)
hero:setTexture("atlases/hero_atlas.png")
hero:loadFrames("atlases/hero_atlas.json")
hero:defineAnimation("run", { "run_0", "run_1", "run_2", "run_3" }, 12, true)
hero:playAnimation("run")`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Sprite hero(&scene);
hero.setTexture("atlases/hero_atlas.png");
hero.loadFrames("atlases/hero_atlas.json");
hero.defineAnimation("run", {0, 1, 2, 3}, 12.0f, true);
hero.playAnimation("run");`,
    parameters: [
      {
        name: 'padding',
        type: 'int',
        defaultValue: '2',
        meaning: {
          en: 'Transparent pixel gap between packed frames to prevent edge bleeding.',
          ml: 'ഫ്രെയിമുകൾ തമ്മിലുള്ള അകലം (edge bleeding തടയാൻ).',
        },
      },
      {
        name: 'fps',
        type: 'float',
        defaultValue: '12',
        meaning: {
          en: 'Playback rate in frames per second.',
          ml: 'ഒരു സെക്കൻഡിൽ പ്ലേ ചെയ്യുന്ന ഫ്രെയിമുകളുടെ എണ്ണം.',
        },
      },
      {
        name: 'loop',
        type: 'bool',
        defaultValue: 'true',
        meaning: {
          en: 'Whether the animation restarts automatically after the final frame.',
          ml: 'അവസാന ഫ്രെയിമിന് ശേഷം വീണ്ടും തുടങ്ങണോ എന്ന്.',
        },
      },
    ],
    tags: ['2d', 'sprite', 'atlas', 'packer', 'animation', 'sheet', 'frames'],
  },
  {
    id: 'skeleton-2d',
    name: 'Skeleton2D (Bones, IK & Ragdolls)',
    signature: 'Skeleton2D(scene) / Skinned Polygon',
    kind: 'component',
    category: '2d-tools',
    isNewInV09: true,
    header: 'object/Skeleton2D.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Full 2D skeletal rigging supporting hierarchical bones, smooth skinned polygon meshes, two-bone 2D IK targets, animation blending, and Box2D-driven 2D ragdolls.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: Bones, skinned polygon mesh, 2-bone IK targets, animation blending, Box2D 2D ragdoll എന്നിവ പിന്തുണയ്ക്കുന്ന സമ്പൂർണ്ണ 2D skeletal system.',
    },
    includedItems: ['Bone Hierarchy', 'Skinned Polygons', '2D IK Targets', 'Animation Blending', '2D Ragdoll'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', 'Physics', 'Editor Tool'],
    whereNote: {
      en: 'Ideal for articulated 2D characters, capes, creatures, and procedural weapon aiming.',
      ml: '2D കഥാപാത്രങ്ങളുടെ കൈകാലുകൾ, ആയുധങ്ങളുടെ ലക്ഷ്യം (aiming), വസ്ത്രങ്ങളുടെ ചലനം എന്നിവയ്ക്ക് അനുയോജ്യം.',
    },
    howToUse: {
      en: [
        'Rig your sprite cutouts with bones and vertex weights in the 2D Skeleton Editor.',
        'Bind an IK target bone (for example, aiming a hand toward the cursor) via setIKTarget().',
        'Call enableRagdoll(true) when transitioning seamlessly from animation to Box2D physics collapse.',
      ],
      ml: [
        '2D Skeleton Editor-ൽ sprite ഭാഗങ്ങൾക്ക് bones-ഉം vertex weights-ഉം നൽകുക.',
        'setIKTarget() ഉപയോഗിച്ച് കൈ അല്ലെങ്കിൽ കാല് ഒരു ലക്ഷ്യത്തിലേക്ക് ചൂണ്ടുക.',
        'അനിമേഷനിൽ നിന്ന് Box2D ഫിസിക്സിലേക്ക് മാറാൻ enableRagdoll(true) വിളിക്കുക.',
      ],
    },
    luaCode: `-- Drive a 2D Skeleton animation with live IK aim & ragdoll toggle
local rig = Skeleton2D(self.scene)
rig:loadRig("characters/knight.d2skel")
rig:play("idle", 0.15) -- 0.15s cross-fade

-- Aim right arm IK target toward mouse world point
rig:setIKTarget("arm_right_ik", mouseX, mouseY, 1.0)

-- Switch to 2D ragdoll on defeat
if hp <= 0 then
    rig:enableRagdoll(true, 1.0)
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Skeleton2D rig(&scene);
rig.loadRig("characters/knight.d2skel");
rig.play("idle", 0.15f);

// Blend procedural IK target on the arm bone chain
rig.setIKTarget("arm_right_ik", Vector2(mouseX, mouseY), 1.0f);

// Activate Box2D ragdoll physics
if (defeated) {
    rig.enableRagdoll(true, 1.0f);
}`,
    parameters: [
      {
        name: 'crossFade',
        type: 'float',
        defaultValue: '0.15',
        meaning: {
          en: 'Blend duration in seconds when switching between skeletal clips.',
          ml: 'ഒരു അനിമേഷനിൽ നിന്ന് മറ്റൊന്നിലേക്ക് മാറാനുള്ള സമയം (സെക്കൻഡിൽ).',
        },
      },
      {
        name: 'ikWeight',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Blend weight from 0 (pure animation) to 1 (full IK target lock).',
          ml: '0 (അനിമേഷൻ മാത്രം) മുതൽ 1 (പൂർണ്ണ IK) വരെയുള്ള തീവ്രത.',
        },
      },
      {
        name: 'ragdollBlend',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Physics dominance factor for Box2D bone bodies when ragdoll is enabled.',
          ml: 'Ragdoll ഓൺ ആക്കുമ്പോൾ Box2D ഫിസിക്സ് എത്രത്തോളം ബാധിക്കണം എന്ന്.',
        },
      },
    ],
    tags: ['2d', 'skeleton', 'bones', 'ik', 'ragdoll', 'skinned', 'rig', 'v0.9'],
  },
  {
    id: 'character-controller-2d',
    name: 'CharacterController2D',
    signature: 'CharacterController2D component',
    kind: 'component',
    category: '2d-tools',
    header: 'component/CharacterController2D.h',
    source: 'builtin',
    whatItIs: {
      en: 'Dedicated kinematic 2D platformer controller with slope clamping, one-way platforms, coyote time, jump buffering, and ground-normal detection on top of Box2D queries.',
      ml: 'Slopes, one-way platforms, coyote time, jump buffering, ground detection എന്നിവ ഉൾക്കൊള്ളുന്ന 2D platformer character controller.',
    },
    includedItems: ['moveAndSlide()', 'isGrounded()', 'coyoteTime', 'jumpBuffer', 'slopeLimit'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', 'Physics'],
    howToUse: {
      en: [
        'Attach CharacterController2D alongside a capsule or box shape on the player entity.',
        'Apply gravity and horizontal input velocity inside your update/fixedUpdate loop.',
        'Call moveAndSlide(velocity, dt) and inspect isGrounded() before allowing jumps.',
      ],
      ml: [
        'Player entity-യിൽ CharacterController2D ചേർക്കുക.',
        'Update/fixedUpdate ലൂപ്പിൽ gravity-യും horizontal വേഗതയും നൽകുക.',
        'moveAndSlide(velocity, dt) വിളിച്ച ശേഷം ചാടാൻ isGrounded() പരിശോധിക്കുക.',
      ],
    },
    luaCode: `-- Responsive 2D platformer movement with coyote time
local vx = Input.getAxis("move_x") * 260
self.vy = self.vy + 980 * dt

if self.ctrl:isGrounded() then
    self.vy = 0
end
if Input.isActionPressed("jump") and self.ctrl:canJump() then
    self.vy = -440
    self.ctrl:consumeJump()
end

self.ctrl:moveAndSlide(vx, self.vy, dt)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

auto& ctrl = scene.getComponent<CharacterController2D>(playerEntity);
float vx = Input::getAxis("move_x") * 260.0f;
vy += 980.0f * dt;

if (ctrl.isGrounded()) vy = 0.0f;
if (Input::isKeyPressed(S_KEY_SPACE) && ctrl.canJump()) {
    vy = -440.0f;
    ctrl.consumeJump();
}
ctrl.moveAndSlide(Vector2(vx, vy), dt);`,
    parameters: [
      {
        name: 'slopeLimit',
        type: 'float',
        defaultValue: '45.0°',
        meaning: {
          en: 'Maximum walkable surface angle before the character slides down.',
          ml: 'തെന്നി വീഴാതെ നടക്കാവുന്ന പരമാവധി ചരിവ് കോൺ (angle).',
        },
      },
      {
        name: 'coyoteTime',
        type: 'float',
        defaultValue: '0.10',
        meaning: {
          en: 'Grace window (seconds) to still jump after stepping off a ledge.',
          ml: 'തിട്ടയിൽ നിന്ന് ഇറങ്ങിയാലും ചാടാൻ അനുവദിക്കുന്ന അധിക സമയം.',
        },
      },
      {
        name: 'jumpBuffer',
        type: 'float',
        defaultValue: '0.12',
        meaning: {
          en: 'Early jump input window before touching the ground.',
          ml: 'നിലത്ത് തൊടുന്നതിന് അല്പം മുമ്പ് അമർത്തിയ jump ഇൻപുട്ട് ഓർത്തു വെക്കുന്ന സമയം.',
        },
      },
    ],
    tags: ['2d', 'character', 'controller', 'platformer', 'coyote', 'slope', 'physics'],
  },
  {
    id: 'body-2d-box2d',
    name: 'Body2D (Box2D)',
    signature: 'Body2D component (Box2D backend)',
    kind: 'component',
    category: '2d-tools',
    header: 'component/Body2DComponent.h',
    source: 'builtin',
    whatItIs: {
      en: 'Rigid-body physics component powered by Box2D for 2D scenes. Supports static, kinematic, and dynamic bodies, sensor triggers, joints, restitution, friction, and continuous collision detection (CCD).',
      ml: '2D സീനുകൾക്കായുള്ള Box2D rigid-body physics component. Static, kinematic, dynamic bodies, sensors, joints, CCD എന്നിവ പിന്തുണയ്ക്കുന്നു.',
    },
    includedItems: ['BodyType', 'addBoxShape()', 'addCircleShape()', 'applyImpulse()', 'isSensor'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', 'Physics'],
    howToUse: {
      en: [
        'Add Body2D to a Sprite or Object entity and pick static, dynamic, or kinematic type.',
        'Attach one or more collision fixtures (box, circle, polygon, or chain).',
        'Use applyImpulse() for instant kicks/jumps and listen to contact callbacks for triggers.',
      ],
      ml: [
        'Sprite അല്ലെങ്കിൽ Object-ൽ Body2D ചേർത്ത് static/dynamic/kinematic തിരഞ്ഞെടുക്കുക.',
        'Box, circle, polygon തുടങ്ങിയ collision shape-കൾ ചേർക്കുക.',
        'പെട്ടെന്നുള്ള ചലനത്തിന് applyImpulse() ഉപയോഗിക്കുക.',
      ],
    },
    luaCode: `-- Create a dynamic Box2D crate in Lua
local crate = Sprite(self.scene)
crate:setSize(48, 48)
local body = crate:getBody2D()
body:setType(BodyType.DYNAMIC)
body:createBoxShape(48, 48)
body:setDensity(1.2)
body:setFriction(0.55)
body:setRestitution(0.15)
body:applyLinearImpulse(0, -180)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Sprite crate(&scene);
crate.setSize(48.0f, 48.0f);
Body2D body = crate.getBody2D();
body.setType(BodyType::DYNAMIC);
body.createBoxShape(48.0f, 48.0f);
body.setDensity(1.2f);
body.setFriction(0.55f);
body.setRestitution(0.15f);
body.applyLinearImpulse(Vector2(0.0f, -180.0f));`,
    parameters: [
      {
        name: 'type',
        type: 'BodyType',
        defaultValue: 'STATIC',
        meaning: {
          en: 'Simulation mode: STATIC (immovable), KINEMATIC (code-moved), or DYNAMIC (forces).',
          ml: 'STATIC (നീങ്ങാത്തത്), KINEMATIC (കോഡ് വഴി നീക്കുന്നത്), DYNAMIC (ബലങ്ങൾക്ക് വിധേയം).',
        },
      },
      {
        name: 'friction',
        type: 'float',
        defaultValue: '0.2',
        meaning: {
          en: 'Sliding resistance between touching 2D fixtures (0 to 1).',
          ml: 'രണ്ട് വസ്തുക്കൾ ഉരസുമ്പോഴുള്ള പ്രതിരോധം (0 മുതൽ 1 വരെ).',
        },
      },
      {
        name: 'restitution',
        type: 'float',
        defaultValue: '0.0',
        meaning: {
          en: 'Bounciness factor on collision (0 = no bounce, 1 = elastic).',
          ml: 'തട്ടി തെറിക്കാനുള്ള ശേഷി (0 = ഇല്ല, 1 = പൂർണ്ണ ബൗൺസ്).',
        },
      },
      {
        name: 'isSensor',
        type: 'bool',
        defaultValue: 'false',
        meaning: {
          en: 'Emits overlap events without producing a physical collision response.',
          ml: 'തടസ്സമുണ്ടാക്കാതെ overlap ഇവന്റുകൾ മാത്രം അയക്കാൻ.',
        },
      },
    ],
    tags: ['2d', 'box2d', 'physics', 'body2d', 'collision', 'sensor', 'impulse', 'rigidbody'],
  },
  {
    id: 'character-controller-3d',
    name: 'CharacterController3D',
    signature: 'CharacterController3D (Jolt Virtual)',
    kind: 'component',
    category: '3d-physics',
    isNewInV09: true,
    header: 'component/CharacterController3D.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Jolt-backed virtual 3D character controller handling steep slope rejection, automatic stair-stepping, crouch capsule resizing, and smooth velocity inheritance from moving platforms.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: ചരിവുകൾ (slopes), പടികൾ (steps), നീങ്ങുന്ന പ്ലാറ്റ്‌ഫോമുകൾ (moving platforms) എന്നിവ കൈകാര്യം ചെയ്യുന്ന Jolt 3D ക്യാരക്ടർ കൺട്രോളർ.',
    },
    includedItems: ['Slope Limit', 'Step Height', 'Moving Platforms', 'Crouch Resize', 'Ground Velocity'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene', 'Physics'],
    howToUse: {
      en: [
        'Attach CharacterController3D to your player entity and configure capsule height and radius.',
        'Set maxSlopeAngle and maxStepHeight so stairs and ramps traverse cleanly.',
        'Update desired linear velocity each tick; moving platform deltas are inherited automatically.',
      ],
      ml: [
        'Player entity-യിൽ CharacterController3D ചേർത്ത് capsule height, radius നൽകുക.',
        'പടികളും ചരിവുകളും സുഗമമായി കയറാൻ maxSlopeAngle, maxStepHeight ക്രമീകരിക്കുക.',
        'ഓരോ frame-ലും velocity നൽകുക; moving platform വേഗത ഓട്ടോമാറ്റിക്കായി ലഭിക്കും.',
      ],
    },
    luaCode: `-- 3D character movement with slopes, steps, and moving platforms
local moveDir = self:getCameraRelativeInput() * 6.5
self.vy = self.ctrl3d:isSupported() and -0.1 or (self.vy - 18.0 * dt)

if Input.isActionPressed("jump") and self.ctrl3d:isSupported() then
    self.vy = 7.8
end

self.ctrl3d:setLinearVelocity(moveDir.x, self.vy, moveDir.z)
self.ctrl3d:update(dt)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

auto& cc = scene.getComponent<CharacterController3D>(player);
cc.maxSlopeAngle = 45.0f;
cc.maxStepHeight = 0.45f;
cc.stickToFloor = true;

Vector3 vel = desiredDir * 6.5f;
vel.y = cc.isSupported() ? -0.1f : prevVy - 18.0f * dt;
cc.setLinearVelocity(vel);
cc.update(dt);`,
    parameters: [
      {
        name: 'maxSlopeAngle',
        type: 'float',
        defaultValue: '45.0°',
        meaning: {
          en: 'Steepest climbable incline before the character slides.',
          ml: 'കയറാൻ കഴിയുന്ന പരമാവധി ചരിവ് കോൺ.',
        },
      },
      {
        name: 'maxStepHeight',
        type: 'float',
        defaultValue: '0.45',
        meaning: {
          en: 'Vertical step-up height in meters for stairs and curbs.',
          ml: 'പടികൾ കയറാവുന്ന പരമാവധി ഉയരം (മീറ്ററിൽ).',
        },
      },
      {
        name: 'stickToFloor',
        type: 'bool',
        defaultValue: 'true',
        meaning: {
          en: 'Keeps the capsule snapped to descending ramps and moving elevators.',
          ml: 'താഴേക്കുള്ള ചരിവുകളിലും എലിവേറ്ററുകളിലും പാദം നിലത്ത് ഉറപ്പിച്ചു നിർത്തുന്നു.',
        },
      },
      {
        name: 'capsuleRadius',
        type: 'float',
        defaultValue: '0.35',
        meaning: {
          en: 'Horizontal collision radius of the virtual character capsule.',
          ml: 'Character capsule-ന്റെ തിരശ്ചീന വ്യാസാർദ്ധം.',
        },
      },
    ],
    tags: ['3d', 'character', 'controller', 'jolt', 'slopes', 'steps', 'platforms', 'physics', 'v0.9'],
  },
  {
    id: 'body-3d-jolt',
    name: 'Body3D (Jolt Physics)',
    signature: 'Body3D component (Jolt backend)',
    kind: 'component',
    category: '3d-physics',
    header: 'component/Body3DComponent.h',
    source: 'builtin',
    whatItIs: {
      en: 'Multi-threaded 3D rigid-body physics component powered by Jolt Physics. Provides boxes, spheres, capsules, convex hulls, static mesh colliders, constraints, and fast ray/shape casts.',
      ml: 'Jolt Physics ഉപയോഗിക്കുന്ന multi-threaded 3D rigid-body component. Boxes, spheres, capsules, mesh colliders, constraints, raycasts എന്നിവ നൽകുന്നു.',
    },
    includedItems: ['createBoxShape()', 'createMeshShape()', 'raycast()', 'addForce()', 'MotionQuality'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene', 'Physics'],
    howToUse: {
      en: [
        'Attach Body3D to a Mesh entity and pick a matching collider shape.',
        'Use LINEAR_CAST motion quality on fast projectiles to prevent tunneling.',
        'Query line-of-sight or ground hits via PhysicsSystem::raycast().',
      ],
      ml: [
        'Mesh entity-യിൽ Body3D ചേർത്ത് അനുയോജ്യമായ collider shape നൽകുക.',
        'വേഗമുള്ള വസ്തുക്കൾ തുളച്ചു പോകാതിരിക്കാൻ LINEAR_CAST ഉപയോഗിക്കുക.',
        'PhysicsSystem::raycast() വഴി line-of-sight പരിശോധിക്കുക.',
      ],
    },
    luaCode: `-- Configure a dynamic Jolt Physics 3D rigid body
local box = Mesh(self.scene)
box:loadModel("models/crate.gltf")
local b3d = box:getBody3D()
b3d:setType(BodyType.DYNAMIC)
b3d:createBoxShape(1.0, 1.0, 1.0)
b3d:setFriction(0.6)
b3d:setMass(12.0)
b3d:addImpulse(0, 4.5, -2.0)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Mesh crate(&scene);
crate.loadModel("models/crate.gltf");
Body3D b3d = crate.getBody3D();
b3d.setType(BodyType::DYNAMIC);
b3d.createBoxShape(1.0f, 1.0f, 1.0f);
b3d.setFriction(0.6f);
b3d.setMass(12.0f);
b3d.addImpulse(Vector3(0.0f, 4.5f, -2.0f));`,
    parameters: [
      {
        name: 'mass',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Mass in kilograms (ignored for static and kinematic bodies).',
          ml: 'ഭാരം കിലോഗ്രാമിൽ (static/kinematic-ന് ബാധകമല്ല).',
        },
      },
      {
        name: 'linearDamping',
        type: 'float',
        defaultValue: '0.05',
        meaning: {
          en: 'Air drag reducing linear velocity over time.',
          ml: 'ചലനവേഗത പതുക്കെ കുറയ്ക്കുന്ന വായു പ്രതിരോധം.',
        },
      },
      {
        name: 'motionQuality',
        type: 'MotionQuality',
        defaultValue: 'DISCRETE',
        meaning: {
          en: 'Use LINEAR_CAST for fast-moving projectiles to avoid wall tunneling.',
          ml: 'വേഗത്തിലുള്ള വസ്തുക്കൾക്ക് LINEAR_CAST തിരഞ്ഞെടുക്കുക.',
        },
      },
    ],
    tags: ['3d', 'jolt', 'physics', 'body3d', 'rigidbody', 'raycast', 'collider'],
  },
  {
    id: 'ragdoll-3d',
    name: 'Ragdoll3D',
    signature: 'Ragdoll3D component (Jolt Constraints)',
    kind: 'component',
    category: '3d-physics',
    isNewInV09: true,
    header: 'component/Ragdoll3D.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Connects skeletal 3D bones to Jolt swing-twist constraints for active physical blending, partial hit reactions, and full limp ragdoll collapse.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: Jolt swing-twist constraints ഉപയോഗിച്ച് 3D bones-നെ ഫിസിക്സ് റാഗ്ഡോളാക്കി മാറ്റുന്ന component.',
    },
    includedItems: ['Swing-Twist Joints', 'Active Ragdoll', 'Partial Blend', 'addBoneImpulse()'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene', 'Physics'],
    howToUse: {
      en: [
        'Generate capsule limits per bone inside the Skeleton Inspector.',
        'Keep blendWeight at 0.0 during normal animation and ramp toward 1.0 on impact or defeat.',
        'Apply directional knockback directly to the hit bone using addBoneImpulse().',
      ],
      ml: [
        'Skeleton Inspector-ൽ ഓരോ bone-നും capsule limits സൃഷ്ടിക്കുക.',
        'സാധാരണ അനിമേഷനിൽ blendWeight 0.0 ആയി വയ്ക്കുകയും ഇടി ഏൽക്കുമ്പോൾ 1.0 ആക്കുകയും ചെയ്യുക.',
        'addBoneImpulse() വഴി ഇടി കൊണ്ട bone-ലേക്ക് മാത്രം തള്ളൽ നൽകുക.',
      ],
    },
    luaCode: `-- Trigger partial or full 3D ragdoll on hit
local rag = self.entity:getRagdoll3D()
rag:setBlendWeight(1.0, 0.12)
rag:addBoneImpulse("spine_upper", hitDir.x * 18, 4.0, hitDir.z * 18)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

auto& rag = scene.getComponent<Ragdoll3D>(enemyEntity);
rag.activate(true);
rag.setBlendWeight(1.0f, 0.12f);
rag.addBoneImpulse("spine_upper", hitDir * 18.0f + Vector3(0.0f, 4.0f, 0.0f));`,
    parameters: [
      {
        name: 'blendWeight',
        type: 'float',
        defaultValue: '0.0',
        meaning: {
          en: 'Mix between keyframe animation (0.0) and Jolt simulation (1.0).',
          ml: 'അനിമേഷൻ (0.0), Jolt ഫിസിക്സ് (1.0) എന്നിവ തമ്മിലുള്ള അനുപാതം.',
        },
      },
      {
        name: 'motorStrength',
        type: 'float',
        defaultValue: '40.0',
        meaning: {
          en: 'Angular drive stiffness used for active (powered) ragdolls.',
          ml: 'Active ragdoll-ന്റെ joint ബലം.',
        },
      },
    ],
    tags: ['3d', 'ragdoll', 'physics', 'jolt', 'bones', 'v0.9'],
  },
  {
    id: 'ik-solver',
    name: 'IKSolver (Inverse Kinematics)',
    signature: 'TwoBoneIK / FABRIK Chain',
    kind: 'component',
    category: '3d-physics',
    isNewInV09: true,
    header: 'component/IKComponent.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Runtime Inverse Kinematics solver for both 2D and 3D skeletons supporting foot placement on uneven terrain, hand grabs, look-at head tracking, and multi-bone FABRIK chains.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: 2D, 3D സ്കെലിറ്റണുകൾക്ക് foot placement, hand grabbing, look-at head tracking, FABRIK chains എന്നിവ നൽകുന്ന IK solver.',
    },
    includedItems: ['TwoBoneIK', 'FABRIK', 'LookAtIK', 'Pole Vector', 'Foot Grounding'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene', 'Physics'],
    howToUse: {
      en: [
        'Define the root bone, mid bone, and end effector in your IK component.',
        'Set a world-space target (for example from a downward terrain raycast).',
        'Adjust poleVector to control knee/elbow bend direction naturally.',
      ],
      ml: [
        'IK component-ൽ root, mid, end-effector bones തിരഞ്ഞെടുക്കുക.',
        'Raycast വഴി ലഭിക്കുന്ന ലോക സ്ഥാനം target ആയി സെറ്റ് ചെയ്യുക.',
        'കാൽമുട്ടോ കൈമുട്ടോ വളയേണ്ട ദിശ poleVector വഴി നിയന്ത്രിക്കുക.',
      ],
    },
    luaCode: `-- Ground character foot onto terrain using Two-Bone IK
local hit = Physics.raycast(footOrigin, Vector3(0, -1, 0), 1.4)
if hit.valid then
    self.ik:setTarget("foot_left", hit.point)
    self.ik:setWeight("foot_left", 1.0)
else
    self.ik:setWeight("foot_left", 0.0)
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

auto& ik = scene.getComponent<IKComponent>(character);
ik.setChain("foot_left", "hip_l", "knee_l", "ankle_l");
ik.setPoleVector("foot_left", Vector3(0.0f, 0.0f, 1.0f));
ik.setTarget("foot_left", groundHitPoint);
ik.setWeight("foot_left", 1.0f);`,
    parameters: [
      {
        name: 'weight',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Blend influence from 0 (animated pose) to 1 (solved IK target).',
          ml: '0 (സാധാരണ pose) മുതൽ 1 (പൂർണ്ണ IK) വരെയുള്ള സ്വാധീനം.',
        },
      },
      {
        name: 'iterations',
        type: 'int',
        defaultValue: '8',
        meaning: {
          en: 'Solver iterations per frame for FABRIK multi-bone chains.',
          ml: 'FABRIK solver ഒരു frame-ൽ പ്രവർത്തിക്കുന്ന ആവർത്തനങ്ങൾ.',
        },
      },
      {
        name: 'poleVector',
        type: 'Vector3',
        defaultValue: '(0, 0, 1)',
        meaning: {
          en: 'Hint direction guiding which way elbows or knees hinge.',
          ml: 'കാൽമുട്ട് അല്ലെങ്കിൽ കൈമുട്ട് വളയേണ്ട ദിശ.',
        },
      },
    ],
    tags: ['ik', 'inverse kinematics', 'fabrik', '3d', '2d', 'animation', 'skeleton', 'v0.9'],
  },
  {
    id: 'cloth-softbody',
    name: 'Cloth & SoftBody',
    signature: 'ClothComponent / SoftBody3D',
    kind: 'component',
    category: '3d-physics',
    isNewInV09: true,
    header: 'component/ClothComponent.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Deformable cloth and volumetric soft-body simulation via Jolt XPBD constraints for capes, banners, sails, foliage sway, and squishy props reacting to wind and colliders.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: മേലങ്കികൾ, കൊടികൾ, കപ്പൽപ്പായകൾ, മൃദുവായ വസ്തുക്കൾ എന്നിവ കാറ്റിനോടും collider-കളോടും പ്രതികരിക്കുന്ന Jolt XPBD cloth & soft-body simulation.',
    },
    includedItems: ['XPBD Cloth', 'Pin Vertex Groups', 'Wind Force', 'Volumetric SoftBody'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene', 'Physics'],
    howToUse: {
      en: [
        'Paint pinned vertices along the top edge of a banner or shoulder seam of a cape.',
        'Enable ClothComponent with stiffness and damping tuned for silk, leather, or canvas.',
        'Feed dynamic wind vectors from your weather controller via setWind().',
      ],
      ml: [
        'കൊടിയുടെ മുകൾവശത്തുള്ള vertex-കൾ pin ചെയ്യുക.',
        'തുണിയുടെ തരമനുസരിച്ച് stiffness, damping ക്രമീകരിക്കുക.',
        'setWind() വഴി കാറ്റിന്റെ വേഗതയും ദിശയും നൽകുക.',
      ],
    },
    luaCode: `-- Animate a banner with wind-reactive cloth physics
local cloth = self.banner:getCloth()
cloth:setStiffness(0.82)
cloth:setDamping(0.08)
cloth:setWind(math.sin(time) * 3.5, 0.2, 1.8)
cloth:setGravityScale(1.0)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

auto& cloth = scene.getComponent<ClothComponent>(bannerEntity);
cloth.stiffness = 0.82f;
cloth.damping = 0.08f;
cloth.windVelocity = Vector3(3.5f, 0.2f, 1.8f);
cloth.solverIterations = 6;`,
    parameters: [
      {
        name: 'stiffness',
        type: 'float',
        defaultValue: '0.80',
        meaning: {
          en: 'Resistance to stretching (lower = stretchy silk, higher = heavy canvas).',
          ml: 'വലിഞ്ഞുപോകുന്നതിനെതിരായ കാഠിന്യം.',
        },
      },
      {
        name: 'damping',
        type: 'float',
        defaultValue: '0.08',
        meaning: {
          en: 'Energy dissipation stabilizing fluttering cloth motion.',
          ml: 'അധിക ഇളക്കം നിയന്ത്രിക്കുന്ന ഘടകം.',
        },
      },
      {
        name: 'solverIterations',
        type: 'int',
        defaultValue: '6',
        meaning: {
          en: 'Constraint passes per physics step; higher reduces sag on large meshes.',
          ml: 'ഓരോ physics step-ലും നടത്തുന്ന constraint കണക്കുകൂട്ടലുകൾ.',
        },
      },
    ],
    tags: ['3d', 'cloth', 'softbody', 'physics', 'jolt', 'wind', 'cape', 'v0.9'],
  },
  {
    id: 'terrain-tools',
    name: 'Terrain & Heightmap Tools',
    signature: 'Terrain(scene) / Sculpt & Splatmap',
    kind: 'class',
    category: '3d-physics',
    header: 'object/Terrain.h',
    source: 'builtin',
    whatItIs: {
      en: 'LOD-accelerated 3D heightmap terrain with editor sculpting brushes (raise, lower, smooth, flatten), multi-layer splatmap texture painting, foliage scatter, and matching Jolt heightfield collision.',
      ml: 'LOD പിന്തുണയുള്ള 3D heightmap terrain. Sculpt brushes, multi-layer splatmap painting, foliage scatter, Jolt heightfield collision എന്നിവ ഉൾപ്പെടുന്നു.',
    },
    includedItems: ['Heightmap LOD', 'Sculpt Brushes', 'Splatmap Painting', 'Foliage Instancing', 'getHeightAt()'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene', 'Editor Tool', 'Physics'],
    howToUse: {
      en: [
        'Create a Terrain node and sculpt elevation directly in the Editor Terrain panel.',
        'Paint grass, rock, and sand blend layers onto the splatmap.',
        'Query surface height at runtime with getHeightAt(x, z) to snap props or AI waypoints.',
      ],
      ml: [
        'Terrain node സൃഷ്ടിച്ച് Editor Terrain പാനലിൽ കുന്നുകളും താഴ്വരകളും നിർമ്മിക്കുക.',
        'Splatmap ഉപയോഗിച്ച് പുല്ല്, പാറ, മണൽ തുടങ്ങിയ texture-കൾ പെയിന്റ് ചെയ്യുക.',
        'getHeightAt(x, z) വഴി ഏതൊരു പോയിന്റിലെയും ഉയരം കണ്ടെത്തുക.',
      ],
    },
    luaCode: `-- Load terrain and query height for prop placement
local terrain = Terrain(self.scene)
terrain:setHeightMap("terrain/island_height.png")
terrain:setSize(512, 512)
terrain:setMaxHeight(64)

local y = terrain:getHeightAt(24.0, -18.5)
tree:setPosition(24.0, y, -18.5)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Terrain terrain(&scene);
terrain.setHeightMap("terrain/island_height.png");
terrain.setSize(512.0f, 512.0f);
terrain.setMaxHeight(64.0f);
terrain.buildCollider();

float groundY = terrain.getHeightAt(24.0f, -18.5f);
prop.setPosition(24.0f, groundY, -18.5f);`,
    parameters: [
      {
        name: 'size',
        type: 'float, float',
        defaultValue: '256, 256',
        meaning: {
          en: 'World width and depth of the terrain patch in meters.',
          ml: 'Terrain-ന്റെ വീതിയും നീളവും (മീറ്ററിൽ).',
        },
      },
      {
        name: 'maxHeight',
        type: 'float',
        defaultValue: '50.0',
        meaning: {
          en: 'Peak elevation mapped to white (1.0) pixels in the heightmap.',
          ml: 'Heightmap-ലെ വെളുത്ത (1.0) പിക്സൽ സൂചിപ്പിക്കുന്ന പരമാവധി ഉയരം.',
        },
      },
    ],
    tags: ['3d', 'terrain', 'heightmap', 'sculpt', 'splatmap', 'landscape', 'physics'],
  },
];
