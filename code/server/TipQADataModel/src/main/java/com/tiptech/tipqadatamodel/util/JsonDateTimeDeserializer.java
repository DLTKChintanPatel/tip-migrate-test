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

@Component(value = "JsonDateTimeDeserializer")
public class JsonDateTimeDeserializer extends JsonDeserializer<Date> {
    private static final Logger logger = LogManager.getLogger(JsonDateTimeDeserializer.class);

    private static final String[] PATTERNS = {
        "MM/dd/yyyy hh:mm:ss a",
        "MM/dd/yyyy HH:mm:ss",
        "MM/dd/yyyy"
    };

    @Override
    public Date deserialize(JsonParser jsonParser, DeserializationContext context)
            throws IOException, JsonProcessingException {
        String text = jsonParser.getText();
        if (text == null || text.isEmpty()) {
            return null;
        }
        for (String pattern : PATTERNS) {
            try {
                return new SimpleDateFormat(pattern).parse(text);
            } catch (ParseException ignored) {
            }
        }
        logger.error("JsonDateTimeDeserializer - could not parse date: " + text);
        throw new JsonParseException(jsonParser, "Could not parse date: " + text);
    }
}
