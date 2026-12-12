# ETI To-do (GitHub Pages)

หน้าเว็บสำหรับเปิดแอป **ETI To-do** (Google Apps Script) ผ่านลิงก์ GitHub Pages และติดตั้งเป็นแอปบนมือถือ/คอมพิวเตอร์ได้

- ผู้ใช้: ผู้จัดการแผนก AMS และ WQS ฝ่าย ETI
- Design System: Playful Pop · ฟอนต์ Mali
- ลิงก์ที่จะได้: `https://amsgusco-gif.github.io/eti-todo/`

## ไฟล์ในโฟลเดอร์

| ไฟล์ | ใช้ทำอะไร |
|---|---|
| `index.html` | หน้าเปิดแอป (โหลด Apps Script /exec ไว้ข้างใน) — **ต้องใส่ `APP_URL`** |
| `manifest.webmanifest` | ข้อมูลสำหรับติดตั้งเป็นแอป (ชื่อ ไอคอน สี) |
| `sw.js` | Service Worker ให้ติดตั้งเป็นแอปได้ |
| `icon.svg`, `icon-192.png`, `icon-512.png` | ไอคอนแอป |
| `icon-maskable-512.png` | ไอคอนสำหรับ Android (ตัดขอบเป็นวงกลม/สี่เหลี่ยมมนได้) |
| `apple-touch-icon.png` | ไอคอนบน iPhone / iPad |
| `favicon-32.png`, `favicon-16.png` | ไอคอนบนแท็บเบราว์เซอร์ |

## ขั้นตอนติดตั้ง

1. Apps Script → **Deploy → Manage deployments** → คัดลอก **Web app URL** (ลงท้าย `/exec`)
2. เปิด `index.html` แก้บรรทัด `const APP_URL = '...'` เป็นลิงก์ที่คัดลอกมา
3. GitHub → **New repository** ชื่อ `eti-todo` (Public) → **Add file → Upload files** → ลากไฟล์ทั้งหมดในโฟลเดอร์นี้ → **Commit**
4. Repository → **Settings → Pages** → Source: **Deploy from a branch** · Branch: **main** / **(root)** → **Save**
5. รอ 1–2 นาที แล้วเปิด `https://amsgusco-gif.github.io/eti-todo/`
6. ชีต ETI To Do → ชีต **Config** → ใส่ลิงก์ในข้อ 5 ที่ Key **`AppLink`** (ปุ่มในอีเมลแจ้งเตือนจะเปิดลิงก์นี้)

## ติดตั้งเป็นแอป

- **iPhone / iPad (Safari):** ปุ่มแชร์ → เพิ่มไปยังหน้าจอโฮม
- **Android (Chrome):** เมนู ⋮ → ติดตั้งแอป / เพิ่มลงในหน้าจอหลัก
- **คอมพิวเตอร์ (Chrome / Edge):** ไอคอนติดตั้งที่ช่องที่อยู่เว็บ

## หมายเหตุ

- ถ้าเปลี่ยนลิงก์ /exec (Deploy ใหม่แบบ New deployment) ต้องแก้ `APP_URL` ใหม่ — แนะนำให้ใช้ **Manage deployments → Edit → New version** ลิงก์จะไม่เปลี่ยน
- ถ้าแก้ไฟล์แล้วมือถือยังเห็นของเก่า ให้เปลี่ยน `eti-todo-v1` ใน `sw.js` เป็น `eti-todo-v2`
