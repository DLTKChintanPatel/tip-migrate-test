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
import java.util.TimeZone;

@Component(value = "UTCDateListDeserializer")
public class UTCDateListDeserializer extends JsonDeserializer<List<Date>> {
    @Autowired
    private DateUtils dateUtils;

    @Override
    public List<Date> deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException {
        List<Date> dates = new ArrayList<>();
        List<Object> dateList = jsonParser.readValueAs(List.class);

        // Get the actual field name from the parent FilterOptionsDTO object
        String fieldName = null;
        Object currentValue = jsonParser.getParsingContext().getCurrentValue();
        if (currentValue != null) {
            try {
                // Use reflection to get the fieldName from FilterOptionsDTO
                java.lang.reflect.Field field = currentValue.getClass().getDeclaredField("fieldName");
                field.setAccessible(true);
                fieldName = (String) field.get(currentValue);
            } catch (Exception e) {
                // Fallback to getCurrentName if reflection fails
                fieldName = jsonParser.getCurrentName();
            }
        } else {
            fieldName = jsonParser.getCurrentName();
        }

        boolean isDateOnlyField = FieldTypeRegistry.isDateOnlyField(fieldName);

        for (Object obj : dateList) {
            if (obj instanceof String) {
                String dateStr = (String) obj;
                try {
                    String pattern = dateStr.length() > 10 ? "MM/dd/yyyy HH:mm:ss" : "MM/dd/yyyy";
                    SimpleDateFormat sdf = new SimpleDateFormat(pattern);

                    Date date;
                    if (isDateOnlyField) {
                        // For date-only fields: Parse as-is without timezone conversion
                        // Set timezone to UTC to ensure the date is interpreted as UTC
                        sdf.setTimeZone(TimeZone.getTimeZone("UTC"));
                        date = sdf.parse(dateStr);
                        // Remove any time component to ensure it's exactly midnight UTC
                        date = DateUtils.removeTime(date);
                    } else {
                        // For datetime fields: Apply timezone conversion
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
