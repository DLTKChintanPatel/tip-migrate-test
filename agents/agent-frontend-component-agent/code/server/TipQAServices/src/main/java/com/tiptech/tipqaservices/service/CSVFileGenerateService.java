// LINT_TAG B344680E70CC3ED67F785C5A2718F7256ED2453DA9A5982E10393A3B1B8160D4
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.CSVField;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;

/**
 *
 * @author Anand
 */
@Service(value = "CSVFileGenerateService")
public class CSVFileGenerateService {

    final static Logger logger = LogManager.getLogger(CSVFileGenerateService.class);
    //Delimiter used in CSV file
    private static final String QUOTE = "\"";
    private static final String COMMA_DELIMITER = ",";
    private static final String NEW_LINE_SEPARATOR = "\n";

    public ReportResponseDTO generateCSV(String fileName, List<CSVField> fields, List<Map<String, String>> entries) {

        ReportResponseDTO response = new ReportResponseDTO();

        ByteArrayOutputStream bout = new ByteArrayOutputStream();
        try {
            boolean isFirst = true;
            //Write the CSV file header
            for (CSVField field : fields) {
                //Write a comma separator if needed
                if(!isFirst) {
                    bout.write(COMMA_DELIMITER.getBytes());
                }
                isFirst = false;
                //Write a header field
                bout.write(QUOTE.getBytes());
                bout.write(escapeQuotes(field.getFieldHeader()).getBytes());
                bout.write(QUOTE.getBytes());
            }
            //Add a new line separator after the header
            bout.write(NEW_LINE_SEPARATOR.getBytes());
            //Write each entry to the CSV field
            for (Map<String, String> entry : entries) {
                isFirst = true;
                //Write each field in an entry
                for (CSVField field : fields) {
                    //Write a comma separator if needed
                    if(!isFirst) {
                        bout.write(COMMA_DELIMITER.getBytes());
                    }
                    isFirst = false;
                    //Write a data field
                    bout.write(QUOTE.getBytes());
                    bout.write(escapeQuotes(entry.getOrDefault(field.getFieldName(), "")).getBytes());
                    bout.write(QUOTE.getBytes());
                }
                //Add a new line separator after each entry
                bout.write(NEW_LINE_SEPARATOR.getBytes());
            }
        } catch (Exception e) {
            System.out.println("Error in CsvFileWriter !!!");
            e.printStackTrace();
        } finally {

            try {
                bout.flush();
                bout.close();
                byte[] byteArray = bout.toByteArray();
                response.setAttachment(byteArray);
                response.setFilename(fileName);
                System.out.println("CSV file was created successfully !!!");
            } catch (IOException e) {
                System.out.println("Error while flushing/closing fileWriter !!!");
                e.printStackTrace();
            }

        }

        return response;
    }
    
    private String escapeQuotes(String text) {
        return text.replaceAll("\"", "\"\"");
    }
}
