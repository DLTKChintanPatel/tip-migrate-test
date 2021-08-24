// LINT_TAG FE2BC8428B21FBDAAED604478CC1AD93DFEEF933CA1C14F1AD3D3D3954E32583
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.core.JsonProcessingException;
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
            throws IOException, JsonProcessingException {
        try {
            date = dateUtils.convertTimeZone(date, "UTC", timeZoneInfo.getTimeZone());
            String formattedDate = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss.SSS").format(date);
            gen.writeString(formattedDate);
        } catch (Exception ex) {
            logger.error(ex);
        }
    }
}
