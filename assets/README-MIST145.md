<!-- ==========================================================
     MIST GOAT | GitHub Profile README
     Repository: MIST145/MIST145
     ========================================================== -->

<p align="center">
  <img src="assets/mist-goat-workstation.jpg" alt="MIST GOAT development workstation" width="100%" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=23&duration=2600&pause=700&color=007BFF&center=true&vCenter=true&width=1000&lines=FiveM+Systems+Developer;Lua+Client+%26+Server+Engineer;ESX-Legacy+%26+Framework+Engineering;Developer+Tools+%26+NUI+Systems;Performance+First.+Functionality+Always." alt="FiveM Systems Developer · Lua Engineer · Developer Tools" />
</p>

<h1 align="center">MIST GOAT</h1>

<p align="center">
  <strong>FiveM Systems Developer · Lua Engineer · Developer Tools Architect</strong>
</p>

<p align="center">
  I don't ship scripts. I ship <strong>systems that survive scale</strong>.
</p>

<p align="center">
  <a href="https://mist145.github.io/">
    <img src="https://img.shields.io/badge/PORTFOLIO-Visit%20Website-007BFF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" />
  </a>
  <a href="https://github.com/MIST145">
    <img src="https://img.shields.io/badge/GITHUB-MIST145-111827?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <img src="https://img.shields.io/badge/DISCORD-mist__goat-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord: mist_goat" />
  <img src="https://komarev.com/ghpvc/?username=MIST145&style=for-the-badge&color=007BFF&label=PROFILE+VIEWS" alt="Profile views" />
</p>

---

## PROFILE

I'm **MIST GOAT**, a developer focused on engineering complete, modular and maintainable systems for **FiveM and the wider GTA V development ecosystem**.

My work covers Lua client/server development, framework integration, gameplay mechanics, vehicle and entity systems, NUI interfaces, developer utilities, asset workflows, code restoration and performance-oriented resource architecture.

I look beyond an isolated script. I pay attention to how every part works together: framework APIs, inventory, targeting, database persistence, network ownership, entity synchronization, user interface, permissions and resource lifecycle.

The objective is to build systems that are understandable, extensible, reliable and suitable for real server environments.

## ENGINEERING AREAS

### 01 / FiveM resource architecture

- Complete resource structure across `fxmanifest.lua`, shared configuration, client, server, UI and database layers.
- Event-driven client/server communication, callbacks, exports, commands and state synchronization.
- Networked entity management, player state, vehicle handling and multiplayer-safe interactions.
- Dependency integration, configuration design, diagnostics and resource lifecycle management.
- Modular code intended to support new features without rewriting the entire resource.

### 02 / Framework integration and conversion

**Primary focus: ESX-Legacy**, with experience and integration work involving QBCore, QBox and vRP.

- Feature-preserving migrations from QBCore, QBox or vRP to ESX-Legacy.
- Framework adapters that separate core-specific logic from the resource's actual gameplay features.
- Current ESX patterns such as `exports['es_extended']:getSharedObject()` and `@es_extended/imports.lua` where appropriate.
- Player data and job handling through ESX player APIs and lifecycle events.
- Server callbacks, client callbacks and commands using the ESX registration and trigger patterns.
- Integration with `ox_lib`, `ox_target`, `ox_inventory` and `oxmysql`.
- Database adaptation, including ESX vehicle ownership conventions such as `owned_vehicles` when applicable.

A conversion should preserve the original resource's behaviour, events, exports, permissions, persistence and user experience. Replacing a framework is not a reason to silently remove features.

### 03 / Vehicle, towing and mechanical systems

- Tow trucks, trailers, flatbeds, vehicle recovery and multi-vehicle interaction flows.
- Mobile and fixed ramps, configurable props, doors, winches and attach/detach mechanics.
- Bone-aware attachment logic, model-specific offsets, rotations and positioning.
- Configurable model profiles so different trailer or flatbed models can use different props and attachment data.
- Network synchronization and entity ownership considerations for multiplayer use.
- Feature-specific configuration, allowing a model to support only the mechanics it actually needs.

### 04 / NUI and in-game user experience

- Custom interfaces built with HTML, CSS and JavaScript for FiveM's NUI/CEF environment.
- Responsive interfaces for desktop and mobile-oriented developer utilities.
- Interaction flows using `ox_lib` menus, dialogs, callbacks, progress interfaces and notifications.
- `ox_target` interaction systems for entities, vehicles, props and world locations.
- Configuration editors and in-game tools that reduce the need to edit large configuration files manually.
- UI/resource lifecycle handling, including focus management and cleanup when a resource stops.

### 05 / Developer tools and asset workflows

- In-game command discovery and command-browser concepts covering client, server and library-based registration patterns.
- Prop, entity, vehicle, model and bone inspection utilities.
- Resource scanners, file analysis, model-list conversion and configuration generators.
- GTA V/FiveM asset workflows involving formats and resources such as YDR and YTYP, alongside related model and metadata inspection.
- Lua source analysis, decompiler-artifact cleanup and restoration workflows that preserve real program behaviour.
- Standalone browser-based utilities for file handling, image workflows, conversion and development support.

<p align="center">
  <img src="assets/mist-toolkit-showcase.jpg" alt="MIST Toolkit - FiveM Developer Tools" width="100%" />
</p>

### 06 / Performance, reliability and security

- Event-driven logic instead of unnecessary high-frequency loops.
- Efficient client/server workloads and careful network event usage.
- Entity, object, blip, target and NUI cleanup during resource shutdown.
- Server-side validation of sensitive actions, permissions and client-provided data.
- Clear trust boundaries between client and server code.
- Dependency and database handling designed to avoid hidden failures.
- Avoidance of unexplained remote code loaders, concealed execution paths and unsafe trust in client input.

