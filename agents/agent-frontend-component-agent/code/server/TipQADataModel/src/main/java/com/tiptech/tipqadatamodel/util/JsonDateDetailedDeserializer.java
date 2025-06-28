// LINT_TAG 7F557045FC609AF3F03B2D72358C882061428529609C0FE60D241AAD8AA448AF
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

/**
 *
 * @author aef
 */

@Component(value = "JsonDateDetailedDeserializer")
public class JsonDateDetailedDeserializer extends JsonDeserializer<Date>{
//    private static final DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
    @Override
    public Date deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException, JsonProcessingException {
        try {
            return new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").parse(jsonParser.getText());
        } catch (ParseException e) {
            try {
                return new SimpleDateFormat("MM/dd/yyyy").parse(jsonParser.getText());
            } catch (ParseException e1) {
                throw new JsonParseException("Could not parse date", jsonParser.getCurrentLocation(), e1);
            }
        }
    }
}
