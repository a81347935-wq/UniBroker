import Foundation
import Security

public class SecureSessionStore {

    private let service = "com.unibroker.sdk.secure-storage"

    public init() {}

    public func saveSession(brokerId: String, accountId: String, sessionJson: String) {
        let account = "\(brokerId)_\(accountId)"
        let data = sessionJson.data(using: .utf8)!

        let query = [
            kSecClass: kSecClassGenericPassword,
            kSecAttrService: service,
            kSecAttrAccount: account,
            kSecValueData: data,
            kSecAttrAccessible: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        ] as [String: Any]

        SecItemDelete(query as CFDictionary)
        SecItemAdd(query as CFDictionary, nil)
    }

    public func getSession(brokerId: String, accountId: String) -> String? {
        let account = "\(brokerId)_\(accountId)"
        let query = [
            kSecClass: kSecClassGenericPassword,
            kSecAttrService: service,
            kSecAttrAccount: account,
            kSecReturnData: true,
            kSecMatchLimit: kSecMatchLimitOne
        ] as [String: Any]

        var dataTypeRef: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &dataTypeRef)

        if status == errSecSuccess, let data = dataTypeRef as? Data {
            return String(data: data, encoding: .utf8)
        }
        return nil
    }
}
