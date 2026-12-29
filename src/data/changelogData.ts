import { ChangelogEntry } from '../types/api';

export const BUILTIN_CHANGELOG: ChangelogEntry[] = [
  {
    id: 'upd-v09-logic-graph',
    version: 'v0.9',
    title: 'Logic Graphs (Visual Node-to-Lua/C++ Codegen)',
    date: 'v0.9 Release',
    tags: ['v0.9', 'feature'],
    source: 'builtin',
    whatChanged: {
      en: 'Introduced .dlogic visual scripting graphs that compile directly into readable Lua script tables or native C++ code without runtime VM overhead.',
      ml: 'Runtime ഭാരം ഇല്ലാതെ വായിക്കാവുന്ന Lua സ്ക്രിപ്റ്റുകളായോ C++ കോഡായോ compile ചെയ്യാൻ കഴിയുന്ന .dlogic visual scripting graphs ചേർത്തു.',
    },
    oldApi: {
      luaCode: '-- Manual boilerplate script wiring for simple triggers\nlocal Trigger = {}\nfunction Trigger:update(dt) end\nreturn Trigger',
      cppCode: '// Manual boilerplate event registration per entity\nvoid registerTrigger(Scene& scene, Entity e);',
    },
    newApi: {
      luaCode: '-- Auto-generated from door_trigger.dlogic\nfunction DoorTrigger:onTriggerEnter(other)\n    if other:hasTag("Player") then self.door:playAction("slide_open") end\nend',
      cppCode: '// Auto-generated native C++ from door_trigger.dlogic\nvoid DoorTrigger_OnTriggerEnter(Scene* scene, Entity self, Entity other);',
    },
    relatedApiId: 'logic-graph',
  },
  {
    id: 'upd-v09-shader-graph',
    version: 'v0.9',
    title: 'Shader Graphs (Materials, Water, Skies & Post-Processing)',
    date: 'v0.9 Release',
    tags: ['v0.9', 'feature'],
    source: 'builtin',
    whatChanged: {
      en: 'Added visual .dshader node editor compiling to cross-platform GLSL for PBR meshes, 2D sprites, HDR skies, ocean water, UI masks, and post-processing passes.',
      ml: 'PBR meshes, 2D sprites, HDR skies, water, UI, post-processing എന്നിവയ്ക്കായി cross-platform GLSL നിർമ്മിക്കുന്ന .dshader node editor ചേർത്തു.',
    },
    relatedApiId: 'shader-graph',
  },
  {
    id: 'upd-v09-char-controllers',
    version: 'v0.9',
    title: '2D & 3D Character Controllers (Slopes, Steps & Moving Platforms)',
    date: 'v0.9 Release',
    tags: ['v0.9', 'feature'],
    source: 'builtin',
    whatChanged: {
      en: 'Added dedicated CharacterController2D (coyote time, jump buffer, Box2D slopes) and Jolt-backed CharacterController3D (stairs, slopes, moving platform velocity inheritance).',
      ml: 'Coyote time/jump buffer ഉള്ള CharacterController2D-യും, ചരിവുകളും പടികളും moving platforms-ഉം കൈകാര്യം ചെയ്യുന്ന CharacterController3D-യും ചേർത്തു.',
    },
    oldApi: {
      luaCode: '-- Legacy manual velocity nudge on dynamic body\nbody:setLinearVelocity(vx, vy, vz)',
      cppCode: '// Legacy direct impulse movement without step-up handling\nbody.addImpulse(Vector3(vx, 0.0f, vz));',
    },
    newApi: {
      luaCode: '-- v0.9 virtual controller handles steps & platforms automatically\nself.ctrl3d:setLinearVelocity(moveDir.x, self.vy, moveDir.z)\nself.ctrl3d:update(dt)',
      cppCode: '// v0.9 virtual controller\ncc.maxStepHeight = 0.45f;\ncc.stickToFloor = true;\ncc.update(dt);',
    },
    relatedApiId: 'character-controller-3d',
  },
  {
    id: 'upd-v09-ragdolls-ik-cloth',
    version: 'v0.9',
    title: 'Ragdolls, Inverse Kinematics (IK) & Cloth / Soft Bodies',
    date: 'v0.9 Release',
    tags: ['v0.9', 'feature'],
    source: 'builtin',
    whatChanged: {
      en: 'Added Jolt swing-twist Ragdoll3D, Two-Bone & FABRIK IKSolver for 2D/3D characters, and XPBD Cloth & SoftBody simulation reacting to wind and colliders.',
      ml: 'Jolt Ragdoll3D, 2D/3D Two-Bone & FABRIK IKSolver, കാറ്റിനോടും collider-കളോടും പ്രതികരിക്കുന്ന XPBD Cloth & SoftBody എന്നിവ ചേർത്തു.',
    },
    relatedApiId: 'ragdoll-3d',
  },
  {
    id: 'upd-v09-skeleton-tilemap',
    version: 'v0.9',
    title: '2D Skeletons & Upgraded Tilemap Editor',
    date: 'v0.9 Release',
    tags: ['v0.9', 'feature'],
    source: 'builtin',
    whatChanged: {
      en: 'New Skeleton2D rigging with skinned polygons, bone IK targets, and Box2D ragdolls, alongside Tilemap Editor brushes, multi-tile stamps, flood fill, and auto-collider rebuilding.',
      ml: 'Skinned polygons, IK targets, 2D ragdoll എന്നിവയുള്ള Skeleton2D-യും brushes, stamps, flood fill ഉള്ള Tilemap Editor-ഉം ചേർത്തു.',
    },
    relatedApiId: 'skeleton-2d',
  },
  {
    id: 'upd-v09-rendering-env',
    version: 'v0.9',
    title: 'Ocean Waves, Volumetric Fog, HDR Skies & Clustered Lighting',
    date: 'v0.9 Release',
    tags: ['v0.9', 'feature'],
    source: 'builtin',
    whatChanged: {
      en: 'Upgraded rendering pipeline with GPU Ocean waves & surf foam, froxel VolumetricFog light shafts, HDR skies with AgX/ACES tone mapping, SSAO, and Clustered Forward+ lighting.',
      ml: 'Ocean waves & surf foam, VolumetricFog light shafts, AgX/ACES HDR skies, SSAO, Clustered Forward+ lighting എന്നിവ ചേർത്തു.',
    },
    oldApi: {
      luaCode: '-- Legacy forward pass (limited dynamic point lights)\nscene:setAmbientLight(0.2, 0.2, 0.2)',
      cppCode: '// Legacy fixed tone mapping and single-pass lighting\nscene.setAmbientLight(Vector3(0.2f, 0.2f, 0.2f));',
    },
    newApi: {
      luaCode: '-- v0.9 Clustered Forward+ with SSAO & AgX HDR\nlocal rs = self.scene:getRenderSystem()\nrs:setClusteredLighting(true)\nrs:setAOEnabled(true)\nself.scene:setToneMapping(ToneMapping.AGX)',
      cppCode: '// v0.9 Clustered Forward+ with SSAO & AgX HDR\nauto& rs = scene.getRenderSystem();\nrs.setClusteredLighting(true);\nrs.setAOEnabled(true);\nscene.setToneMapping(ToneMapping::AGX);',
    },
    relatedApiId: 'ao-clustered-lighting',
  },
  {
    id: 'upd-v09-compute-shaders',
    version: 'v0.9',
    title: 'Compute Shaders Pipeline',
    date: 'v0.9 Release',
    tags: ['v0.9', 'feature'],
    source: 'builtin',
    whatChanged: {
      en: 'Exposed ComputeShader dispatch with read-write storage textures and buffers for GPU particle physics, procedural noise, and culling workloads.',
      ml: 'GPU particles, procedural noise, culling എന്നിവയ്ക്കായി ComputeShader dispatch API ചേർത്തു.',
    },
    relatedApiId: 'compute-shader',
  },
  {
    id: 'upd-v09-multiplayer-mcp',
    version: 'v0.9',
    title: 'Multiplayer Networking & Local MCP Server',
    date: 'v0.9 Release',
    tags: ['v0.9', 'feature'],
    source: 'builtin',
    whatChanged: {
      en: 'Added NetworkSystem with host/client RPCs, component replication, and dedicated Linux server builds, plus built-in editor AI assistant & local MCP Server bridge.',
      ml: 'RPC, replication, dedicated Linux server എന്നിവയുള്ള NetworkSystem-ഉം built-in AI assistant & local MCP Server-ഉം ചേർത്തു.',
    },
    relatedApiId: 'multiplayer-session',
  },
  {
    id: 'upd-v09-breaking-header',
    version: 'v0.9',
    title: 'Unified Namespace & Header Rename (Supernova -> Doriax)',
    date: 'v0.9 Migration',
    tags: ['v0.9', 'breaking', 'deprecated'],
    source: 'builtin',
    whatChanged: {
      en: 'Legacy Supernova header/macro names are deprecated in favor of Doriax.h, using namespace doriax, and DORIAX_INIT.',
      ml: 'പഴയ Supernova header/macro പേരുകൾക്ക് പകരം Doriax.h, namespace doriax, DORIAX_INIT എന്നിവ ഉപയോഗിക്കണം.',
    },
    oldApi: {
      luaCode: '-- Deprecated global scene assignment\nsetActiveScene(scene)',
      cppCode: '// Deprecated legacy macro & header\n#include "Supernova.h"\nusing namespace Supernova;\nSUPERNOVA_INIT void init() { Engine::setScene(&scene); }',
    },
    newApi: {
      luaCode: '-- Current v0.9 API\nEngine.setScene(scene)',
      cppCode: '// Current v0.9 API\n#include "Doriax.h"\nusing namespace doriax;\nDORIAX_INIT void init() { Engine::setScene(&scene); }',
    },
    relatedApiId: 'lifecycle-hooks',
    notes: {
      en: 'Update older community tutorials by swapping Supernova includes and init macros to Doriax equivalents.',
      ml: 'പഴയ ട്യൂട്ടോറിയലുകളിലെ Supernova includes മാറ്റി Doriax.h ആക്കി ഉപയോഗിക്കുക.',
    },
  },
  {
    id: 'upd-upcoming-v010',
    version: 'v0.10 / v1.0',
    title: 'Upcoming Update Pack Slot (Import Ready)',
    date: 'Future',
    tags: ['upcoming'],
    source: 'builtin',
    whatChanged: {
      en: 'This feed is permanently ready for future Doriax v0.10 and v1.0 releases. Use "Check for Updates" or "Import Update Pack (.json / .md)" to pull GitHub Releases notes and merge new APIs directly into your offline dataset while preserving saved bookmarks.',
      ml: 'ഭാവിയിലെ Doriax v0.10, v1.0 അപ്‌ഡേറ്റുകൾക്കായി ഈ വിഭാഗം തയ്യാറാണ്. നിങ്ങളുടെ ബുക്ക്‌മാർക്കുകൾ നഷ്ടപ്പെടാതെ പുതിയ റിലീസ് നോട്ടുകളും API-കളും ചേർക്കാൻ "അപ്‌ഡേറ്റ് പരിശോധിക്കുക" അല്ലെങ്കിൽ "അപ്‌ഡേറ്റ് പാക്ക് ഇമ്പോർട്ട്" ഉപയോഗിക്കുക.',
    },
    notes: {
      en: 'Tip: Any imported pack containing both "entries" and "changelog" arrays updates API Reference and Updates Hub simultaneously.',
      ml: 'കുറിപ്പ്: "entries", "changelog" എന്നിവയുള്ള JSON അപ്‌ഡേറ്റ് പാക്ക് ഇമ്പോർട്ട് ചെയ്യുമ്പോൾ രണ്ട് ടാബുകളും ഒരുമിച്ച് അപ്‌ഡേറ്റ് ആകും.',
    },
  },
];
