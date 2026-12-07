import 'dart:convert';
import 'package:http/http.dart' as http;

class UniBrokerConfig {
  final String baseUrl;
  final String apiKey;

  UniBrokerConfig({required this.baseUrl, required this.apiKey});
}

class UniBrokerClient {
  final UniBrokerConfig config;

  UniBrokerClient(this.config);

  Map<String, String> get _headers => {
        'Content-Type': 'application/json',
        'X-UniBroker-API-Key': config.apiKey,
      };

  Future<List<dynamic>> getAccounts() async {
    final response = await http.get(
      Uri.parse('${config.baseUrl}/api/v1/accounts'),
      headers: _headers,
    );
    final data = jsonDecode(response.body);
    return data['accounts'] ?? [];
  }

  Future<List<dynamic>> getOrders({String broker = 'zerodha', String accountId = 'ACC_01'}) async {
    final response = await http.get(
      Uri.parse('${config.baseUrl}/api/v1/orders?broker=$broker&accountId=$accountId'),
      headers: _headers,
    );
    final data = jsonDecode(response.body);
    return data['orders'] ?? [];
  }

  Future<Map<String, dynamic>> placeOrder(Map<String, dynamic> orderPayload) async {
    final response = await http.post(
      Uri.parse('${config.baseUrl}/api/v1/orders'),
      headers: _headers,
      body: jsonEncode(orderPayload),
    );
    final data = jsonDecode(response.body);
    return data['order'] ?? {};
  }
}
