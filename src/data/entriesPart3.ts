import { ApiEntry } from '../types/api';

export const ENTRIES_PART_3: ApiEntry[] = [
  {
    id: 'input-keyboard-mouse',
    name: 'Input (Keyboard & Mouse)',
    signature: 'Input::isKeyPressed() / isKeyJustPressed()',
    kind: 'class',
    category: 'input',
    header: 'Input.h',
    source: 'builtin',
    whatItIs: {
      en: 'Static input polling API for desktop keyboard states (held vs single-frame press), mouse screen coordinates, button clicks, and scroll wheel deltas.',
      ml: 'കീബോർഡ് സ്റ്റേറ്റുകൾ (തുടർച്ചയായി അമർത്തിയത് vs ഒറ്റത്തവണ അമർത്തിയത്), മൗസ് പൊസിഷൻ, ബട്ടൺ ക്ലിക്കുകൾ, സ്ക്രോൾ വീൽ എന്നിവ വായിക്കാനുള്ള Input API.',
    },
    includedItems: ['isKeyPressed()', 'isKeyJustPressed()', 'getMousePosition()', 'isMousePressed()', 'getMouseWheel()'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene', 'UI'],
    howToUse: {
      en: [
        'Use isKeyPressed() for continuous movement (walking, driving, aiming).',
        'Use isKeyJustPressed() for one-shot actions (jumping, toggling pause, firing).',
        'Always multiply movement speed by dt inside update(dt).',
      ],
      ml: [
        'തുടർച്ചയായ ചലനങ്ങൾക്ക് (നടത്തം, ഓട്ടം) isKeyPressed() ഉപയോഗിക്കുക.',
        'ഒറ്റത്തവണ നടക്കുന്ന പ്രവൃത്തികൾക്ക് (ചാട്ടം, pause) isKeyJustPressed() ഉപയോഗിക്കുക.',
        'എല്ലായ്‌പ്പോഴും update(dt)-ൽ dt കൊണ്ട് ഗുണിക്കുക.',
      ],
    },
    luaCode: `-- Keyboard & mouse polling in Lua
if Input.isKeyPressed(Key.KEY_D) then
    vx = vx + speed * dt
end
if Input.isKeyJustPressed(Key.KEY_SPACE) then
    self:jump()
end

local mx, my = Input.getMousePosition()
if Input.isMousePressed(Mouse.MOUSE_BUTTON_1) then
    self:fireToward(mx, my)
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

if (Input::isKeyPressed(S_KEY_D)) {
    vx += speed * dt;
}
if (Input::isKeyJustPressed(S_KEY_SPACE)) {
    playerJump();
}
Vector2 mouse = Input::getMousePosition();
if (Input::isMousePressed(S_MOUSE_BUTTON_1)) {
    fireToward(mouse.x, mouse.y);
}`,
    parameters: [
      {
        name: 'keyCode',
        type: 'int',
        defaultValue: 'required',
        meaning: {
          en: 'Engine keyboard key constant (e.g. S_KEY_SPACE, S_KEY_W).',
          ml: 'എഞ്ചിൻ കീബോർഡ് കീ കോൺസ്റ്റന്റ് (ഉദാ: S_KEY_SPACE, S_KEY_W).',
        },
      },
      {
        name: 'button',
        type: 'int',
        defaultValue: 'MOUSE_BUTTON_1',
        meaning: {
          en: 'Mouse button identifier (1 = left, 2 = right, 3 = middle).',
          ml: 'മൗസ് ബട്ടൺ നമ്പർ (1 = left, 2 = right, 3 = middle).',
        },
      },
    ],
    tags: ['input', 'keyboard', 'mouse', 'scroll', 'isKeyPressed', 'isKeyJustPressed'],
  },
  {
    id: 'input-touch-gamepad',
    name: 'Input (Touch, Gamepad & Action Mapping)',
    signature: 'Input::getTouch() / getAxis() / mapAction()',
    kind: 'class',
    category: 'input',
    header: 'Input.h',
    source: 'builtin',
    whatItIs: {
      en: 'Cross-platform input layer handling Android/iOS multi-touch pointers, gamepad analog sticks/triggers with deadzones, and abstract Action Mapping so one gameplay script supports keyboard, touch, and controllers.',
      ml: 'Android/iOS multi-touch, ഗെയിംപാഡ് അനലോഗ് സ്റ്റിക്ക്/ബട്ടണുകൾ, ഒരു കോഡ് തന്നെ കീബോർഡ്, ടച്ച്, ഗെയിംപാഡ് എന്നിവയിൽ പ്രവർത്തിക്കാൻ സഹായിക്കുന്ന Action Mapping.',
    },
    includedItems: ['getTouchCount()', 'getTouchPosition()', 'getGamepadAxis()', 'mapAction()', 'isActionPressed()'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene', 'UI'],
    whereNote: {
      en: 'Essential for shipping a single codebase across Desktop, Android, iOS, and Web.',
      ml: 'Desktop, Android, iOS, Web എന്നിവയിൽ ഒരേ കോഡ് ഉപയോഗിക്കാൻ ഇത് നിർബന്ധമാണ്.',
    },
    howToUse: {
      en: [
        'Bind logical names like "jump" and "move_x" to keyboard, gamepad, and virtual touch buttons once inside init().',
        'Apply an analog stick deadzone (0.15–0.20) to prevent joystick drift.',
        'Track multi-touch fingers by pointer ID rather than assuming a single touch index.',
      ],
      ml: [
        'init()-ൽ "jump", "move_x" പോലുള്ള action പേരുകൾ കീബോർഡ്/ഗെയിംപാഡ്/ടച്ച് എന്നിവയുമായി ബന്ധിപ്പിക്കുക.',
        'Joystick drift ഒഴിവാക്കാൻ deadzone (0.15–0.20) നൽകുക.',
        'Multi-touch കൈകാര്യം ചെയ്യാൻ pointer ID ഉപയോഗിക്കുക.',
      ],
    },
    luaCode: `-- Map unified actions across keyboard, gamepad & touch
Input.mapAction("jump", { keys = { Key.KEY_SPACE }, gamepadButtons = { 0 } })
Input.setAxisDeadzone(0.18)

local moveX = Input.getGamepadAxis(0, 0) -- Left stick X
if Input.isActionPressed("jump") then
    self:jump()
end

for i = 0, Input.getTouchCount() - 1 do
    local t = Input.getTouch(i)
    -- Handle virtual joystick / action finger by t.id
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Input::mapAction("jump", S_KEY_SPACE, S_GAMEPAD_BUTTON_A);
Input::setAxisDeadzone(0.18f);

float moveX = Input::getGamepadAxis(0, S_GAMEPAD_AXIS_LEFT_X);
if (Input::isActionPressed("jump")) {
    playerJump();
}
for (int i = 0; i < Input::getTouchCount(); ++i) {
    TouchData t = Input::getTouch(i);
    handleTouch(t.id, t.position);
}`,
    parameters: [
      {
        name: 'actionName',
        type: 'string',
        defaultValue: 'required',
        meaning: {
          en: 'Logical gameplay action name (e.g. "jump", "fire", "pause").',
          ml: 'ഗെയിംപ്ലേ ആക്ഷൻ പേര് (ഉദാ: "jump", "fire", "pause").',
        },
      },
      {
        name: 'deadzone',
        type: 'float',
        defaultValue: '0.15',
        meaning: {
          en: 'Minimum analog stick tilt required before returning non-zero movement.',
          ml: 'ചലനം രേഖപ്പെടുത്താൻ വേണ്ട ഏറ്റവും കുറഞ്ഞ stick നീക്കം.',
        },
      },
      {
        name: 'touchId',
        type: 'int',
        defaultValue: '0',
        meaning: {
          en: 'Stable pointer ID tracking each active finger on Android/iOS screens.',
          ml: 'Android/iOS സ്ക്രീനിലെ ഓരോ വിരലിനെയും തിരിച്ചറിയുന്ന ID.',
        },
      },
    ],
    tags: ['input', 'touch', 'android', 'ios', 'gamepad', 'controller', 'action mapping'],
  },
  {
    id: 'audio-sfx-music',
    name: 'Audio (SFX, Music & Buses)',
    signature: 'Audio(scene) / AudioBus (SoLoud)',
    kind: 'class',
    category: 'audio',
    header: 'object/Audio.h',
    source: 'builtin',
    whatItIs: {
      en: 'Cross-platform audio playback powered by SoLoud for low-latency sound effects (SFX), streaming background music loops, volume/pitch/pan control, and mix buses (Master, Music, SFX, UI).',
      ml: 'SoLoud ഉപയോഗിക്കുന്ന ഓഡിയോ സിസ്റ്റം. വേഗത്തിലുള്ള SFX, background music ലൂപ്പിംഗ്, volume/pitch/pan നിയന്ത്രണം, mix buses (Master, Music, SFX, UI) എന്നിവ നൽകുന്നു.',
    },
    includedItems: ['loadAudio()', 'play()', 'setLooping()', 'setVolume()', 'setSpeed()', 'setPan()', 'AudioBus'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene', 'UI'],
    howToUse: {
      en: [
        'Use short WAV/OGG files loaded into memory for rapid SFX; stream long OGG music tracks.',
        'Route sounds into buses ("Music", "SFX", "UI") so players can adjust sliders independently.',
        'Slightly randomize pitch (0.94–1.06) on repeated footsteps or impacts to avoid ear fatigue.',
      ],
      ml: [
        'ചെറിയ SFX-ന് WAV/OGG memory-ൽ ലോഡ് ചെയ്യുക; നീണ്ട സംഗീതം stream ചെയ്യുക.',
        'Volume slider-ുകൾ വേവ്വേറെ നൽകാൻ "Music", "SFX", "UI" buses ഉപയോഗിക്കുക.',
        'ആവർത്തിക്കുന്ന ശബ്ദങ്ങൾക്ക് ചെറിയ pitch മാറ്റം (0.94–1.06) നൽകുക.',
      ],
    },
    luaCode: `-- Play looping music and pitch-varied SFX via buses
local bgm = Audio(self.scene)
bgm:loadAudio("audio/forest_theme.ogg")
bgm:setBus("Music")
bgm:setLooping(true)
bgm:setVolume(0.65)
bgm:play()

local sfx = Audio(self.scene)
sfx:loadAudio("audio/coin.wav")
sfx:setBus("SFX")
sfx:setPitch(0.95 + math.random() * 0.1)
sfx:setPan(0.2)
sfx:play()`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Audio bgm(&scene);
bgm.loadAudio("audio/forest_theme.ogg");
bgm.setBus("Music");
bgm.setLooping(true);
bgm.setVolume(0.65f);
bgm.play();

AudioSystem::setBusVolume("SFX", 0.85f);`,
    parameters: [
      {
        name: 'volume',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Linear gain multiplier (0.0 muted to 1.0 full; avoid >1.0 to prevent clipping).',
          ml: 'ശബ്ദ തീവ്രത (0.0 silent മുതൽ 1.0 normal വരെ).',
        },
      },
      {
        name: 'pitch',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Playback speed / pitch ratio (e.g. 0.95 slightly deeper, 1.1 higher).',
          ml: 'ശബ്ദത്തിന്റെ വേഗതയും പിച്ച് അനുപാതവും.',
        },
      },
      {
        name: 'pan',
        type: 'float',
        defaultValue: '0.0',
        meaning: {
          en: 'Stereo panning from -1.0 (left speaker) to +1.0 (right speaker).',
          ml: 'സ്റ്റീരിയോ ബാലൻസ്: -1.0 (ഇടത്) മുതൽ +1.0 (വലത്) വരെ.',
        },
      },
      {
        name: 'bus',
        type: 'string',
        defaultValue: '"Master"',
        meaning: {
          en: 'Target mixer bus group for unified settings volume sliders.',
          ml: 'സെറ്റിംഗ്സിലെ volume slider-ുമായി ബന്ധിപ്പിക്കുന്ന bus പേര്.',
        },
      },
    ],
    tags: ['audio', 'sound', 'sfx', 'music', 'bus', 'volume', 'pitch', 'pan', 'soloud'],
  },
  {
    id: 'audio-spatial-3d',
    name: 'Audio3D (Spatial Sound)',
    signature: 'Audio3D component (SoLoud 3D)',
    kind: 'component',
    category: 'audio',
    header: 'component/AudioComponent.h',
    source: 'builtin',
    whatItIs: {
      en: 'Positional 3D audio source that automatically pans and attenuates based on distance and orientation relative to the active Camera listener.',
      ml: 'ആക്റ്റീവ് Camera listener-ൽ നിന്നുള്ള ദൂരത്തിനും ദിശയ്ക്കും അനുസരിച്ച് ശബ്ദം ക്രമീകരിക്കുന്ന 3D spatial audio component.',
    },
    includedItems: ['setMinMaxDistance()', 'setAttenuation()', 'setDopplerFactor()', 'setListener()'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene'],
    howToUse: {
      en: [
        'Attach Audio to a 3D world entity and enable 3D spatial positioning.',
        'Set minDistance (full volume) and maxDistance (silent cutoff) to match room/world scale.',
        'Ensure your active Camera is marked as the audio listener.',
      ],
      ml: [
        '3D entity-യിൽ Audio ചേർത്ത് spatial mode ഓൺ ചെയ്യുക.',
        'പൂർണ്ണ ശബ്ദത്തിനുള്ള minDistance-ഉം ശബ്ദം അവസാനിക്കുന്ന maxDistance-ഉം നൽകുക.',
        'ക്യാമറ audio listener ആയി സജ്ജമാക്കിയിട്ടുണ്ടെന്ന് ഉറപ്പാക്കുക.',
      ],
    },
    luaCode: `-- Configure a campfire 3D spatial audio emitter
local fireAudio = Audio(self.scene)
fireAudio:loadAudio("audio/campfire_loop.ogg")
fireAudio:set3DEnabled(true)
fireAudio:setMinMaxDistance(2.0, 22.0)
fireAudio:setLooping(true)
fireAudio:play()`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Audio fireAudio(&scene);
fireAudio.loadAudio("audio/campfire_loop.ogg");
fireAudio.set3DEnabled(true);
fireAudio.setMinMaxDistance(2.0f, 22.0f);
fireAudio.setLooping(true);
fireAudio.play();`,
    parameters: [
      {
        name: 'minDistance',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Distance in meters inside which audio plays at full unattenuated volume.',
          ml: 'പൂർണ്ണ ശബ്ദം കേൾക്കാവുന്ന ദൂരം (മീറ്ററിൽ).',
        },
      },
      {
        name: 'maxDistance',
        type: 'float',
        defaultValue: '50.0',
        meaning: {
          en: 'Distance beyond which the sound fades completely or clamps.',
          ml: 'ശബ്ദം തീരെ കുറയുന്ന പരമാവധി ദൂരം (മീറ്ററിൽ).',
        },
      },
    ],
    tags: ['audio', '3d', 'spatial', 'attenuation', 'listener', 'soloud', 'sound'],
  },
  {
    id: 'ui-widgets-controls',
    name: 'UI Widgets (Button, Label, Panel, Bar, Input)',
    signature: 'Button / Text / Panel / ProgressBar / TextEdit',
    kind: 'class',
    category: 'ui-gui',
    header: 'object/ui/UI.h',
    source: 'builtin',
    whatItIs: {
      en: 'Core retained-mode GUI widget set for menus, HUDs, inventory grids, health bars, settings dialogs, and text input fields with custom TTF/OTF font rendering.',
      ml: 'മെനുകൾ, HUD, health bar, settings dialogs, text inputs എന്നിവ നിർമ്മിക്കാനുള്ള UI widget-കൾ (Button, Text, Panel, ProgressBar, TextEdit).',
    },
    includedItems: ['Button', 'Text', 'Panel', 'ProgressBar', 'TextEdit', 'setFont()', 'onClick'],
    whereToUse: ['UI', 'Lua Script', 'C++ Script', '2D Scene', '3D Scene'],
    howToUse: {
      en: [
        'Create widgets attached to the Scene UI layer and assign a clean TTF/OTF font.',
        'Wire onClick / onTextChanged callbacks for buttons and input fields.',
        'Update ProgressBar values smoothly for health, stamina, or loading progress.',
      ],
      ml: [
        'Scene UI layer-ൽ widget-കൾ നിർമ്മിച്ച് TTF/OTF font നൽകുക.',
        'Button-നും input-നും onClick / onTextChanged callbacks ബന്ധിപ്പിക്കുക.',
        'Health, stamina എന്നിവയ്ക്കായി ProgressBar value അപ്‌ഡേറ്റ് ചെയ്യുക.',
      ],
    },
    luaCode: `-- Build a HUD health bar and clickable pause button
local hpBar = ProgressBar(self.scene)
hpBar:setSize(220, 20)
hpBar:setValue(0.82)

local btn = Button(self.scene)
btn:setLabel("Resume")
btn:setSize(140, 44)
btn:setOnClick(function()
    self:resumeGame()
end)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Button btn(&scene);
btn.setLabel("Resume");
btn.setFont("fonts/ui_medium.ttf");
btn.setSize(140, 44);
btn.onClick = []() {
    Engine::setPaused(false);
};`,
    parameters: [
      {
        name: 'label',
        type: 'string',
        defaultValue: '""',
        meaning: {
          en: 'Visible text rendered inside a Button or Text widget.',
          ml: 'Button അല്ലെങ്കിൽ Text-ൽ കാണിക്കുന്ന വാചകം.',
        },
      },
      {
        name: 'value',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Normalized ProgressBar fill ratio from 0.0 to 1.0.',
          ml: 'ProgressBar നിറയേണ്ട അളവ് (0.0 മുതൽ 1.0 വരെ).',
        },
      },
      {
        name: 'font',
        type: 'string',
        defaultValue: 'default',
        meaning: {
          en: 'Asset path to a TTF/OTF font file (include fallback glyphs for Malayalam/CJK).',
          ml: 'TTF/OTF ഫോണ്ട് ഫയലിന്റെ path.',
        },
      },
    ],
    tags: ['ui', 'gui', 'button', 'label', 'panel', 'progress bar', 'text input', 'font', 'hud'],
  },
  {
    id: 'ui-layout-anchoring',
    name: 'UILayout (Anchors & Responsive Scaling)',
    signature: 'AnchorPreset / Engine::setScalingMode()',
    kind: 'component',
    category: 'ui-gui',
    header: 'component/UILayoutComponent.h',
    source: 'builtin',
    whatItIs: {
      en: 'Anchor-based responsive layout rules that keep HUD elements pinned cleanly to corners, edges, or safe areas across ultrawide monitors, 16:9 laptops, and notched mobile phones.',
      ml: 'Ultrawide മോണിറ്ററുകൾ, ലാപ്ടോപ്പുകൾ, notch ഉള്ള ഫോണുകൾ എന്നിവയിലെല്ലാം HUD/UI ശരിയായ സ്ഥാനത്ത് നിലനിർത്താനുള്ള anchor & responsive scaling system.',
    },
    includedItems: ['AnchorPreset', 'Margin', 'SafeArea', 'FITWIDTH', 'FITHEIGHT', 'STRETCH'],
    whereToUse: ['UI', 'Lua Script', 'C++ Script', '2D Scene', '3D Scene'],
    howToUse: {
      en: [
        'Anchor corners explicitly (e.g. TOP_LEFT for health, TOP_RIGHT for minimap, BOTTOM_CENTER for subtitles).',
        'Set a virtual reference canvas resolution (e.g. 1280×720) with FIT_HEIGHT or FIT_WIDTH scaling.',
        'Respect mobile safe-area insets on Android/iOS so buttons never sit under camera cutouts.',
      ],
      ml: [
        'Health (TOP_LEFT), minimap (TOP_RIGHT), subtitles (BOTTOM_CENTER) എന്നിങ്ങനെ anchor നൽകുക.',
        '1280×720 പോലൊരു reference resolution നൽകി scaling mode സെറ്റ് ചെയ്യുക.',
        'Android/iOS-ൽ camera notch ഒഴിവാക്കാൻ safe-area margin ഉപയോഗിക്കുക.',
      ],
    },
    luaCode: `-- Pin HUD panel to top-left with safe margins
local hud = Panel(self.scene)
hud:setAnchorPreset(AnchorPreset.TOP_LEFT)
hud:setMargins(16, 16, 0, 0)
Engine.setScalingMode(Scaling.FITHEIGHT)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Engine::setCanvasSize(1280, 720);
Engine::setScalingMode(Scaling::FITHEIGHT);

Panel hud(&scene);
hud.setAnchorPreset(AnchorPreset::TOP_LEFT);
hud.setMargins(16, 16, 0, 0);`,
    parameters: [
      {
        name: 'anchorPreset',
        type: 'AnchorPreset',
        defaultValue: 'TOP_LEFT',
        meaning: {
          en: 'Viewport attachment point (TOP_LEFT, CENTER, BOTTOM_RIGHT, STRETCH_ALL).',
          ml: 'സ്ക്രീനിൽ UI ഉറപ്പിച്ചു നിർത്തേണ്ട മൂല/ഭാഗം.',
        },
      },
      {
        name: 'scalingMode',
        type: 'Scaling',
        defaultValue: 'FITHEIGHT',
        meaning: {
          en: 'Determines how the virtual canvas scales to differing aspect ratios.',
          ml: 'വ്യത്യസ്ത screen aspect ratio-കളിൽ canvas വലിപ്പം മാറുന്ന രീതി.',
        },
      },
    ],
    tags: ['ui', 'gui', 'anchor', 'responsive', 'scaling', 'aspect ratio', 'safe area', 'mobile'],
  },
  {
    id: 'storage-save-json',
    name: 'File I/O & JSON Save/Load',
    signature: 'FileData / Json::parse() / getUserDataPath()',
    kind: 'class',
    category: 'data-storage',
    header: 'io/FileData.h',
    source: 'builtin',
    whatItIs: {
      en: 'Cross-platform file reading/writing targeting writable user save directories (never the read-only install folder) paired with JSON serialization for settings, high scores, and level progress.',
      ml: 'Settings, high scores, level progress എന്നിവ സുരക്ഷിതമായി സൂക്ഷിക്കാനുള്ള cross-platform File I/O & JSON serialization API.',
    },
    includedItems: ['getUserDataPath()', 'saveText()', 'loadText()', 'writeAtomic()', 'Json.encode/decode'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene', 'UI'],
    howToUse: {
      en: [
        'Always write save files under File.getUserDataPath() — game asset folders are read-only on Android, iOS, macOS, and HTML5.',
        'Include a "version" field inside your save JSON so future updates can migrate old saves cleanly.',
        'Write to a temporary file first and rename (atomic swap) to prevent corruption on crash.',
      ],
      ml: [
        'എല്ലായ്‌പ്പോഴും File.getUserDataPath()-ൽ മാത്രം save ചെയ്യുക (Android/iOS/HTML5 asset folder read-only ആണ്).',
        'ഭാവി അപ്‌ഡേറ്റുകൾക്ക് എളുപ്പമാകാൻ JSON-ൽ "version" ഫീൽഡ് ചേർക്കുക.',
        'ക്രാഷ് ആയാൽ ഡാറ്റ നഷ്ടപ്പെടാതിരിക്കാൻ temp file വഴി atomic save ചെയ്യുക.',
      ],
    },
    luaCode: `-- Save and load player progress safely as JSON
local savePath = File.getUserDataPath() .. "/save.json"
local payload = Json.encode({
    version = 1,
    highScore = 4250,
    level = 3,
    musicVolume = 0.7
})
File.writeAtomic(savePath, payload)

if File.exists(savePath) then
    local data = Json.decode(File.readText(savePath))
    self.level = data.level or 1
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

std::string path = File::getUserDataPath() + "/save.json";
Json save = {
    {"version", 1},
    {"highScore", 4250},
    {"level", 3}
};
File::writeAtomic(path, save.dump(2));`,
    parameters: [
      {
        name: 'path',
        type: 'string',
        defaultValue: 'required',
        meaning: {
          en: 'Writable path returned by getUserDataPath() (maps to IndexedDB on HTML5).',
          ml: 'getUserDataPath() നൽകുന്ന writable file path.',
        },
      },
      {
        name: 'version',
        type: 'int',
        defaultValue: '1',
        meaning: {
          en: 'Schema version number inside your JSON enabling safe future migrations.',
          ml: 'ഭാവിയിൽ പഴയ save ഫയൽ മാറ്റാൻ സഹായിക്കുന്ന version നമ്പർ.',
        },
      },
    ],
    tags: ['data', 'storage', 'save', 'load', 'file', 'io', 'json', 'persistence', 'scores'],
  },
  {
    id: 'storage-assets-runtime',
    name: 'AssetManager (Runtime Load & Unload)',
    signature: 'AssetManager::load() / unload()',
    kind: 'system',
    category: 'data-storage',
    header: 'pool/TexturePool.h',
    source: 'builtin',
    whatItIs: {
      en: 'Centralized asset pool caching textures, meshes, audio clips, fonts, and scenes by path so repeated requests reuse GPU memory and unused level assets can be freed cleanly.',
      ml: 'Textures, meshes, audio, fonts എന്നിവ path അനുസരിച്ച് cache ചെയ്യുകയും, ആവശ്യമില്ലാത്ത ലെവൽ ഫയലുകൾ unload ചെയ്യുകയും ചെയ്യുന്ന AssetManager.',
    },
    includedItems: ['preload()', 'loadAsync()', 'unload()', 'clearUnused()', 'exists()'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene'],
    howToUse: {
      en: [
        'Preload heavy meshes and textures during a loading screen to prevent mid-combat stutters.',
        'Call clearUnused() during scene transitions to reclaim VRAM on mobile devices.',
        'Always verify asset paths use forward slashes (/) for cross-platform case-sensitive compatibility.',
      ],
      ml: [
        'ഗെയിമിനിടയിലെ lag ഒഴിവാക്കാൻ loading screen-ൽ വലിയ textures/meshes preload ചെയ്യുക.',
        'മൊബൈലിൽ മെമ്മറി ലാഭിക്കാൻ scene മാറുമ്പോൾ clearUnused() വിളിക്കുക.',
        'എല്ലാ path-കളിലും forward slash (/) മാത്രം ഉപയോഗിക്കുക.',
      ],
    },
    luaCode: `-- Preload assets for the next level and free unused memory
AssetManager.clearUnused()
AssetManager.preload("models/boss.gltf")
AssetManager.preload("textures/arena_albedo.png")`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

AssetManager::clearUnused();
AssetManager::preload("models/boss.gltf");
AssetManager::preload("textures/arena_albedo.png");`,
    parameters: [
      {
        name: 'assetPath',
        type: 'string',
        defaultValue: 'required',
        meaning: {
          en: 'Relative forward-slash asset path inside the project assets directory.',
          ml: 'assets ഫോൾഡറിനുള്ളിലെ forward-slash path.',
        },
      },
    ],
    tags: ['data', 'storage', 'assets', 'preload', 'unload', 'memory', 'loading'],
  },
  {
    id: 'camera-follow-shake',
    name: 'Camera (Follow, Lerp, Shake & Aspect)',
    signature: 'Camera(scene) / lookAt() / setShake()',
    kind: 'class',
    category: 'camera-export',
    header: 'object/Camera.h',
    source: 'builtin',
    whatItIs: {
      en: '2D orthographic and 3D perspective Camera controller supporting smooth frame-rate-independent lerp follow, decaying screen shake impulses, field-of-view tuning, and viewport aspect handling.',
      ml: 'Smooth lerp follow, screen shake, FOV, aspect ratio എന്നിവ പിന്തുണയ്ക്കുന്ന 2D/3D Camera controller.',
    },
    includedItems: ['CAMERA_2D', 'CAMERA_PERSPECTIVE', 'setPosition()', 'lookAt()', 'setFOV()', 'shake()'],
    whereToUse: ['Lua Script', 'C++ Script', '2D Scene', '3D Scene'],
    howToUse: {
      en: [
        'Use exponential lerp (1 - exp(-speed * dt)) for smooth camera follow regardless of monitor FPS.',
        'Trigger short decaying screen shake impulses on explosions or heavy landings.',
        'Keep nearClip >= 0.1 on 3D cameras to preserve depth-buffer precision and avoid Z-fighting.',
      ],
      ml: [
        'FPS വ്യത്യാസമില്ലാത്ത smooth follow ലഭിക്കാൻ exponential lerp ഉപയോഗിക്കുക.',
        'സ്ഫോടനങ്ങൾക്കും മറ്റും ചെറിയ screen shake നൽകുക.',
        'Z-fighting ഒഴിവാക്കാൻ 3D camera nearClip 0.1 അല്ലെങ്കിൽ അതിന് മുകളിൽ വെക്കുക.',
      ],
    },
    luaCode: `-- Smooth frame-rate-independent camera follow + shake
local alpha = 1.0 - math.exp(-7.0 * dt)
local cur = self.cam:getPosition()
local goal = self.player:getPosition()
self.cam:setPosition(
    cur.x + (goal.x - cur.x) * alpha,
    cur.y + (goal.y + 3.0 - cur.y) * alpha,
    cur.z + (goal.z + 10.0 - cur.z) * alpha
)
self.cam:lookAt(goal.x, goal.y + 1.2, goal.z)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Camera cam(&scene);
cam.setType(CameraType::CAMERA_PERSPECTIVE);
cam.setPerspective(60.0f, Engine::getAspectRatio(), 0.1f, 300.0f);
cam.setPosition(0.0f, 4.0f, 10.0f);
cam.lookAt(0.0f, 1.2f, 0.0f);
scene.setCamera(&cam);`,
    parameters: [
      {
        name: 'fov',
        type: 'float',
        defaultValue: '60.0°',
        meaning: {
          en: 'Vertical field of view in degrees for 3D perspective cameras.',
          ml: '3D ക്യാമറയുടെ vertical field of view കോൺ (degrees).',
        },
      },
      {
        name: 'nearClip / farClip',
        type: 'float',
        defaultValue: '0.1 / 300.0',
        meaning: {
          en: 'Depth frustum bounds; keep nearClip >= 0.1 to prevent Z-fighting.',
          ml: 'ദൃശ്യമാകുന്ന ഏറ്റവും അടുത്തതും ദൂരമുള്ളതുമായ പരിധി.',
        },
      },
      {
        name: 'shakeIntensity',
        type: 'float',
        defaultValue: '0.0',
        meaning: {
          en: 'Decaying camera offset amplitude applied during impacts.',
          ml: 'Screen shake-ന്റെ തീവ്രത.',
        },
      },
    ],
    tags: ['camera', 'follow', 'lerp', 'shake', 'fov', 'viewport', 'aspect ratio', 'export'],
  },
  {
    id: 'lighting-shadows-basic',
    name: 'Light (Directional, Point, Spot & Shadows)',
    signature: 'Light(scene) / setShadows()',
    kind: 'class',
    category: 'camera-export',
    header: 'object/Light.h',
    source: 'builtin',
    whatItIs: {
      en: 'Core scene lighting API for Directional (sun/moon), Point (lamps/torches), and Spot (flashlights/headlights) lights with configurable color, intensity, attenuation range, and shadow maps.',
      ml: 'Directional (സൂര്യൻ), Point (വിളക്ക്), Spot (ടോർച്ച്) ലൈറ്റുകളും shadow map നിയന്ത്രണങ്ങളും നൽകുന്ന Light API.',
    },
    includedItems: ['DIRECTIONAL', 'POINT', 'SPOT', 'setShadows()', 'setShadowMapSize()', 'setIntensity()'],
    whereToUse: ['Lua Script', 'C++ Script', '3D Scene'],
    howToUse: {
      en: [
        'Use one Directional light for outdoor sun/moon lighting and shadows.',
        'Keep shadow-map resolution tuned by platform (2048 desktop, 1024 mobile/HTML5).',
        'Pair multiple Point/Spot lights with Clustered Lighting to maintain smooth frame rates.',
      ],
      ml: [
        'പുറത്തുള്ള വെളിച്ചത്തിനും നിഴലിനും ഒരു Directional light ഉപയോഗിക്കുക.',
        'പ്ലാറ്റ്‌ഫോമിന് അനുസരിച്ച് shadow map size (desktop 2048, mobile 1024) നൽകുക.',
        'കൂടുതൽ ലൈറ്റുകൾക്കൊപ്പം Clustered Lighting ഓൺ ചെയ്യുക.',
      ],
    },
    luaCode: `-- Create a warm sunlight directional light with soft shadows
local sun = Light(self.scene)
sun:setType(LightType.DIRECTIONAL)
sun:setDirection(-0.5, -1.0, -0.3)
sun:setColor(1.0, 0.96, 0.88)
sun:setIntensity(2.4)
sun:setShadows(true)`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

Light sun(&scene);
sun.setType(LightType::DIRECTIONAL);
sun.setDirection(Vector3(-0.5f, -1.0f, -0.3f));
sun.setColor(Vector3(1.0f, 0.96f, 0.88f));
sun.setIntensity(2.4f);
sun.setShadows(true);`,
    parameters: [
      {
        name: 'intensity',
        type: 'float',
        defaultValue: '1.0',
        meaning: {
          en: 'Light brightness multiplier in linear HDR units.',
          ml: 'പ്രകാശത്തിന്റെ തീവ്രത.',
        },
      },
      {
        name: 'shadows',
        type: 'bool',
        defaultValue: 'false',
        meaning: {
          en: 'Enables shadow-map generation (keep off on secondary fill lights).',
          ml: 'നിഴൽ (shadow) ഓൺ/ഓഫ് ചെയ്യാൻ.',
        },
      },
    ],
    tags: ['camera', 'lighting', 'light', 'shadows', 'directional', 'point', 'spot', 'export'],
  },
  {
    id: 'export-multiplatform',
    name: 'Multi-Platform Export (Desktop, Mobile & Web)',
    signature: 'Editor Export: Win / Linux / macOS / Android / iOS / HTML5',
    kind: 'tool',
    category: 'camera-export',
    header: 'Editor Export Pipeline',
    source: 'builtin',
    whatItIs: {
      en: 'Cross-platform build & packaging pipeline exporting the same Doriax project to Windows, Linux (plus headless dedicated server), macOS, Android (APK/AAB), iOS (Xcode), and HTML5 (WebAssembly/WebGL).',
      ml: 'ഒരൊറ്റ Doriax പ്രോജക്റ്റ് Windows, Linux, macOS, Android (APK/AAB), iOS, HTML5 (WebAssembly) എന്നിവയിലേക്ക് എക്സ്പോർട്ട് ചെയ്യാനുള്ള build pipeline.',
    },
    includedItems: ['Windows', 'Linux', 'macOS', 'Android', 'iOS', 'HTML5 / WASM'],
    whereToUse: ['Editor Tool', '2D Scene', '3D Scene', 'Multiplayer'],
    howToUse: {
      en: [
        'Use exact-case forward-slash asset paths — Linux, Android, iOS, and HTML5 are case-sensitive.',
        'Android/iOS: provide app icons, package ID, signing keystore/provisioning, and respect safe-area insets.',
        'HTML5: keep initial asset bundles small, prefer OGG/compressed textures, and note audio unlocks after first user tap.',
      ],
      ml: [
        'എല്ലാ asset path-കളിലും കൃത്യമായ case-ഉം forward slash (/) ഉം ഉപയോഗിക്കുക.',
        'Android/iOS: icons, package ID, signing keys, safe-area എന്നിവ ക്രമീകരിക്കുക.',
        'HTML5: ആദ്യ bundle ചെറുതാക്കി വയ്ക്കുക; ആദ്യ user click-ന് ശേഷമേ browser audio പ്രവർത്തിക്കൂ.',
      ],
    },
    luaCode: `-- Branch lightweight quality defaults by runtime platform
local platform = Engine.getPlatform()
if platform == "android" or platform == "ios" or platform == "html5" then
    self.scene:getRenderSystem():setShadowMapSize(1024)
else
    self.scene:getRenderSystem():setShadowMapSize(2048)
end`,
    cppCode: `#include "Doriax.h"
using namespace doriax;

const Platform p = Engine::getPlatform();
if (p == Platform::ANDROID || p == Platform::IOS || p == Platform::HTML5) {
    scene.getRenderSystem().setShadowMapSize(1024);
} else {
    scene.getRenderSystem().setShadowMapSize(2048);
}`,
    parameters: [
      {
        name: 'platform',
        type: 'Platform',
        defaultValue: 'runtime detected',
        meaning: {
          en: 'Returns WINDOWS, LINUX, MACOS, ANDROID, IOS, or HTML5.',
          ml: 'WINDOWS, LINUX, MACOS, ANDROID, IOS, അല്ലെങ്കിൽ HTML5 എന്ന് നൽകുന്നു.',
        },
      },
      {
        name: 'shadowMapSize',
        type: 'int',
        defaultValue: '2048',
        meaning: {
          en: 'Texture resolution for shadow maps (1024 recommended for mobile/web).',
          ml: 'Shadow map റെസല്യൂഷൻ (മൊബൈലിനും വെബ്ബിനും 1024 ഉത്തമം).',
        },
      },
    ],
    tags: ['export', 'build', 'windows', 'linux', 'macos', 'android', 'ios', 'html5', 'wasm', 'camera-export'],
  },
];
