// LINT_TAG C062D88C1D563E70383452C50B6E55B08CDBEA3503EEDC689E9D67BB6168B9BD
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;

public class JsonHelper {

    public static void removeKeysFromJSON (JsonNode jsonNode, String [] keys) {
        ObjectNode objectNode = (ObjectNode) jsonNode;
        for(String jsonKey : keys) {
            objectNode.remove(jsonKey);
        }
    }

    public static JsonNode mergeJSON(JsonNode value1,JsonNode value2){
        ObjectMapper mapper = new ObjectMapper();
        ObjectNode objectNode = mapper.createObjectNode();
        if(value1!=null) {
            value1.fields().forEachRemaining(kv -> objectNode.set(kv.getKey(), kv.getValue()));
        }
        if(value2!=null) {
            value2.fields().forEachRemaining(kv -> objectNode.set(kv.getKey(), kv.getValue()));
        }
        return objectNode;
    }

    public static JsonNode stringToJSON (String stringValue) throws Exception{
        ObjectMapper mapper = new ObjectMapper();
        return mapper.readTree(stringValue);
    }
}
