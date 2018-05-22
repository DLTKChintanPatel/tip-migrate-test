// LINT_TAG 1F8C8F311C27470E4F111F65687F640A4E7A6530FD4006F4A6D6DBA39222743
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.IPInspectResultCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectResultSerialDTO;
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
@Service(value = "IPInspectResultCSVFileGenerateService")
public class IPInspectResultCSVFileGenerateService {
    final static Logger logger = LogManager.getLogger(IPInspectResultCSVFileGenerateService.class);
    
    @Autowired
    CSVFileGenerateService csvFileGenerateService;
    
    private static ArrayList<CSVField> header;
    
    static {
        header = new ArrayList<>();
        header.add(new CSVField("workOrder", "WORK_ORDER"));
        header.add(new CSVField("partNumber", "PART_NUMBER"));
        header.add(new CSVField("partDesc", "PART_DESC"));
        header.add(new CSVField("lotQty", "LOG_QTY"));
        header.add(new CSVField("qtyAccepted", "QTY_ACCEPTED"));
        header.add(new CSVField("loginId", "LOGINID"));
        header.add(new CSVField("remarks", "REMARKS"));
        header.add(new CSVField("etiHours", "ETI_HOURS"));
        header.add(new CSVField("modifications", "MODIFICATIONS"));
        for(int i = 1; i < 31; i++) {
            header.add(new CSVField("serialNumber" + i, "SERIAL_NUMBER_" + i));
        }
        for(int i = 1; i < 31; i++) {
            header.add(new CSVField("ncNumber" + i, "NC_NUMBER_" + i));
            header.add(new CSVField("ncStatus" + i, "NC_STATUS_" + i));
        }
    }
    
    public ReportResponseDTO generateCSV(String fileName, IPInspectResultCSVGenerateRequestDTO req) {
        Map<String, String> entry = new HashMap<>();
        if(req.getWorkOrder() != null) {
            entry.put("workOrder", req.getWorkOrder());
        }
        if(req.getPartNumber() != null) {
            entry.put("partNumber", req.getPartNumber());
        }
        if(req.getPartDesc() != null) {
            entry.put("partDesc", req.getPartDesc());
        }
        if(req.getLotQty() != null) {
            entry.put("lotQty", req.getLotQty().toString());
        }
        if(req.getQtyAccepted() != null) {
            entry.put("qtyAccepted", req.getQtyAccepted().toString());
        }
        if(req.getLoginId() != null) {
            entry.put("loginId", req.getLoginId());
        }
        if(req.getRemarks() != null) {
            entry.put("remarks", req.getRemarks());
        }
        if(req.getEtiHours() != null) {
            entry.put("etiHours", req.getEtiHours());
        }
        if(req.getModifications() != null) {
            entry.put("modifications", req.getModifications());
        }
        if(req.getSerialList() != null) {
            int i = 1;
            for(IPInspectResultSerialDTO serial : req.getSerialList()) {
                if(serial.getSerialNumber() != null) {
                    entry.put("serialNumber" + i, serial.getSerialNumber());
                }
                if(serial.getChildNcsn() != null) {
                    entry.put("ncNumber" + i, serial.getChildNcsn().toString());
                }
                if(serial.getChildNcsnStatus() != null) {
                    entry.put("ncStatus" + i, serial.getChildNcsnStatus());
                }
                if(++i == 31) {
                    break;
                }
            }
        }
        List<Map<String, String>> entries = new ArrayList<>();
        entries.add(entry);
        return csvFileGenerateService.generateCSV(fileName, header, entries);
    }
}
