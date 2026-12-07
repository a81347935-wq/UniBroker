import Foundation

public struct UniBrokerConfig {
    public let baseUrl: String
    public let apiKey: String

    public init(baseUrl: String, apiKey: String) {
        self.baseUrl = baseUrl
        self.apiKey = apiKey
    }
}

public class UniBrokerClient {
    private let config: UniBrokerConfig

    public init(config: UniBrokerConfig) {
        self.config = config
    }

    public func getOrders(broker: String = "zerodha", accountId: String = "ACC_01", completion: @escaping (Result<[String: Any], Error>) -> Void) {
        guard let url = URL(string: "\(config.baseUrl)/api/v1/orders?broker=\(broker)&accountId=\(accountId)") else { return }
        var request = URLRequest(url: url)
        request.httpMethod = "GET"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue(config.apiKey, forHTTPHeaderField: "X-UniBroker-API-Key")

        URLSession.shared.dataTask(with: request) { data, response, error in
            if let error = error {
                completion(.failure(error))
                return
            }
            guard let data = data,
                  let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return }
            completion(.success(json))
        }.resume()
    }
}
