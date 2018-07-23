/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.security.InvalidParameterException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import static org.hibernate.annotations.common.util.impl.LoggerFactory.logger;
import org.springframework.stereotype.Service;
import org.zefer.pd4ml.PD4Constants;
import org.zefer.pd4ml.PD4ML;

/**
 *
 * @author Dhaivat
 */
@Service(value = "HtmlToRtfConverter")
public class HtmlToRtfConverter {
    
    final static Logger logger = LogManager.getLogger(HtmlToRtfConverter.class);
    
    public String covertHTMLToRTF(String memoText) throws InvalidParameterException, IOException{
        try{
            OutputStream os = new ByteArrayOutputStream();  
            PD4ML pd4ml = new PD4ML();  
            logger.debug("Input HTML or RTF TEXT: " + memoText);
            // Force generate RTF instead of PDF  
            pd4ml.outputFormat(PD4Constants.RTF);
            byte[] bytes = memoText.getBytes(StandardCharsets.UTF_8);
            ByteArrayInputStream bais = new ByteArrayInputStream(bytes);
            InputStreamReader isr = new InputStreamReader(bais);
            pd4ml.render(isr, os);
            memoText = os.toString();
            logger.debug("Converted RTF TEXT: " + memoText);
        }catch(Exception e){
            logger.error("Unexcepted exception while attempting to convert HTML to RTF for input text :"+memoText +"\n"+e.getMessage(), e);
        }
        return memoText;
    }
    
}
