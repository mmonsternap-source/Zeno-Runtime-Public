# Zeno Runtime Public

Official prebuilt runtime distribution repository for **Zeno Engine** — a mobile-first 2D / 2.5D / 3D game engine and IDE.

## What Is This Repository?
This repository hosts **compiled, release-ready runtime artifacts and build templates** (such as Android runtime AAR libraries and Windows export templates) used by Zeno Engine's automated cloud and offline game export pipelines.

- **Purpose**: Automated dependency & template distribution for building standalone Android (APK / AAB) and Windows (EXE) games created with Zeno Engine.
- **Note on Source Code**: Engine source code is maintained in private repositories. This public repository contains distribution templates and prebuilt runtime binaries only.

## Supported Export Targets
- **Android**: Standalone `.apk` & Google Play `.aab` via cloud build workflow
- **Windows**: Offline standalone `.exe` package (LWJGL OpenGL 3.3 runtime parity)

## Usage
You do not need to clone or edit this repository manually. Zeno Engine automatically pulls the required runtime templates during **Publish / Export** inside the editor.

## License & Rights
© Chai Ming Feng. All rights reserved.

The prebuilt runtime binaries and templates in this repository are provided solely for packaging and distributing games created with Zeno Engine. Reverse engineering, decompiling, redistributing the standalone runtime templates as another engine, or unauthorized commercial resale of the engine runtime is not permitted.
