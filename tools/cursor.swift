// Draws tools/cursor.png: swiftc tools/cursor.swift -o cursor && ./cursor tools/cursor.png
import AppKit
let w = 72, h = 99, k = 3.0 / 20.0 * 1.5
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
let gc = NSGraphicsContext(bitmapImageRep: rep)!.cgContext
gc.scaleBy(x: Double(w) / 160, y: Double(h) / 220)
gc.translateBy(x: 14, y: 206); gc.scaleBy(x: 9.6, y: -9.6)
let p = CGMutablePath()
p.addLines(between: [(0, 0), (0, 16.4), (3.8, 12.9), (6.3, 18.7), (9.1, 17.5), (6.6, 11.9), (11.7, 11.6)].map { CGPoint(x: $0.0, y: $0.1) }); p.closeSubpath()
gc.setShadow(offset: CGSize(width: 0, height: -3), blur: 6, color: NSColor(white: 0, alpha: 0.4).cgColor)
gc.setLineJoin(.round); gc.setStrokeColor(.white); gc.setLineWidth(2.3); gc.addPath(p); gc.strokePath()
gc.setShadow(offset: .zero, blur: 0, color: nil); gc.setFillColor(.black); gc.addPath(p); gc.fillPath()
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
