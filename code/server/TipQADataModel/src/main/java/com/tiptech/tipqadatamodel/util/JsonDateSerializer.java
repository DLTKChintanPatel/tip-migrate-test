// LINT_TAG DAB250372631F349C22AD3E9941792E11B6522B07BF217B2003A4802D519991A
package com.tiptech.tipqadatamodel.util;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;

import org.springframework.stereotype.Component;

@Component(value = "JsonDateSerializer")
public class JsonDateSerializer extends JsonSerializer<Date>{
//    private static final SimpleDateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");  //"yyyy/MM/dd"
    @Override
    public void serialize(Date date, JsonGenerator gen, SerializerProvider provider)
        throws IOException, JsonProcessingException {
            String formattedDate = new SimpleDateFormat("MM/dd/yyyy").format(date);
            gen.writeString(formattedDate);
    }
}

        