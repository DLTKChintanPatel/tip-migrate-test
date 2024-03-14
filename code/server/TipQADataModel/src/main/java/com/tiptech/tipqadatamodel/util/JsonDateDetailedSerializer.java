// LINT_TAG B9704E4FF7A7E8B4472B3FEF9E782257821327FF75DA929EDCEC28A41B996DA5
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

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
