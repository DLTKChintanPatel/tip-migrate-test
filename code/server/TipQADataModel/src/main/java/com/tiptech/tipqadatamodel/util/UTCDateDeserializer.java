// LINT_TAG 13B56867AC30BD30B5A384BA26A79926F92FD8E6EF89AF829E3311551FF31F3C
package com.tiptech.tipqadatamodel.util;
import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;


import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

@Component(value = "UTCDateDeserializer")
public class UTCDateDeserializer extends JsonDeserializer<Date> {
    @Autowired
    private UserTimeZoneInfo timeZoneInfo;

    @Autowired
    private DateUtils dateUtils;

    @Override
    public Date deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException {
        Date date = null;
        if(jsonParser.getText() != null && jsonParser.getText().length() > 0) {
            try {
                date = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").parse(jsonParser.getText());
                date = ((timeZoneInfo == null || timeZoneInfo.getTimeZone() == null) ? date : dateUtils.convertTimeZone(date, timeZoneInfo.getTimeZone(), "UTC"));
            } catch (Exception ex) {
                try {
                    date = new SimpleDateFormat("MM/dd/yyyy").parse(jsonParser.getText());
                    date = ((timeZoneInfo == null || timeZoneInfo.getTimeZone() == null) ? date : dateUtils.convertTimeZone(date, timeZoneInfo.getTimeZone(), "UTC"));
                } catch (Exception nextedException) {
                    throw new JsonParseException("Could not parse date", jsonParser.getCurrentLocation(), nextedException);
                }
            }
        }
        return date;
    }
}