// LINT_TAG FAA9CE9DB93E8197797A4A4279D992B0519CE86D1D8AF8DA13312E5B9F911A24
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