---

## FRAMEWORK AND DEVELOPMENT STACK

<p align="center">
  <img src="https://img.shields.io/badge/Lua-2C2D72?style=for-the-badge&logo=lua&logoColor=white" alt="Lua" />
  <img src="https://img.shields.io/badge/FiveM-007BFF?style=for-the-badge" alt="FiveM" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/SQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="SQL" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ESX--Legacy-007BFF?style=for-the-badge" alt="ESX-Legacy" />
  <img src="https://img.shields.io/badge/QBCore-2D3748?style=for-the-badge" alt="QBCore" />
  <img src="https://img.shields.io/badge/QBox-374151?style=for-the-badge" alt="QBox" />
  <img src="https://img.shields.io/badge/vRP-4B5563?style=for-the-badge" alt="vRP" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ox__lib-007BFF?style=for-the-badge" alt="ox_lib" />
  <img src="https://img.shields.io/badge/ox__target-007BFF?style=for-the-badge" alt="ox_target" />
  <img src="https://img.shields.io/badge/ox__inventory-007BFF?style=for-the-badge" alt="ox_inventory" />
  <img src="https://img.shields.io/badge/oxmysql-007BFF?style=for-the-badge" alt="oxmysql" />
  <img src="https://img.shields.io/badge/NUI%20%2F%20CEF-111827?style=for-the-badge" alt="NUI / CEF" />
</p>

**Core languages:** Lua, JavaScript, HTML, CSS and SQL.  
**FiveM ecosystem:** ESX-Legacy, QBCore, QBox, vRP, ox_lib, ox_target, ox_inventory and oxmysql.  
**Development workflows:** Git, GitHub, resource analysis, Lua restoration, GTA V asset inspection and standalone development utilities.

---

## SYSTEMS I BUILD

| System domain | Engineering focus |
|---|---|
| FiveM gameplay resources | Modular client/server systems, interactions, persistence and configuration. |
| Framework migrations | Behaviour-preserving conversions and framework-specific adapters. |
| Vehicle recovery | Tow trucks, trailers, flatbeds, ramps, winches and vehicle attachment flows. |
| Developer toolkits | Resource inspection, command discovery, model utilities and configuration tools. |
| NUI applications | Custom interfaces, in-game editors and responsive browser-based tools. |
| Asset workflows | Model discovery, file scanning, metadata inspection and conversion utilities. |
| Code restoration | Lua analysis and restoration while preserving the original logic and interfaces. |
| Performance and security | Efficient execution, network discipline, validation and lifecycle cleanup. |

## HOW I APPROACH DEVELOPMENT

1. **Understand the original behaviour.** Map commands, events, callbacks, exports, permissions, configuration, database usage and dependencies before changing an existing resource.
2. **Preserve functionality.** Framework conversions and refactors should not silently remove features or change established gameplay flows.
3. **Keep responsibilities separated.** Use clear client, server, shared, framework-adapter, UI and persistence boundaries.
4. **Make systems extensible.** Prefer configuration-driven models, feature profiles and reusable modules over hard-coded one-off logic.
5. **Treat networking as part of the design.** Validate sensitive operations on the server and account for entity ownership and synchronization.
6. **Protect the resource lifecycle.** Clean up spawned entities, props, targets, blips, NUI focus, handlers and other temporary state.
7. **Deliver maintainable source.** Keep dependencies explicit, configuration understandable and implementation free of unexplained placeholders.
8. **Verify the result.** Check integration points, expected behaviour, failure paths and compatibility instead of judging a resource only by whether it starts.

---

## MIST DEVELOPMENT VISUALS

<p align="center">
  <img src="assets/01.png" alt="MIST GOAT visual showcase 01" width="32%" />
  <img src="assets/02.png" alt="MIST GOAT visual showcase 02" width="32%" />
  <img src="assets/03.png" alt="MIST GOAT visual showcase 03" width="32%" />
</p>

<p align="center">
  <img src="assets/mist-fivem-studio.jpg" alt="MIST FiveM Studio" width="72%" />
</p>

---

## GITHUB ACTIVITY

<p align="center">
  <img height="175" src="https://github-readme-stats.vercel.app/api?username=MIST145&show_icons=true&include_all_commits=true&hide_border=true&bg_color=0A0D14&title_color=007BFF&icon_color=007BFF&text_color=C9D1D9" alt="MIST145 GitHub statistics" />
  <img height="175" src="https://github-readme-stats.vercel.app/api/top-langs/?username=MIST145&layout=compact&hide_border=true&bg_color=0A0D14&title_color=007BFF&text_color=C9D1D9" alt="Most used languages" />
</p>

---

## ACCOUNTS AND CONTACT

| Platform | Profile |
|---|---|
| Main GitHub | [github.com/MIST145](https://github.com/MIST145) |
| Portfolio | [mist145.github.io](https://mist145.github.io/) |
| Legacy GitHub | [github.com/Mistextreme](https://github.com/Mistextreme) |
| Discord | `mist_goat` |

For FiveM systems, framework integration, tooling and technical collaboration, use the contact details above.

---

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=19&duration=2800&pause=900&color=007BFF&center=true&vCenter=true&width=900&lines=ENGINEER+THE+SYSTEM.;NOT+JUST+THE+SCRIPT." alt="Engineer the system. Not just the script." />
</p>

<p align="center">
  <strong>MIST GOAT · MIST145</strong><br />
  <sub>FiveM Systems Development · Lua Engineering · Tools · Performance · Reliability</sub>
</p>
