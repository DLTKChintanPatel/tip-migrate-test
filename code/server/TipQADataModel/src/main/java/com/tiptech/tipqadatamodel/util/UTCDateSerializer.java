// LINT_TAG 6CB3E46F828CC48A579C75CA0971C7C80F19BF1E23A7998A91ED468D5F28DE76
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
        if(timeZoneInfo != null && timeZoneInfo.getTimeZone() != null) {
            date = dateUtils.convertTimeZone(date, "UTC", timeZoneInfo.getTimeZone());
        }
        String formattedDate = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").format(date);
        gen.writeString(formattedDate);
    }
}
