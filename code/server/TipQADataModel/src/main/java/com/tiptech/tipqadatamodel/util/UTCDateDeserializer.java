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

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Component(value = "UTCDateDeserializer")
public class UTCDateDeserializer extends JsonDeserializer<Date> {
    @Autowired
    private UserTimeZoneInfo timeZoneInfo;

    @Autowired
    private DateUtils dateUtils;

    @Override
    public Date deserialize(JsonParser jsonParser, DeserializationContext context) throws IOException {
        String text = jsonParser.getText();
        if (isNullorEmpty(text)) {
            return null;
        }

        String[] patterns = {
            "MM/dd/yyyy hh:mm:ss a",
            "MM/dd/yyyy HH:mm:ss",
            "MM/dd/yyyy"
        };

        for (String pattern : patterns) {
            try {
                Date parsedDate = new SimpleDateFormat(pattern).parse(text);
                return (timeZoneInfo == null || timeZoneInfo.getTimeZone() == null)
                    ? parsedDate
                    : dateUtils.convertTimeZone(parsedDate, timeZoneInfo.getTimeZone(), "UTC");
            } catch (Exception ignored) {
                // Try next pattern
            }
        }

        throw new JsonParseException(jsonParser, "Could not parse date: " + text);
    }
}