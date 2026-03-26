package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.lang.reflect.Field;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.TimeZone;

@Component(value = "UTCDateListDeserializer")
public class UTCDateListDeserializer extends JsonDeserializer<List<Date>> {
    @Autowired
    private DateUtils dateUtils;

    @Override
    public List<Date> deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException {
        List<Date> dates = new ArrayList<>();

        String fieldName = null;
        Object currentValue = jsonParser.getParsingContext().getParent() != null
                ? jsonParser.getParsingContext().getParent().getCurrentValue()
                : jsonParser.getParsingContext().getCurrentValue();
        if (currentValue != null) {
            try {
                Field field = currentValue.getClass().getDeclaredField("fieldName");
                field.setAccessible(true);
                fieldName = (String) field.get(currentValue);
            } catch (Exception e) {
                fieldName = jsonParser.getCurrentName();
            }
        } else {
            fieldName = jsonParser.getCurrentName();
        }

        boolean isDateOnlyField = FieldTypeRegistry.isDateOnlyField(fieldName);
        List<Object> dateList = jsonParser.readValueAs(List.class);

        for (Object obj : dateList) {
            if (obj instanceof String) {
                String dateStr = (String) obj;
                try {
                    String pattern = dateStr.length() > 10 ? "MM/dd/yyyy HH:mm:ss" : "MM/dd/yyyy";
                    SimpleDateFormat sdf = new SimpleDateFormat(pattern);

                    Date date;
                    if (isDateOnlyField) {
                        sdf.setTimeZone(TimeZone.getDefault());
                        date = sdf.parse(dateStr);
                    } else {
                        date = sdf.parse(dateStr);
                        date = dateUtils.convertToUTCTimezone(date);
                    }

                    dates.add(date);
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
