package com.unibroker.sdk

import java.io.BufferedReader
import java.io.InputStreamReader
import java.net.HttpURLConnection
import java.net.URL
import org.json.JSONObject
import org.json.JSONArray

data class UniBrokerConfig(
    val baseUrl: String,
    val apiKey: String
)

data class UnifiedOrderResponse(
    val id: String,
    val brokerOrderId: String,
    val broker: String,
    val accountId: String,
    val exchange: String,
    val symbol: String,
    val transactionType: String,
    val quantity: Int,
    val orderType: String,
    val product: String,
    val price: Double,
    val status: String
)

class UniBrokerClient(private val config: UniBrokerConfig) {

    private fun makeRequest(endpoint: String, method: String = "GET", payload: JSONObject? = null): JSONObject {
        val cleanBaseUrl = config.baseUrl.trimEnd('/')
        val url = URL("$cleanBaseUrl$endpoint")
        val connection = url.openConnection() as HttpURLConnection
        connection.requestMethod = method
        connection.setRequestProperty("Content-Type", "application/json")
        connection.setRequestProperty("X-UniBroker-API-Key", config.apiKey)
        connection.connectTimeout = 10000
        connection.readTimeout = 10000

        if (payload != null && (method == "POST" || method == "PUT")) {
            connection.doOutput = true
            connection.outputStream.use { os ->
                os.write(payload.toString().toByteArray(Charsets.UTF_8))
            }
        }

        val statusCode = connection.responseCode
        val stream = if (statusCode in 200..299) connection.inputStream else connection.errorStream
        val responseText = BufferedReader(InputStreamReader(stream)).use { it.readText() }

        val json = JSONObject(responseText)
        if (!json.optBoolean("success", true)) {
            throw RuntimeError(json.optString("error", "API Request Failed with status $statusCode"))
        }
        return json
    }

    fun getOrders(broker: String = "zerodha", accountId: String = "ACC_01"): List<UnifiedOrderResponse> {
        val response = makeRequest("/api/v1/orders?broker=$broker&accountId=$accountId")
        val jsonArray = response.optJSONArray("orders") ?: JSONArray()
        val orders = mutableListOf<UnifiedOrderResponse>()
        for (i in 0 until jsonArray.length()) {
            val obj = jsonArray.getJSONObject(i)
            orders.add(
                UnifiedOrderResponse(
                    id = obj.getString("id"),
                    brokerOrderId = obj.getString("brokerOrderId"),
                    broker = obj.getString("broker"),
                    accountId = obj.getString("accountId"),
                    exchange = obj.getString("exchange"),
                    symbol = obj.getString("symbol"),
                    transactionType = obj.getString("transactionType"),
                    quantity = obj.getInt("quantity"),
                    orderType = obj.getString("orderType"),
                    product = obj.getString("product"),
                    price = obj.optDouble("price", 0.0),
                    status = obj.getString("status")
                )
            )
        }
        return orders
    }

    fun placeOrder(
        broker: String,
        accountId: String,
        exchange: String,
        symbol: String,
        transactionType: String,
        quantity: Int,
        orderType: String,
        product: String,
        price: Double = 0.0,
        isDryRun: Boolean = false
    ): UnifiedOrderResponse {
        val payload = JSONObject().apply {
            put("broker", broker)
            put("accountId", accountId)
            put("exchange", exchange)
            put("symbol", symbol)
            put("transactionType", transactionType)
            put("quantity", quantity)
            put("orderType", orderType)
            put("product", product)
            put("price", price)
            put("isDryRun", isDryRun)
        }
        val response = makeRequest("/api/v1/orders", method = "POST", payload = payload)
        val obj = response.getJSONObject("order")
        return UnifiedOrderResponse(
            id = obj.getString("id"),
            brokerOrderId = obj.getString("brokerOrderId"),
            broker = obj.getString("broker"),
            accountId = obj.getString("accountId"),
            exchange = obj.getString("exchange"),
            symbol = obj.getString("symbol"),
            transactionType = obj.getString("transactionType"),
            quantity = obj.getInt("quantity"),
            orderType = obj.getString("orderType"),
            product = obj.getString("product"),
            price = obj.optDouble("price", 0.0),
            status = obj.getString("status")
        )
    }
}
