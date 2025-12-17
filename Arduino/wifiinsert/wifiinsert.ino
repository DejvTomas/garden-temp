#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <OneWire.h>
#include <DallasTemperature.h>

#define ONE_WIRE_BUS D2  // GPIO4 = D2

OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature sensors(&oneWire);

const char* ssid = "TP-Link_66C2"; //Garden wifi
const char* password = "Tom12344321";

// Your POST endpoint (NOT a query string!)
String serverUrl = "http://blank-map.cz/temperature/api/insert.php";

const uint64_t SLEEP_TIME = 30ULL * 60ULL * 1000000ULL; // 30 minutes

WiFiClient client;  // <--- Needed for new HTTPClient::begin()

void setup() {
  Serial.begin(115200);
  delay(200);

  sensors.begin();

  // Connect WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(300);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected.");

  // Read temperature
  sensors.requestTemperatures();
  float temperature = sensors.getTempCByIndex(0);

  if (temperature == DEVICE_DISCONNECTED_C) {
    Serial.println("ERROR: DS18B20 not detected!");
  } else {
    Serial.printf("Temperature: %.2f °C\n", temperature);
  }

  // Send POST JSON
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    // <-- Use the new begin() API
    http.begin(client, serverUrl);
    http.addHeader("Content-Type", "application/json");

  String json = "{ \"temperature\": " + String(temperature, 2) +
              ", \"senzorID\": \"attic\" }";

    Serial.println("Sending JSON:");
    Serial.println(json);

    int httpCode = http.POST(json);

    if (httpCode > 0) {
      Serial.printf("Server code: %d\n", httpCode);
      Serial.println("Response:");
      Serial.println(http.getString());
    } else {
      Serial.printf("HTTP ERROR: %s\n", http.errorToString(httpCode).c_str());
    }

    http.end();
  }

  Serial.println("Going to deep sleep (30 minutes)...");
  ESP.deepSleep(SLEEP_TIME);
}

void loop() {
  // never runs
}
