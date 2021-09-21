// LINT_TAG 6FAA4BCE7323E092DB17344D894D91F63923874F9A6D1D6FCD255B20812EC7D5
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
        if(timeZoneInfo != null) {
            date = dateUtils.convertTimeZone(date, "UTC", timeZoneInfo.getTimeZone());
        }
        String formattedDate = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").format(date);
        gen.writeString(formattedDate);
    }
}
