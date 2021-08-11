// LINT_TAG D03F24FA2724E79A27174F75CDC542FDC2DF63B5E5882419F43752184B4D8C37
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;

import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

@Component(value = "UTCDateSerializer")
public class UTCDateSerializer extends JsonSerializer<Date>{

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
        }catch (Exception ex) {
            System.out.println(ex);
        }
    }
}
