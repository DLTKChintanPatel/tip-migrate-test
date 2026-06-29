package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class InterfaceSAPServiceClientIdTest {

    private InterfaceSAPService service;
    private ObjectMapper objectMapper;

    @BeforeEach
    public void setUp() {
        service = new InterfaceSAPService();
        objectMapper = new ObjectMapper();
    }

    @Test
    public void testClientIdWithLeadingZero() throws Exception {
        // Test case for Bug #2701716: Client ID with leading zero "040" should be preserved
        String erpPropertiesJson = "{\"sapClientId\": \"040\", \"sapNamespace\": \"default\"}";
        JsonNode properties = JsonHelper.stringToJSON(erpPropertiesJson);

        String clientId = properties.get("sapClientId").asText();
        assertEquals("040", clientId, "Client ID with leading zero should be preserved");
    }

    @Test
    public void testClientIdWithMultipleLeadingZeros() throws Exception {
        // Test case for Client ID with multiple leading zeros
        String erpPropertiesJson = "{\"sapClientId\": \"001\", \"sapNamespace\": \"default\"}";
        JsonNode properties = JsonHelper.stringToJSON(erpPropertiesJson);

        String clientId = properties.get("sapClientId").asText();
        assertEquals("001", clientId, "Client ID with multiple leading zeros should be preserved");
    }

    @Test
    public void testClientIdWithoutLeadingZero() throws Exception {
        // Test case for standard Client ID without leading zeros
        String erpPropertiesJson = "{\"sapClientId\": \"100\", \"sapNamespace\": \"default\"}";
        JsonNode properties = JsonHelper.stringToJSON(erpPropertiesJson);

        String clientId = properties.get("sapClientId").asText();
        assertEquals("100", clientId, "Standard Client ID should work correctly");
    }

    @Test
    public void testClientIdStringConversionVsIntegerConversion() throws Exception {
        // Test the critical difference: String vs Integer conversion
        String erpPropertiesJson = "{\"sapClientId\": \"040\", \"sapNamespace\": \"default\"}";
        JsonNode properties = JsonHelper.stringToJSON(erpPropertiesJson);

        // OLD BUG: Using asLong() loses leading zeros
        long clientIdAsLong = properties.get("sapClientId").asLong();
        assertEquals(40L, clientIdAsLong, "asLong() conversion should yield 40");
        assertEquals("40", Long.toString(clientIdAsLong), "asLong().toString() loses leading zero");

        // NEW FIX: Using asText() preserves leading zeros
        String clientIdAsText = properties.get("sapClientId").asText();
        assertEquals("040", clientIdAsText, "asText() conversion should preserve leading zeros");
    }

}
