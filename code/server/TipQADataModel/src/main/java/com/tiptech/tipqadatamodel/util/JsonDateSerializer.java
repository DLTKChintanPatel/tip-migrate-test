// LINT_TAG 6A5BC17637C71C7564C185342DBACAE414C4294CD91937BEFFA70DB0A335F32D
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

        