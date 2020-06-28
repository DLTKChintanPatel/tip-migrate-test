// LINT_TAG 920C688098D4081D26A9F4FE912B061FE2490CDD8868A9AFC2BC409799B9A1B
package com.tiptech.tipqaservices.util;

import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;

public class DeepCopyViaJackson {

    public DeepCopyViaJackson() {}

    public Object deepCopy(Object obj, Class c) {
        ObjectMapper objectMapper = new ObjectMapper();

        Object copy = null;
        try {
            copy = objectMapper.readValue(objectMapper.writeValueAsString(obj), c);
        } catch (JsonParseException e) {
            e.printStackTrace();
        } catch (JsonMappingException e) {
            e.printStackTrace();
        } catch (JsonProcessingException e) {
            e.printStackTrace();
        } catch (IOException e) {
            e.printStackTrace();
        }

        return copy;
    }
}
