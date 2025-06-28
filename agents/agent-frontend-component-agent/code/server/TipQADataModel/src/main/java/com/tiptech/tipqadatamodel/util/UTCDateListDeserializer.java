package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;


import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Component(value = "UTCDateListDeserializer")
public class UTCDateListDeserializer extends JsonDeserializer<List<Date>> {
    @Autowired
    private DateUtils dateUtils;

    @Override
    public List<Date> deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException {
        List<Date> dates = new ArrayList<>();
        List<Object> dateList = jsonParser.readValueAs(List.class);

        for (Object obj : dateList) {
            if (obj instanceof String) {
                String dateStr = (String) obj;
                try {
                    String pattern = dateStr.length() > 10 ? "MM/dd/yyyy HH:mm:ss" : "MM/dd/yyyy";
                    Date date = new SimpleDateFormat(pattern).parse(dateStr);
                    dates.add(dateUtils.convertToUTCTimezone(date));
                } catch (Exception e) {
                    throw new RuntimeException("Invalid date format: " + dateStr, e);
                }
            } else {
                throw new RuntimeException("Unexpected element type: " + obj.getClass().getName());
            }
        }

        return dates;
    }
}
