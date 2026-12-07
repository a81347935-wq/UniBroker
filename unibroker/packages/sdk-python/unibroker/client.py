import requests
from typing import Dict, Any, List, Optional

class UniBroker:
    def __init__(self, base_url: str, api_key: str):
        self.base_url = base_url.rstrip('/')
        self.api_key = api_key
        self.session = requests.Session()
        self.session.headers.update({
            "Content-Type": "application/json",
            "X-UniBroker-API-Key": self.api_key
        })

    def _request(self, method: str, endpoint: str, data: Optional[Dict[str, Any]] = None, params: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        url = f"{self.base_url}{endpoint}"
        response = self.session.request(method, url, json=data, params=params)
        response.raise_for_status()
        res_json = response.json()
        if not res_json.get("success", True):
            raise RuntimeError(res_json.get("error", "API Error"))
        return res_json

    def list_accounts(self) -> List[Dict[str, Any]]:
        res = self._request("GET", "/api/v1/accounts")
        return res.get("accounts", [])

    def get_orders(self, broker: str = "zerodha", account_id: str = "ACC_01") -> List[Dict[str, Any]]:
        res = self._request("GET", "/api/v1/orders", params={"broker": broker, "accountId": account_id})
        return res.get("orders", [])

    def place_order(self, order_data: Dict[str, Any]) -> Dict[str, Any]:
        res = self._request("POST", "/api/v1/orders", data=order_data)
        return res.get("order", {})

    def get_holdings(self, broker: str = "zerodha", account_id: str = "ACC_01") -> List[Dict[str, Any]]:
        res = self._request("GET", "/api/v1/holdings", params={"broker": broker, "accountId": account_id})
        return res.get("holdings", [])

    def get_positions(self, broker: str = "zerodha", account_id: str = "ACC_01") -> List[Dict[str, Any]]:
        res = self._request("GET", "/api/v1/positions", params={"broker": broker, "accountId": account_id})
        return res.get("positions", [])

    def get_funds(self, broker: str = "zerodha", account_id: str = "ACC_01") -> Dict[str, Any]:
        res = self._request("GET", "/api/v1/funds", params={"broker": broker, "accountId": account_id})
        return res.get("funds", {})
