// LINT_TAG 7D2308A739E2ECCC09CE3C03B7B52E629900418F9FE6B253CAD42CA579986197
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import org.springframework.stereotype.Component;

import java.util.List;

@Component(value = "JsonListSafeDeserializer")
public class JsonListSafeDeserializer extends JsonDeserializer<List>{
    @Override
    public List deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) {
        try {
            return jsonParser.getCodec().readValue(jsonParser, List.class);
        } catch (Exception e) {
//            e.printStackTrace();
            return null;
        }
    }
}