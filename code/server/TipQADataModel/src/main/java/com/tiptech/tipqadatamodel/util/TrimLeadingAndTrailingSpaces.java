package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component(value = "TrimLeadingAndTrailingSpaces")
public class TrimLeadingAndTrailingSpaces extends JsonSerializer<String> {
    @Override
    public void serialize(String value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        if (value != null) {
            value = value.trim();  // Trim leading and trailing spaces
        }
        gen.writeString(value);  // Write the modified value
    }
}
