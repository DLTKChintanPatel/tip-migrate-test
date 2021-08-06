// LINT_TAG D23DCE2FCB44486C429B0909505ED00A8812ABC26991810C19B7B5C4EC5AC002
package com.tiptech.tipqadatamodel.util;
import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import com.tiptech.tipqadatamodel.domain.TimeZoneInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;



import java.text.SimpleDateFormat;
import java.util.Date;

@Component(value = "UTCDateDeserializer")
public class UTCDateDeserializer extends JsonDeserializer<Date> {
    @Autowired
    private TimeZoneInfo timeZoneInfo;

    @Autowired
    private DateUtils dateUtils;

    private static final SimpleDateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");

    @Override
    public Date deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws  JsonProcessingException {
        try {
            Date date = dateFormat.parse(jsonParser.getText());
            return dateUtils.convertTimeZone(date, timeZoneInfo.getTimeZone(), "UTC");
        } catch (Exception e) {
            System.out.println(e);
            throw new JsonParseException("Could not parse date", jsonParser.getCurrentLocation(), e);
        }
    }
}