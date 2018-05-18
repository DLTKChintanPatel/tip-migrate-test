// LINT_TAG 8AC75C46067567AB6BC274BFEC02D01C8A39CB6A3D0505FF62663CED9D961F53
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.TestInspectionCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.CSVField;
import java.util.ArrayList;
import java.util.List;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;
/**
 *
 * @author tab
 */
@Service(value = "TestInspectionCSVFileGenerateService")
public class TestInspectionCSVFileGenerateService {
    final static Logger logger = LogManager.getLogger(TestInspectionCSVFileGenerateService.class);
    
    @Autowired
    CSVFileGenerateService csvFileGenerateService;
    
    private static ArrayList<CSVField> header;
    
    static {
        header = new ArrayList<>();
        header.add(new CSVField("operator", "OPERATOR"));
        header.add(new CSVField("operationCode", "OPERATION_CODE"));
        header.add(new CSVField("serialNumber", "SERIAL_NUMBER"));
        header.add(new CSVField("partNumber", "PART_NUMBER"));
        header.add(new CSVField("defectCode", "DEFECT_CODE"));
        header.add(new CSVField("defectDesc", "DEFECT_DESC"));
        header.add(new CSVField("retest", "RETEST"));
        header.add(new CSVField("comments", "COMMENTS"));
    }
    
    public ReportResponseDTO generateCSV(String fileName, TestInspectionCSVGenerateRequestDTO req) {
        Map<String, String> entry = new HashMap<>();
        entry.put("operator", req.getOperator());
        entry.put("operationCode", req.getOperationCode());
        entry.put("serialNumber", req.getSerialNumber());
        entry.put("partNumber", req.getPartNumber());
        entry.put("defectCode", req.getDefectCode());
        entry.put("defectDesc", req.getDefectDesc());
        entry.put("retest", req.getRetest());
        entry.put("comments", req.getComments());
        List<Map<String, String>> entries = new ArrayList<>();
        entries.add(entry);
        return csvFileGenerateService.generateCSV(fileName, header, entries);
    }
}
