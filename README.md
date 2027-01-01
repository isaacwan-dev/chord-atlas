# Project Name

<!-- One or two sentences: what is it, and why would someone want it? -->

## Table of Contents

- [About Me](#about-me)
- [Project Description](#project-description)
- [User Stories](#user-stories)
- [Use Cases](#use-cases)
- [Minimal Viable Product (MVP)](#minimal-viable-product-mvp)
- [Entities](#entities)
- [Implementation Notes](#implementation-notes)
- [API Usage](#api-usage)
- [How to Run](#how-to-run)

---

## About Me

| Name | GitHub | Message for My Future Self |
|------|--------|----------------------------|
|      |        |                            |

[Back to top](#project-name)

---

## Project Description

<!-- What can someone do with it? -->

**Domain:**

[Back to top](#project-name)

---

## User Stories

| # | User story | In MVP? |
|---|------------|---------|
| 1 | As a ..., I want to ..., so that ... | |
| 2 | | |
| 3 | | |

[Back to top](#project-name)

---

## Use Cases

Click a use case to expand it.

<!-- Copy this whole <details> block for each use case. -->

<a id="use-case-1"></a>
<details>
<summary><strong>Use Case 1: Name</strong></summary>

**Primary actor:** <br>
**Goal:**

**Preconditions:**

1.

**Trigger:**

**Main success scenario:**

1.
2.
3.

**Alternative flows and exceptions:**

<!-- Number each one by the step it branches from, such as 2a. -->

- **1a.**

**Success postcondition:** <br>
**Failure postcondition:**

**Features that can be added later:**

1.

</details>

[Back to top](#project-name)

---

## Minimal Viable Product (MVP)

| MVP use case | Full use case | Done? |
|--------------|---------------|-------|
|              | [Use Case 1](#use-case-1) | |

<!-- Copy this block for each MVP use case. -->

<details>
<summary><strong>Use case name</strong></summary>

**MVP scope:**

**MVP limits:**

<!-- What are you leaving out on purpose? -->

1.

</details>

[Back to top](#project-name)

---

## Entities

Each entity lists the one reason it would need to change (Single Responsibility Principle).

<!-- Copy this block for each entity. -->

<details>
<summary><strong>Entity 1: Name</strong></summary>

**Description:**

**Instance variables:**

**Constants:**

**Methods:**

**Business rules:**

-

**Reason to change:**

</details>

[Back to top](#project-name)

---

## Implementation Notes

How each use case is built. The use cases above describe what the app does; this section describes how.

<!-- Fill this in after the code exists. Copy this block for each use case. -->

<details>
<summary><strong>Use Case 1: Name</strong></summary>

-

</details>

[Back to top](#project-name)

---

## API Usage

<!-- Copy this block for each API or library. Delete the section if you use none. -->

<details>
<summary><strong>API or library name (use case it supports)</strong></summary>

- **API:**
- **Documentation:**
- **How it is used:**

</details>

[Back to top](#project-name)

---

## How to Run

### Requirements

-

### Run the app

1.

### Where data is saved

| Data | Location |
|------|----------|
|      |          |

### Run the tests

-

[Back to top](#project-name)
## Design Notes

- A chord is a set of notes. A fingering is one way to play it.
- Chord key: a 12-bit mask, one bit per note (C = bit 0). x32010 → 145.
- Names are worked out from the notes, never stored as identity (Am7 = C6).
- Paths: one note changed, added or removed. C → Cm connects, C5 → Cadd9 doesn't.