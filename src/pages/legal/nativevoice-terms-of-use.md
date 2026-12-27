---
title: PocketAloud Terms of Use
description: Rules for using PocketAloud and its synthetic speech, plus licenses for the Android app, speech models and voices.
layout: ../../layouts/BlogPostLayout.astro
---

Last updated December 27, 2026

[PocketAloud](https://pocketaloud.com/) is the new name for NativeVoice, originally called Englisay. You may still see an earlier name on Google Play or on your device.

## Using synthetic speech

PocketAloud uses AI to turn text into speech on your Android device. These terms apply to your use of the app and the audio it generates.

## AI usage restrictions

You may not use PocketAloud or its output to do any of the following.

- Break the law, impersonate someone or deceive others.
- Create harmful, false or misleading content.
- Provide medical, legal or law-enforcement advice.
- Exploit or harm individuals or protected groups.

These rules concern use of the app and its output. They do not change the rights granted by the software and model licenses below.

## Android app source code

The [PocketAloud source code](https://github.com/Werkstattl/pocketaloud) is available under the [GNU Affero General Public License, version 3 only](https://github.com/Werkstattl/pocketaloud/blob/main/LICENSE) (AGPL-3.0-only), except where otherwise noted.

An [additional permission under section 7](https://github.com/Werkstattl/pocketaloud/blob/main/app/src/main/assets/licenses/NativeVoice.txt) allows linking and distributing the app with Google Play Billing and In-App Review, including the Google dependencies required for those two integrations. It does not waive the obligation to provide the corresponding app source code. [Third-party components](https://github.com/Werkstattl/pocketaloud/blob/main/THIRD_PARTY_NOTICES.md) retain their own licenses.

## Speech components

PocketAloud uses [KittenTTS 2 Pico INT4](https://huggingface.co/KittenML/kitten-tts-2-pico#license). Its models and voice packs are licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). The app runs them locally with [ONNX Runtime](https://github.com/microsoft/onnxruntime/blob/main/LICENSE).

The separate pronunciation tool uses [eSpeak NG 1.52.0](https://github.com/espeak-ng/espeak-ng/tree/1.52.0) under the [GNU General Public License, version 3 or later](https://www.gnu.org/licenses/gpl-3.0.html). In the app package, `assets/licenses/` contains the license notices. Its `phonemizer/` subfolder contains the pronunciation tool's source code and build instructions.

## Earlier versions

NativeVoice 1.1.0 also used KittenTTS 2 Pico INT4. If your version uses Supertonic, the [BigScience OpenRAIL-M license](/legal/bigscience-open-rail-m-license/) and its use restrictions continue to apply to that model.

Read the [PocketAloud Privacy Policy](/legal/nativevoice-privacy/) for details about text, audio and Google Play.
