#!/usr/bin/env swift
import AppKit

// Renders the real SF Symbols the app (and the macOS chrome around it) uses to
// white-on-transparent PNGs at 8x, plus a JSON of each symbol's natural point
// size, so the HTML scene can use them as pixel-exact masks.
// Usage: swift symbols.swift <outDir>

let outDir = CommandLine.arguments[1]
let scale: CGFloat = 8

struct Spec { let name: String; let file: String; let size: CGFloat; let weight: NSFont.Weight }
let specs: [Spec] = [
    // App (MenuBarController.swift / RecordingHUD.swift)
    .init(name: "waveform", file: "waveform", size: 16, weight: .medium),
    .init(name: "checkmark", file: "checkmark", size: 16, weight: .medium),
    .init(name: "lock.fill", file: "lock_fill", size: 10, weight: .semibold),
    .init(name: "ellipsis", file: "ellipsis", size: 16, weight: .medium),
    // macOS menu-bar chrome
    .init(name: "wifi", file: "wifi", size: 14, weight: .medium),
    .init(name: "wifi.slash", file: "wifi_slash", size: 14, weight: .medium),
    .init(name: "battery.75", file: "battery", size: 15, weight: .regular),
    .init(name: "magnifyingglass", file: "search", size: 13, weight: .medium),
    .init(name: "switch.2", file: "control", size: 13, weight: .medium),
    // generic window chrome
    .init(name: "square.and.pencil", file: "compose", size: 14, weight: .regular),
    .init(name: "paperplane.fill", file: "send", size: 13, weight: .regular),
    .init(name: "arrowshape.turn.up.left", file: "reply", size: 14, weight: .regular),
    .init(name: "info.circle", file: "info", size: 15, weight: .regular),
    .init(name: "video", file: "video", size: 15, weight: .regular),
    .init(name: "sidebar.left", file: "sidebar", size: 14, weight: .regular),
    .init(name: "plus", file: "plus", size: 13, weight: .medium),
    .init(name: "checklist", file: "checklist", size: 14, weight: .regular),
    .init(name: "textformat", file: "textformat", size: 14, weight: .regular),
    .init(name: "doc", file: "doc", size: 13, weight: .regular),
    .init(name: "chevron.right", file: "chevron", size: 10, weight: .semibold),
    .init(name: "paperclip", file: "paperclip", size: 14, weight: .regular),
    .init(name: "person.crop.circle.fill", file: "avatar", size: 15, weight: .regular),
]

var meta: [String: [String: CGFloat]] = [:]
for s in specs {
    let cfg = NSImage.SymbolConfiguration(pointSize: s.size, weight: s.weight, scale: .medium)
        .applying(.init(paletteColors: [.white]))
    guard let img = NSImage(systemSymbolName: s.name, accessibilityDescription: nil)?
        .withSymbolConfiguration(cfg) else {
        FileHandle.standardError.write(Data("missing symbol \(s.name)\n".utf8)); continue
    }
    let w = Int((img.size.width * scale).rounded(.up)), h = Int((img.size.height * scale).rounded(.up))
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h,
                               bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
                               colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    rep.size = img.size
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    img.draw(in: NSRect(origin: .zero, size: img.size))
    NSGraphicsContext.restoreGraphicsState()
    let png = rep.representation(using: .png, properties: [:])!
    try! png.write(to: URL(fileURLWithPath: "\(outDir)/\(s.file).png"))
    meta[s.file] = ["w": img.size.width, "h": img.size.height]
}
let json = try! JSONSerialization.data(withJSONObject: meta, options: [.prettyPrinted, .sortedKeys])
try! json.write(to: URL(fileURLWithPath: "\(outDir)/symbols.json"))
print("wrote \(meta.count) symbols to \(outDir)")
