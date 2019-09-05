// LINT_TAG 1762508F6D44B5D94CE154E832968ACE230E5C307398D804CD9D130368B9B00A
package com.tiptech.tipqadatamodel.util;

import java.io.IOException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import org.springframework.stereotype.Component;

@Component(value = "JsonDateDeserializer")
public class JsonDateDeserializer extends JsonDeserializer<Date>{
//    private static final DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");
    @Override
    public Date deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException, JsonProcessingException {
        try {
            return new SimpleDateFormat("MM/dd/yyyy").parse(jsonParser.getText());
        } catch (ParseException e) {
            throw new JsonParseException("Could not parse date", jsonParser.getCurrentLocation(), e);
        }
    }
}