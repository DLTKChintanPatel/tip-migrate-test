// LINT_TAG 86EEC9C21DDA8C5039401236F0B41CAD5AA8E984952DD4C27B4F4298E6598272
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
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;

@Component(value = "JsonDateDeserializer")
public class JsonDateDeserializer extends JsonDeserializer<Date>{
    final static Logger logger = LogManager.getLogger(JsonDateDeserializer.class);
//    private static final DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");
    @Override
    public Date deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException, JsonProcessingException {
        try {
            return new SimpleDateFormat("MM/dd/yyyy").parse(jsonParser.getText());
        } catch (ParseException e) {
            logger.error("JwtUser - DateDeserializer - Exception: " + e.getMessage(), e);
            throw new JsonParseException("Could not parse date", jsonParser.getCurrentLocation(), e);
        }
    }
}