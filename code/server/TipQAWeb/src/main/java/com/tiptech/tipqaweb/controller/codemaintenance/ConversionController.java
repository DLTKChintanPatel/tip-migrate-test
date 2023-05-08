// LINT_TAG C3D9858ECE20BCAB83F99AA6AE6F708342046394CFCE71E462D7FA2C5F2C4B5
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ConversionFileRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.util.ConversionUtility;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;

/**
 * This is set up to test the conversion utility code
 */
@RestController(value = "ConversionController")
public class ConversionController {

    final static Logger logger = LogManager.getLogger(ConversionController.class);

    @Autowired
    private ConversionUtility conversionUtility;

    @RequestMapping(value = "conversion/testConvertFile", method = RequestMethod.PUT)
    public SuccessDTO testConvertFile(@RequestBody ConversionFileRequestDTO request) {
        SuccessDTO response = new SuccessDTO();
        //this end-point is not being called from front-end
        try {
            if (request.validate()) {
                File f = new File(request.getFilePath());
                File outFile = null;
                String fileName = f.getName();
                int lastIdx = fileName.lastIndexOf(".");
                String ext = fileName.substring(lastIdx + 1).toLowerCase();
                String base = fileName.substring(0, lastIdx);
                try (BufferedInputStream src = new BufferedInputStream(new FileInputStream(f));) {

                    switch (ext) {
                        case "doc":
                            outFile = conversionUtility.docToPdf(src, base);
                            break;
                        case "docx":
                            outFile = conversionUtility.docxToPdf(src, base);
                            break;
                        case "pdf":
                            outFile = conversionUtility.writeInputToOutput(src, base);
                            break;
                        case "jpg":
                        case "jpeg":
                        case "gif":
                        case "tif":
                        case "tiff":
                        case "png":
                            outFile = conversionUtility.imageToPdf(src, base);
                            break;
                        default:
                            throw new IllegalArgumentException("File Type not yet supported");
                            //break;
                    }

                } catch (IOException e) {
                    e.printStackTrace();
                }

                System.out.println(outFile.getCanonicalPath());
                System.out.println( "Length: " + Long.toString(outFile.length()) );

                response.setSuccess(true);
            }
        } catch (Throwable e) {
            String message = e.getMessage();
            if (StringUtils.isEmpty(message)) {
                message = e.getClass().getName();
            }
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
}
