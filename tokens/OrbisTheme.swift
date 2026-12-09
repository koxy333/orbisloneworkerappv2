import SwiftUI
import UIKit

/// Token bridge for integrating the design into an existing SwiftUI application.
/// Not a standalone application. Validate in your Xcode target and deployment range.
enum OrbisTheme {
    static let navy = Color(hex: 0x02233D)
    static let slate = Color(hex: 0x374656)
    static let cloud = Color(hex: 0xD5E2ED)
    static let logoRed = Color(hex: 0xFF0000)
    static let destructive = Color(hex: 0xD60000)
    static let timer = Color(hex: 0xE79A17)

    static let background = Color(uiColor: .systemGroupedBackground)
    static let surface = Color(uiColor: .secondarySystemGroupedBackground)
    static let secondaryText = Color(uiColor: .secondaryLabel)
    static let separator = Color(uiColor: .separator)

    static let accent = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 213/255, green: 226/255, blue: 237/255, alpha: 1)
            : UIColor(red: 2/255, green: 35/255, blue: 61/255, alpha: 1)
    })

    enum Layout {
        static let gutter: CGFloat = 20
        static let groupPadding: CGFloat = 16
        static let groupRadius: CGFloat = 18
        static let controlRadius: CGFloat = 12
        static let minimumTarget: CGFloat = 44
        static let controlHeight: CGFloat = 50
        static let sosControlHeight: CGFloat = 64
        static let rowMinimumHeight: CGFloat = 54
    }
}

private extension Color {
    init(hex: UInt32) {
        self.init(.sRGB,
                  red: Double((hex >> 16) & 0xFF) / 255,
                  green: Double((hex >> 8) & 0xFF) / 255,
                  blue: Double(hex & 0xFF) / 255,
                  opacity: 1)
    }
}
