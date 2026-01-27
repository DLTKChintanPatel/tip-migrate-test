package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import org.apache.log4j.LogManager;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.TimeZone;

@Component(value = "UTCDateSerializer")
public class UTCDateSerializer extends JsonSerializer<Date>{

    final static Logger logger = LogManager.getLogger(UTCDateSerializer.class);

    @Autowired
    private UserTimeZoneInfo timeZoneInfo;

    @Autowired
    private DateUtils dateUtils;

    @Override
    public void serialize(Date date, JsonGenerator gen, SerializerProvider provider)
            throws IOException {
        // Get the field name to determine if it's date-only or datetime
        String fieldName = gen.getOutputContext().getCurrentName();
        boolean isDateTimeField = FieldTypeRegistry.isDateTimeField(fieldName);

        String formattedDate;
        if (isDateTimeField) {
            // For datetime fields: Convert to user's timezone
            if(timeZoneInfo != null && timeZoneInfo.getTimeZone() != null) {
                date = dateUtils.convertTimeZone(date, "UTC", timeZoneInfo.getTimeZone());
            }
            formattedDate = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").format(date);
        } else {
            // For date-only fields: Display as date without timezone conversion
            SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");
            sdf.setTimeZone(TimeZone.getTimeZone("UTC"));
            formattedDate = sdf.format(date);
        }

        gen.writeString(formattedDate);
    }
}
