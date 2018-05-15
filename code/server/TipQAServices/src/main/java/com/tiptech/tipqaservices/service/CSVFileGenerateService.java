package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.TestInspectionCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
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
    private static final String COMMA_DELIMITER = ",";
    private static final String NEW_LINE_SEPARATOR = "\n";

    //CSV file header
    private static final String FILE_HEADER = "OPERATOR, OPERATION_CODE, SERIAL_NUMBER, PART_NUMBER, DEFECT_CODE, DEFECT_DESC, RETEST, COMMENTS";

    public ReportResponseDTO generateCSV(String fileName, TestInspectionCSVGenerateRequestDTO req) {

        ReportResponseDTO response = new ReportResponseDTO();

        TestInspectionCSVGenerateRequestDTO label = new TestInspectionCSVGenerateRequestDTO(req.getOperator(), req.getOperationCode(), req.getSerialNumber(), req.getPartNumber(), req.getDefectCode(), req.getDefectDesc(), req.getRetest(), req.getComments());

        List<TestInspectionCSVGenerateRequestDTO> labelData = new ArrayList<>();
        labelData.add(label);

        ByteArrayOutputStream bout = new ByteArrayOutputStream();
        try {
            //Write the CSV file header
            bout.write(FILE_HEADER.getBytes());
            //Add a new line separator after the header
            bout.write(NEW_LINE_SEPARATOR.getBytes());

            //Write a new data object list to the CSV file
            for (TestInspectionCSVGenerateRequestDTO data : labelData) {
                bout.write(data.getOperator().getBytes());
                bout.write(COMMA_DELIMITER.getBytes());
                bout.write(data.getDefectCode().getBytes());
                bout.write(COMMA_DELIMITER.getBytes());
                bout.write(data.getSerialNumber().getBytes());
                bout.write(COMMA_DELIMITER.getBytes());
                bout.write(data.getPartNumber().getBytes());
                bout.write(COMMA_DELIMITER.getBytes());
                bout.write(data.getDefectCode().getBytes());
                bout.write(COMMA_DELIMITER.getBytes());
                bout.write(data.getDefectDesc().getBytes());
                bout.write(COMMA_DELIMITER.getBytes());
                bout.write(data.getRetest().getBytes());
                bout.write(COMMA_DELIMITER.getBytes());
                bout.write(data.getComments().getBytes());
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
}
