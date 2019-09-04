// LINT_TAG 4BD93F1A8E2F2ED8611EFF0447685458F4426FC6B55506A47D0D4A1C07B310C6
package com.tiptech.tipqadatamodel.util;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;

import org.springframework.stereotype.Component;

/**
 *
 * @author aef
 */

@Component(value = "JsonDateDetailedSerializer")
public class JsonDateDetailedSerializer extends JsonSerializer<Date>{
//    private static final SimpleDateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss.SSS");
    @Override
    public void serialize(Date date, JsonGenerator gen, SerializerProvider provider)
        throws IOException, JsonProcessingException {
            String formattedDate = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss.SSS").format(date);
            gen.writeString(formattedDate);
    }
}
