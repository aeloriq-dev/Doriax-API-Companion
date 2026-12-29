import { ApiEntry } from '../types/api';

export const ENTRIES_PART_2: ApiEntry[] = [
  {
    id: 'logic-graph',
    name: 'LogicGraph (Visual Scripting)',
    signature: '.dlogic -> Lua / C++ codegen',
    kind: 'node',
    category: 'visual-shaders',
    isNewInV09: true,
    header: 'scripting/LogicGraph.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Node-based visual scripting graph that compiles directly into readable, zero-overhead Lua scripts or native C++ code. Supports events, flow branches, math nodes, variables, and custom ECS calls.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: വായിക്കാവുന്ന Lua അല്ലെങ്കിൽ C++ കോഡായി compile ചെയ്യാൻ കഴിയുന്ന node-based visual scripting system.',
    },
    includedItems: ['Event Nodes', 'Branch / Loop', 'Math & Vector', 'Lua Codegen', 'C++ Codegen'],
    whereToUse: ['Logic Graph', 'Lua Script', 'C++ Script', '2D Scene', '3D Scene'],
    whereNote: {
      en: 'Export generated code at any time to inspect, version-control, or optimize by hand.',
      ml: 'Generate ചെയ്ത കോഡ് എപ്പോൾ വേണമെങ്കിലും തുറന്ന് പരിശോധിക്കാനും edit ചെയ്യാനും സാധിക്കും.',
    },
    howToUse: {
      en: [
        'Create a .dlogic asset and wire an Event node (OnInit, OnUpdate, OnCollision) into action nodes.',
        'Choose your target output language (Lua for fast iteration or C++ for release performance).',
        'Attach the generated script to any entity and keep tweaking nodes live.',
      ],
      ml: [
        'പുതിയ .dlogic ഫയൽ ഉണ്ടാക്കി Event node-കൾ (OnInit, OnUpdate) action node-കളുമായി ബന്ധിപ്പിക്കുക.',
        'വേണ്ട target language (Lua അല്ലെങ്കിൽ C++) തിരഞ്ഞെടുക്കുക.',
        'നിർമ്മിച്ച സ്ക്രിപ്റ്റ് ഏതെങ്കിലും entity-യിൽ ചേർത്ത് പ്രവർത്തിപ്പിക്കുക.',
      ],
    },
    luaCode: `-- Generated from door_trigger.dlogic (Lua target)
local DoorTrigger = {}

function DoorTrigger:onTriggerEnter(other)
    if other:hasTag("Player") and not self.isOpen then
        self.isOpen = true
        self.door:playAction("slide_open")
    end
end

return DoorTrigger`,
    cppCode: `// Generated from door_trigger.dlogic (C++ target)
#include "Doriax.h"
using namespace doriax;

void DoorTrigger_OnTriggerEnter(Scene* scene, Entity self, Entity other) {
    if (scene->hasTag(other, "Player")) {
        auto& anim = scene->getComponent<ActionComponent>(self);
        anim.play("slide_open");
    }
}`,
    parameters: [
      {
        name: 'targetLang',
        type: '"lua" | "cpp"',
        defaultValue: '"lua"',
        meaning: {
          en: 'Code generator backend emitting either script tables or C++ headers.',
          ml: 'Generate ചെയ്യേണ്ട കോഡ് ഭാഷ (Lua അല്ലെങ്കിൽ C++).',
        },
      },
      {
        name: 'graphAsset',
        type: 'string',
        defaultValue: 'required',
        meaning: {
          en: 'Path to the .dlogic graph source file in your project.',
          ml: 'പ്രോജക്ടിലെ .dlogic ഫയലിന്റെ path.',
        },
      },
    ],
    tags: ['logic graph', 'visual scripting', 'nodes', 'codegen', 'lua', 'cpp', 'v0.9'],
  },
  {
    id: 'shader-graph',
    name: 'ShaderGraph',
    signature: '.dshader -> cross-platform GLSL',
    kind: 'node',
    category: 'visual-shaders',
    isNewInV09: true,
    header: 'render/ShaderGraph.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Visual node editor compiling PBR surface materials, stylized 2D sprites, procedural HDR skies, animated water, UI masks, and full-screen post-processing into Doriax cross-platform shaders.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: PBR materials, 2D sprites, skies, water, UI, post-processing എന്നിവയ്ക്കായുള്ള cross-platform visual shader editor.',
    },
    includedItems: ['Surface PBR', 'Sky Shader', 'Water Shader', 'Post-Process', 'Exposed Uniforms'],
    whereToUse: ['Shader Graph', 'Lua Script', 'C++ Script', '2D Scene', '3D Scene', 'UI'],
    howToUse: {
      en: [
        'Pick a graph domain (Mesh PBR, Sprite, Sky, Water, UI, or Post-Process).',
        'Promote color, texture, or float nodes to Parameters so runtime scripts can animate them.',
        'Call setShaderUniform() from Lua or C++ to update exposed graph values per frame.',
      ],
      ml: [
        'Mesh PBR, Sprite, Sky, Water, UI അല്ലെങ്കിൽ Post-Process domain തിരഞ്ഞെടുക്കുക.',
        'Runtime-ൽ മാറ്റേണ്ട values Parameter ആയി mark ചെയ്യുക.',
        'Lua/C++ വഴി setShaderUniform() വിളിച്ച് മാറ്റങ്ങൾ നൽകുക.',
      ],
    },
    luaCode: `-- Drive an exposed ShaderGraph uniform at runtime
local mat = self.mesh:getMaterial(0)
mat:setShader("shaders/dissolve.dshader")
mat:setUniformFloat("u_DissolveAmount", progress)
mat:setUniformColor("u_EdgeColor", 0.98, 0.45, 0.09, 1.0)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Material& mat = mesh.getMaterial(0);
mat.setShader("shaders/dissolve.dshader");
mat.setUniformFloat("u_DissolveAmount", progress);
mat.setUniformColor("u_EdgeColor", Vector4(0.98f, 0.45f, 0.09f, 1.0f));`,
    parameters: [
      {
        name: 'domain',
        type: 'ShaderDomain',
        defaultValue: 'SURFACE_PBR',
        meaning: {
          en: 'Target pipeline stage: PBR mesh, 2D sprite, sky, water, UI, or post-process.',
          ml: 'ഏത് റെൻഡറിംഗ് ഭാഗത്തേക്കാണ് ഷേഡർ എന്ന് (Mesh, Sprite, Water, Sky, UI).',
        },
      },
      {
        name: 'uniformName',
        type: 'string',
        defaultValue: 'required',
        meaning: {
          en: 'Exact exposed parameter identifier declared in the Shader Graph.',
          ml: 'Shader Graph-ൽ നൽകിയ parameter പേര്.',
        },
      },
    ],
    tags: ['shader', 'shader graph', 'glsl', 'water', 'sky', 'post-processing', 'material', 'v0.9'],
  },
  {
    id: 'compute-shader',
    name: 'ComputeShader',
    signature: 'ComputeShader::dispatch(x, y, z)',
    kind: 'class',
    category: 'visual-shaders',
    header: 'render/ComputeShader.h',
    source: 'builtin',
    whatItIs: {
      en: 'General-purpose GPU compute pipeline for parallel workloads such as particle forces, boid simulations, procedural noise textures, grass culling, and heightfield erosion.',
      ml: 'Particle forces, procedural noise, grass culling, heightfield erosion തുടങ്ങിയ GPU parallel കണക്കുകൂട്ടലുകൾക്കായുള്ള ComputeShader class.',
    },
    includedItems: ['Storage Buffers', 'RW Textures', 'dispatch(x, y, z)', 'Workgroup Sizing'],
    whereToUse: ['C++ Script', 'Lua Script', 'Shader Graph', '3D Scene'],
    howToUse: {
      en: [
        'Compile your .glsl compute kernel with explicit local_size_x/y/z workgroup layout.',
        'Bind read-write storage buffers or textures before calling dispatch().',
        'Use a GPU barrier before sampling the output buffer inside a fragment pass.',
      ],
      ml: [
        'local_size_x/y/z സഹിതം .glsl compute kernel തയ്യാറാക്കുക.',
        'dispatch() വിളിക്കുന്നതിന് മുമ്പ് storage buffer/texture bind ചെയ്യുക.',
        'Fragment shader-ൽ ഉപയോഗിക്കുന്നതിന് മുമ്പ് barrier ചേർക്കുക.',
      ],
    },
    luaCode: `-- Dispatch a 2D GPU noise generator compute shader
local cs = ComputeShader("shaders/noise_gen.comp.glsl")
cs:bindStorageTexture(0, heightTexture)
cs:setUniformFloat("u_Seed", 42.0)
cs:dispatch(64, 64, 1) -- 64x64 workgroups`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

ComputeShader cs("shaders/noise_gen.comp.glsl");
cs.bindStorageTexture(0, heightTexture);
cs.setUniformFloat("u_Seed", 42.0f);
cs.dispatch(64, 64, 1);`,
    parameters: [
      {
        name: 'groupsX, groupsY, groupsZ',
        type: 'uint32_t',
        defaultValue: '1, 1, 1',
        meaning: {
          en: 'Number of GPU workgroups dispatched along each axis.',
          ml: 'ഓരോ അക്ഷത്തിലും പ്രവർത്തിപ്പിക്കേണ്ട GPU workgroup-കളുടെ എണ്ണം.',
        },
      },
      {
        name: 'binding',
        type: 'uint32_t',
        defaultValue: '0',
        meaning: {
          en: 'Shader descriptor binding slot matching layout(binding = N).',
          ml: 'Shader-ലെ layout(binding = N) സ്ലോട്ട് നമ്പർ.',
        },
      },
    ],
    tags: ['compute', 'shader', 'gpu', 'glsl', 'buffer', 'particles', 'rendering'],
  },
  {
    id: 'pbr-material',
    name: 'Material (PBR)',
    signature: 'Material / Metallic-Roughness',
    kind: 'class',
    category: 'rendering-env',
    header: 'component/Material.h',
    source: 'builtin',
    whatItIs: {
      en: 'Physically Based Rendering (PBR) material using metallic-roughness workflow with albedo, normal, metallic-roughness, ambient occlusion, and emissive texture slots plus alpha blending and double-sided toggles.',
      ml: 'Albedo, normal, metallic-roughness, AO, emissive texture-ുകൾ പിന്തുണയ്ക്കുന്ന Physically Based Rendering (PBR) material.',
    },
    includedItems: ['baseColorTexture', 'normalTexture', 'metallicRoughness', 'emissiveFactor', 'alphaMode'],
    whereToUse: ['Lua Script', 'C++ Script', 'Shader Graph', '3D Scene'],
    howToUse: {
      en: [
        'Fetch a mesh sub-material via getMaterial(index) or assign a shared material asset.',
        'Configure baseColor, metallic, roughness, and normal maps.',
        'Set emissiveFactor above 1.0 to drive HDR bloom highlights cleanly.',
      ],
      ml: [
        'getMaterial(index) വഴി mesh material നേടുക.',
        'Base color, metallic, roughness, normal map എന്നിവ ക്രമീകരിക്കുക.',
        'HDR bloom ലഭിക്കാൻ emissiveFactor 1.0-ന് മുകളിൽ നൽകുക.',
      ],
    },
    luaCode: `-- Configure a brushed steel PBR material in Lua
local mat = self.mesh:getMaterial(0)
mat:setBaseColor(0.72, 0.76, 0.82, 1.0)
mat:setMetallic(0.92)
mat:setRoughness(0.28)
mat:setNormalTexture("textures/steel_n.png")
mat:setEmissive(0.0, 0.0, 0.0)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Material& mat = mesh.getMaterial(0);
mat.setBaseColor(Vector4(0.72f, 0.76f, 0.82f, 1.0f));
mat.setMetallic(0.92f);
mat.setRoughness(0.28f);
mat.setNormalTexture("textures/steel_n.png");`,
    parameters: [
      {
        name: 'metallic',
        type: 'float',
        defaultValue: '0.0',
        meaning: {
          en: '0.0 for dielectrics (wood, plastic), 1.0 for raw metals.',
          ml: '0.0 മരം/പ്ലാസ്റ്റിക് പോലെയുള്ളവയ്ക്ക്, 1.0 ലോഹങ്ങൾക്ക്.',
        },
      },
      {
        name: 'roughness',
        type: 'float',
        defaultValue: '0.5',
        meaning: {
          en: 'Microfacet surface scatter (0.0 mirror-sharp, 1.0 matte).',
          ml: 'പ്രതലത്തിന്റെ മിനുസം (0.0 കണ്ണാടി പോലെ, 1.0 മങ്ങിയത്).',
        },
      },
      {
        name: 'emissiveFactor',
        type: 'Vector3',
        defaultValue: '(0, 0, 0)',
        meaning: {
          en: 'Self-illumination color multiplier contributing to bloom.',
          ml: 'സ്വയം പ്രകാശിക്കുന്ന നിറത്തിന്റെ തീവ്രത.',
        },
      },
    ],
    tags: ['rendering', 'pbr', 'material', 'metallic', 'roughness', 'normal', '3d'],
  },
  {
    id: 'ocean-waves',
    name: 'Ocean & Water Surf',
    signature: 'Ocean(scene) / Gerstner Waves',
    kind: 'class',
    category: 'rendering-env',
    isNewInV09: true,
    header: 'object/Ocean.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: GPU-tessellated ocean surface with multi-octave wave displacement, shoreline depth fade, breaking surf foam, planar/SSR reflections, and CPU-side buoyancy height sampling.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: തിരമാലകൾ, തീരത്തെ നുര (surf foam), പ്രതിഫലനങ്ങൾ (reflections), buoyancy height sampling എന്നിവയുള്ള 3D Ocean system.',
    },
    includedItems: ['Wave Amplitude', 'Surf Foam', 'Depth Absorption', 'sampleHeight(x, z)', 'SSR Reflections'],
    whereToUse: ['Lua Script', 'C++ Script', 'Shader Graph', '3D Scene'],
    howToUse: {
      en: [
        'Add an Ocean object to your 3D scene and align its Y coordinate to sea level.',
        'Tune waveHeight, windSpeed, and foamThreshold for calm lakes or stormy seas.',
        'Call sampleHeight(x, z) each frame to float boats, debris, or swimmers accurately.',
      ],
      ml: [
        '3D സീനിൽ Ocean object ചേർത്ത് sea level-ൽ ക്രമീകരിക്കുക.',
        'ശാന്തമായ തടാകമോ കടൽത്തിരകളോ ലഭിക്കാൻ waveHeight, windSpeed, foamThreshold മാറ്റുക.',
        'ബോട്ടുകളും മറ്റും പൊങ്ങിക്കിടക്കാൻ sampleHeight(x, z) വിളിക്കുക.',
      ],
    },
    luaCode: `-- Create an ocean with shoreline surf foam and boat buoyancy
local ocean = Ocean(self.scene)
ocean:setWaveHeight(1.35)
ocean:setWindSpeed(6.0)
ocean:setFoamThreshold(0.45)

local waterY = ocean:sampleHeight(boatPos.x, boatPos.z)
boat:setPosition(boatPos.x, waterY, boatPos.z)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Ocean ocean(&scene);
ocean.setWaveHeight(1.35f);
ocean.setWindSpeed(6.0f);
ocean.setFoamThreshold(0.45f);

float waterY = ocean.sampleHeight(boatPos.x, boatPos.z);
boat.setPosition(boatPos.x, waterY, boatPos.z);`,
    parameters: [
      {
        name: 'waveHeight',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Maximum vertical crest amplitude in meters.',
          ml: 'തിരമാലയുടെ പരമാവധി ഉയരം (മീറ്ററിൽ).',
        },
      },
      {
        name: 'windSpeed',
        type: 'float',
        defaultValue: '4.5',
        meaning: {
          en: 'Controls wave travel speed and choppiness.',
          ml: 'തിരകളുടെ വേഗതയും ചലനവും നിയന്ത്രിക്കുന്നു.',
        },
      },
      {
        name: 'foamThreshold',
        type: 'float',
        defaultValue: '0.5',
        meaning: {
          en: 'Crest steepness and shoreline depth threshold where white surf foam forms.',
          ml: 'നുര (foam) രൂപപ്പെടേണ്ട ആഴത്തിന്റെയും തിരയുടെയും അളവ്.',
        },
      },
    ],
    tags: ['rendering', 'ocean', 'water', 'waves', 'surf', 'foam', 'buoyancy', '3d', 'v0.9'],
  },
  {
    id: 'volumetric-fog',
    name: 'VolumetricFog & Light Shafts',
    signature: 'Fog / Scene volumetric settings',
    kind: 'component',
    category: 'rendering-env',
    isNewInV09: true,
    header: 'component/FogComponent.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Froxel-based volumetric fog supporting directional god-rays (light shafts), height falloff, anisotropy scattering, and smooth shadow occlusion from sun and clustered lights.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: Light shafts (god rays), height falloff, shadow scattering എന്നിവ നൽകുന്ന Froxel volumetric fog.',
    },
    includedItems: ['Light Shafts', 'Height Falloff', 'Anisotropy', 'Max Distance', 'Color Tint'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene'],
    howToUse: {
      en: [
        'Enable volumetric mode on the active Scene fog settings.',
        'Keep anisotropy between 0.5 and 0.75 for crisp backlit sunbeams through trees or windows.',
        'Raise heightFalloff to confine mist cleanly inside valleys or swamp floors.',
      ],
      ml: [
        'Scene fog ക്രമീകരണങ്ങളിൽ volumetric mode ഓൺ ചെയ്യുക.',
        'മരങ്ങൾക്കിടയിലൂടെയുള്ള വെളിച്ച രശ്മികൾക്ക് anisotropy 0.5 മുതൽ 0.75 വരെ നൽകുക.',
        'താഴ്വരകളിൽ മാത്രം മൂടൽമഞ്ഞ് നിൽക്കാൻ heightFalloff കൂട്ടുക.',
      ],
    },
    luaCode: `-- Enable atmospheric volumetric fog with light shafts
local fog = self.scene:getFog()
fog:setVolumetricEnabled(true)
fog:setDensity(0.018)
fog:setHeightFalloff(0.08)
fog:setAnisotropy(0.68)
fog:setColor(0.55, 0.68, 0.85)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Fog& fog = scene.getFog();
fog.setVolumetricEnabled(true);
fog.setDensity(0.018f);
fog.setHeightFalloff(0.08f);
fog.setAnisotropy(0.68f);
fog.setColor(Vector3(0.55f, 0.68f, 0.85f));`,
    parameters: [
      {
        name: 'density',
        type: 'float',
        defaultValue: '0.015',
        meaning: {
          en: 'Global scattering density controlling fog thickness.',
          ml: 'മൂടൽമഞ്ഞിന്റെ കട്ടി (സാന്ദ്രത).',
        },
      },
      {
        name: 'anisotropy',
        type: 'float',
        defaultValue: '0.6',
        meaning: {
          en: 'Forward scattering bias (-1 to 1) shaping bright light shafts around the sun.',
          ml: 'സൂര്യന് ചുറ്റുമുള്ള light shaft-കളുടെ വ്യക്തത (-1 മുതൽ 1 വരെ).',
        },
      },
      {
        name: 'heightFalloff',
        type: 'float',
        defaultValue: '0.05',
        meaning: {
          en: 'How rapidly fog density dissipates with altitude.',
          ml: 'ഉയരം കൂടുന്തോറും മഞ്ഞ് കുറയുന്ന വേഗത.',
        },
      },
    ],
    tags: ['rendering', 'fog', 'volumetric', 'light shafts', 'god rays', 'atmosphere', 'v0.9'],
  },
  {
    id: 'hdr-sky',
    name: 'HDR Sky & Tone Mapping',
    signature: 'SkyBox / ACES, AgX, Reinhard',
    kind: 'class',
    category: 'rendering-env',
    header: 'object/SkyBox.h',
    source: 'builtin',
    whatItIs: {
      en: 'Physically plausible HDR sky dome with equirectangular environment map loading, automatic IBL prefiltering for PBR reflections, and ACES / AgX / Reinhard HDR tone mapping.',
      ml: 'HDR sky dome, PBR പ്രതിഫലനങ്ങൾക്കായുള്ള automatic IBL, ACES / AgX / Reinhard tone mapping എന്നിവ നൽകുന്ന rendering module.',
    },
    includedItems: ['HDRI Loading', 'IBL Irradiance', 'ACES / AgX', 'Exposure', 'Procedural Sun'],
    whereToUse: ['Lua Script', 'C++ Script', 'Shader Graph', '3D Scene'],
    howToUse: {
      en: [
        'Load an equirectangular .hdr/.exr sky or use the built-in procedural atmosphere shader.',
        'Select AgX or ACES tone mapping on the scene renderer for natural highlight rolloff.',
        'Adjust rotation to align the sun disc with your primary directional light.',
      ],
      ml: [
        '.hdr/.exr ഫയലോ procedural atmosphere ഷേഡറോ ലോഡ് ചെയ്യുക.',
        'മികച്ച നിറങ്ങൾക്കായി AgX അല്ലെങ്കിൽ ACES tone mapping തിരഞ്ഞെടുക്കുക.',
        'Directional light-ന് അനുസരിച്ച് sky rotation ക്രമീകരിക്കുക.',
      ],
    },
    luaCode: `-- Configure HDR skybox and AgX tone mapping
local sky = SkyBox(self.scene)
sky:setTexture("env/sunset_4k.hdr")
sky:setRotation(45.0)
self.scene:setSkyBox(sky)
self.scene:setToneMapping(ToneMapping.AGX)
self.scene:setExposure(1.05)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

SkyBox sky(&scene);
sky.setTexture("env/sunset_4k.hdr");
sky.setRotation(45.0f);
scene.setSkyBox(&sky);
scene.setToneMapping(ToneMapping::AGX);
scene.setExposure(1.05f);`,
    parameters: [
      {
        name: 'toneMapping',
        type: 'ToneMapping',
        defaultValue: 'ACES',
        meaning: {
          en: 'HDR-to-SDR operator: ACES, AGX, REINHARD, or NONE.',
          ml: 'HDR നിറങ്ങൾ ക്രമീകരിക്കാനുള്ള രീതി: ACES, AGX, REINHARD.',
        },
      },
      {
        name: 'exposure',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Linear camera exposure multiplier before tone mapping.',
          ml: 'ക്യാമറ വെളിച്ചത്തിന്റെ തീവ്രത.',
        },
      },
    ],
    tags: ['rendering', 'hdr', 'sky', 'skybox', 'ibl', 'aces', 'agx', 'tonemapping'],
  },
  {
    id: 'ao-clustered-lighting',
    name: 'Ambient Occlusion & Clustered Lighting',
    signature: 'LightSystem / SSAO / Forward+',
    kind: 'system',
    category: 'rendering-env',
    isNewInV09: true,
    header: 'subsystem/RenderSystem.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Clustered Forward+ light culling supporting hundreds of dynamic point and spot lights with minimal per-pixel cost, paired with screen-space ambient occlusion (SSAO) for contact depth.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: നൂറുകണക്കിന് point/spot lights കുറഞ്ഞ ചെലവിൽ റെൻഡർ ചെയ്യുന്ന Clustered Lighting, കൂടാതെ contact depth നൽകുന്ന SSAO.',
    },
    includedItems: ['Clustered Forward+', 'SSAO', 'Point/Spot Lights', 'Shadow Cascades'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene'],
    howToUse: {
      en: [
        'Enable clustered lighting on the scene renderer when using more than 8 dynamic lights.',
        'Tune SSAO radius and intensity carefully to avoid dark halos on thin foliage.',
        'Keep shadow-casting enabled only on key lights to protect frame time.',
      ],
      ml: [
        '8-ലധികം dynamic lights ഉപയോഗിക്കുമ്പോൾ clustered lighting ഓൺ ചെയ്യുക.',
        'SSAO radius, intensity മിതമായ അളവിൽ ക്രമീകരിക്കുക.',
        'പ്രകടനം മെച്ചപ്പെടുത്താൻ പ്രധാന light-കൾക്ക് മാത്രം shadow ഓൺ ചെയ്യുക.',
      ],
    },
    luaCode: `-- Tune clustered lighting and ambient occlusion
local rs = self.scene:getRenderSystem()
rs:setClusteredLighting(true)
rs:setAOEnabled(true)
rs:setAORadius(0.65)
rs:setAOIntensity(0.85)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

RenderSystem& rs = scene.getRenderSystem();
rs.setClusteredLighting(true);
rs.setAOEnabled(true);
rs.setAORadius(0.65f);
rs.setAOIntensity(0.85f);`,
    parameters: [
      {
        name: 'aoRadius',
        type: 'float',
        defaultValue: '0.6',
        meaning: {
          en: 'Sampling radius in world meters for crease darkening.',
          ml: 'മൂലകളിൽ നിഴൽ നൽകേണ്ട ദൂരം (മീറ്ററിൽ).',
        },
      },
      {
        name: 'aoIntensity',
        type: 'float',
        defaultValue: '0.8',
        meaning: {
          en: 'Darkening strength of ambient occlusion.',
          ml: 'Ambient occlusion നിഴലിന്റെ കടുപ്പം.',
        },
      },
    ],
    tags: ['rendering', 'lighting', 'clustered', 'ao', 'ssao', 'shadows', 'v0.9'],
  },
  {
    id: 'multiplayer-session',
    name: 'MultiplayerSession (RPC & Replication)',
    signature: 'NetworkSystem / RPC / Dedicated Server',
    kind: 'system',
    category: 'networking-tools',
    isNewInV09: true,
    header: 'subsystem/NetworkSystem.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Built-in multiplayer networking layer supporting host/client sessions, dedicated headless Linux servers, delta-compressed component replication, and reliable/unreliable RPCs.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: Host/client sessions, dedicated Linux server build, component replication, reliable/unreliable RPCs എന്നിവ നൽകുന്ന multiplayer system.',
    },
    includedItems: ['startHost()', 'connect()', 'ReplicatedComponent', 'sendRPC()', 'Dedicated Server'],
    whereToUse: ['Lua Script', 'C++ Script', 'Multiplayer', '2D Scene', '3D Scene'],
    whereNote: {
      en: 'Keep movement validation and hit detection server-authoritative to prevent desyncs and cheating.',
      ml: 'Cheating തടയാനും കൃത്യത നിലനിർത്താനും movement/hit validation server-ൽ തന്നെ ചെയ്യുക.',
    },
    howToUse: {
      en: [
        'Start a host or headless Linux server with startHost(port) or connect clients via connect(addr, port).',
        'Mark synced components with setReplicated(true) to broadcast state snapshots automatically.',
        'Use sendRPC() with reliable delivery for discrete actions like firing or chat events.',
      ],
      ml: [
        'startHost(port) വഴി server തുടങ്ങുക അല്ലെങ്കിൽ connect(addr, port) വഴി ചേരുക.',
        'എല്ലാ client-കളിലും ഒരേപോലെ കാണേണ്ട component-കൾക്ക് setReplicated(true) നൽകുക.',
        'പ്രധാന ഇവന്റുകൾ അയക്കാൻ sendRPC() ഉപയോഗിക്കുക.',
      ],
    },
    luaCode: `-- Host a game or call a server RPC in Lua
local net = self.scene:getNetworkSystem()
net:startHost(7777)

-- Send a reliable RPC when player triggers an action
net:sendRPC("onPlayerFire", {
    target = "server",
    reliable = true,
    payload = { dirX = 0.0, dirZ = -1.0 }
})`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

NetworkSystem& net = scene.getNetworkSystem();
net.startHost(7777);

net.registerRPC("onPlayerFire", [](PeerId sender, const NetPacket& pkt) {
    // Authoritative server projectile spawn
});`,
    parameters: [
      {
        name: 'port',
        type: 'uint16_t',
        defaultValue: '7777',
        meaning: {
          en: 'UDP socket port opened by the host or dedicated server.',
          ml: 'Server തുറക്കുന്ന UDP port നമ്പർ.',
        },
      },
      {
        name: 'reliable',
        type: 'bool',
        defaultValue: 'true',
        meaning: {
          en: 'Guarantees ordered delivery (use false for high-frequency position ticks).',
          ml: 'ഡാറ്റ കൃത്യമായി എത്തുമെന്ന് ഉറപ്പാക്കുന്നു (position updates-ന് false ഉപയോഗിക്കാം).',
        },
      },
      {
        name: 'tickRate',
        type: 'int',
        defaultValue: '30',
        meaning: {
          en: 'Network replication snapshots broadcast per second.',
          ml: 'ഒരു സെക്കൻഡിൽ അയക്കുന്ന network snapshot-കളുടെ എണ്ണം.',
        },
      },
    ],
    tags: ['multiplayer', 'networking', 'rpc', 'replication', 'server', 'linux', 'v0.9'],
  },
  {
    id: 'editor-plugin',
    name: 'EditorPlugin',
    signature: 'EditorPlugin API (Panels & Commands)',
    kind: 'tool',
    category: 'networking-tools',
    header: 'editor/EditorPlugin.h',
    source: 'builtin',
    whatItIs: {
      en: 'Extension API for adding custom dockable editor panels, inspector property drawers, menu actions, and automated asset import hooks right inside the Doriax desktop editor.',
      ml: 'Doriax editor-ൽ പുതിയ പാനലുകൾ, inspector property drawer-ുകൾ, menu actions, asset import hooks എന്നിവ ചേർക്കാനുള്ള plugin API.',
    },
    includedItems: ['registerPanel()', 'registerMenu()', 'onAssetImport()', 'Selection API'],
    whereToUse: ['Editor Tool', 'Lua Script', 'C++ Script'],
    howToUse: {
      en: [
        'Declare a plugin entry table (Lua) or class (C++) inside your project addons/ folder.',
        'Register dockable panels or toolbar actions inside onLoad().',
        'Clean up menus and custom drawers cleanly inside onUnload().',
      ],
      ml: [
        'addons/ ഫോൾഡറിൽ plugin ഫയൽ നിർമ്മിക്കുക.',
        'onLoad() ഫംഗ്ഷനിൽ പാനലുകളും മെനു ബട്ടണുകളും register ചെയ്യുക.',
        'onUnload() ഫംഗ്ഷനിൽ അവ നീക്കം ചെയ്യുക.',
      ],
    },
    luaCode: `-- Register a custom dockable tool panel in the editor
local MyPlugin = {}

function MyPlugin:onLoad(editor)
    editor:registerMenu("Tools/Batch Rename", function()
        local selected = editor:getSelectedEntities()
        for i, e in ipairs(selected) do
            e:setName("Prop_" .. tostring(i))
        end
    end)
end

return MyPlugin`,
    cppCode: `#include "editor/EditorPlugin.h"
using namespace doriax;

class BatchRenamePlugin : public EditorPlugin {
public:
    void onLoad(EditorContext& editor) override {
        editor.registerMenu("Tools/Batch Rename", [&]() {
            auto selection = editor.getSelectedEntities();
            for (size_t i = 0; i < selection.size(); ++i) {
                editor.renameEntity(selection[i], "Prop_" + std::to_string(i));
            }
        });
    }
};`,
    parameters: [
      {
        name: 'menuPath',
        type: 'string',
        defaultValue: 'required',
        meaning: {
          en: 'Forward-slash path defining where the action sits in the top editor menu.',
          ml: 'Editor menu-വിൽ ഈ ബട്ടൺ വരേണ്ട സ്ഥലം.',
        },
      },
    ],
    tags: ['editor', 'plugin', 'addon', 'tools', 'panel', 'inspector'],
  },
  {
    id: 'ai-mcp-server',
    name: 'AI Assistant & MCP Server',
    signature: 'doriax-mcp / Local stdio & HTTP',
    kind: 'tool',
    category: 'networking-tools',
    isNewInV09: true,
    header: 'editor/MCPServer.h',
    source: 'builtin',
    whatItIs: {
      en: 'New in v0.9: Built-in editor AI coding assistant plus a local Model Context Protocol (MCP) Server exposing scene hierarchy inspection, entity spawning, asset lookup, and live console diagnostics to external editors and tools.',
      ml: 'v0.9-ലെ പുതിയ ഫീച്ചർ: ബിൽറ്റ്-ഇൻ AI അസിസ്റ്റന്റും, scene hierarchy പരിശോധിക്കാനും entity ചേർക്കാനും മറ്റും ബാഹ്യ ടൂളുകൾക്ക് സൗകര്യം നൽകുന്ന local MCP Server-ഉം.',
    },
    includedItems: ['MCP Tools', 'Scene Inspection', 'Entity Spawn', 'Script Patching', 'Console Logs'],
    whereToUse: ['Editor Tool', 'Lua Script', 'C++ Script'],
    whereNote: {
      en: 'Runs strictly on localhost; never expose the MCP port directly to the public internet.',
      ml: 'Localhost-ൽ മാത്രമേ പ്രവർത്തിപ്പിക്കാവൂ; പൊതു ഇന്റർനെറ്റിലേക്ക് തുറന്നിടരുത്.',
    },
    howToUse: {
      en: [
        'Enable the MCP Server inside Editor Settings -> Tools -> MCP Server.',
        'Point your IDE or MCP client to the local endpoint printed in the settings panel.',
        'Invoke registered editor tools to inspect scenes, run play mode, or batch-edit components.',
      ],
      ml: [
        'Editor Settings -> Tools -> MCP Server വഴി ഇത് ഓൺ ചെയ്യുക.',
        'അവിടെ കാണുന്ന local endpoint നിങ്ങളുടെ IDE/client-ൽ നൽകുക.',
        'Scene inspect ചെയ്യാനും component edit ചെയ്യാനും MCP tools ഉപയോഗിക്കുക.',
      ],
    },
    luaCode: `-- Register a custom MCP tool callable from external clients
MCPServer.registerTool("spawn_light_grid", {
    description = "Spawns an evenly spaced grid of point lights",
    execute = function(args)
        local count = args.count or 4
        for x = 1, count do
            local light = PointLight(Editor.getActiveScene())
            light:setPosition(x * 4, 3, 0)
        end
        return { ok = true, spawned = count }
    end
})`,
    cppCode: `#include "editor/MCPServer.h"
using namespace doriax;

MCPServer::registerTool("spawn_light_grid",
    "Spawns an evenly spaced grid of point lights",
    [](const Json& args, Scene* scene) -> Json {
        int count = args.value("count", 4);
        for (int i = 0; i < count; ++i) {
            Light l(scene);
            l.setPosition(i * 4.0f, 3.0f, 0.0f);
        }
        return { {"ok", true}, {"spawned", count} };
    });`,
    parameters: [
      {
        name: 'host',
        type: 'string',
        defaultValue: '"127.0.0.1"',
        meaning: {
          en: 'Local interface binding for the MCP bridge (keep loopback-only).',
          ml: 'MCP Server പ്രവർത്തിക്കുന്ന local address.',
        },
      },
      {
        name: 'port',
        type: 'uint16_t',
        defaultValue: '9847',
        meaning: {
          en: 'Local port serving MCP tool requests.',
          ml: 'MCP request-ുകൾ സ്വീകരിക്കുന്ന local port.',
        },
      },
    ],
    tags: ['mcp', 'server', 'ai', 'assistant', 'editor', 'automation', 'tools', 'v0.9'],
  },
];
