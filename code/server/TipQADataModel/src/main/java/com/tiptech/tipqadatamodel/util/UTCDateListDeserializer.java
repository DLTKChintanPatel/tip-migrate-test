package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.TimeZone;

@Component(value = "UTCDateListDeserializer")
public class UTCDateListDeserializer extends JsonDeserializer<List<Date>> {

    @Override
    public List<Date> deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException {
        List<Date> dates = new ArrayList<>();
        List<Object> dateList = jsonParser.readValueAs(List.class);

        for (Object obj : dateList) {
            if (obj instanceof String) {
                String dateStr = (String) obj;
                try {
                    Date date = parseDate(dateStr);
                    // Dates are already in UTC from JSON serialization
                    // NO timezone conversion needed (this fixes the "off by 1 day" bug)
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

    /**
     * Parse date string, handling both ISO 8601 format (from Angular HttpClient)
     * and simple date format.
     */
    private Date parseDate(String dateStr) throws Exception {
        // Try ISO 8601 format first (e.g., "2025-12-04T08:00:00.000Z")
        if (dateStr.contains("T") && dateStr.endsWith("Z")) {
            SimpleDateFormat isoFormat;
            if (dateStr.contains(".")) {
                // With milliseconds
                isoFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
            } else {
                // Without milliseconds
                isoFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'");
            }
            isoFormat.setTimeZone(TimeZone.getTimeZone("UTC"));
            return isoFormat.parse(dateStr);
        }

        // Fallback to original format
        String pattern = dateStr.length() > 10 ? "MM/dd/yyyy HH:mm:ss" : "MM/dd/yyyy";
        return new SimpleDateFormat(pattern).parse(dateStr);
    }
}
