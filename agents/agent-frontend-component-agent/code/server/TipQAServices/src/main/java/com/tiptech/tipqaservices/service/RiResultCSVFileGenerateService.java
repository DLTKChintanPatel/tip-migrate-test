// LINT_TAG CEE42073440CF9EEB36A176E8B84FEC0BCE67FC11F090C264A4167341BEE266B
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.RiResultCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.CSVField;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service(value = "RiResultCSVFileGenerateService")
public class RiResultCSVFileGenerateService {
    final static Logger logger = LogManager.getLogger(RiResultCSVFileGenerateService.class);

    @Autowired
    CSVFileGenerateService csvFileGenerateService;

    private static List<CSVField> header;

    static {
        header = new ArrayList<>();
        header.add(new CSVField("receiverNum", "RECEIVER_NUMBER"));
        header.add(new CSVField("poNumber", "PO_NUMBER"));
        header.add(new CSVField("lineNumber", "LINE_NUMBER"));
        header.add(new CSVField("partNumber", "PART_NUMBER"));
        header.add(new CSVField("partDesc", "PART_DESCRIPTION"));
        header.add(new CSVField("partRevision", "PART_REVISION"));
        header.add(new CSVField("supplier", "SUPPLIER"));
        header.add(new CSVField("shelfLifeExpire", "SHELF_LIFE_EXPIRE"));
        header.add(new CSVField("lotQty", "LOT_QTY"));
        header.add(new CSVField("acceptedQty", "ACCEPTED_QTY"));
        header.add(new CSVField("inspectedBy", "INSPECTED_BY"));
        header.add(new CSVField("remarks", "REMARKS"));
        header.add(new CSVField("siteCode", "SITE_CODE"));
        header.add(new CSVField("wdsProject", "PROJECT"));
        header.add(new CSVField("projectDesc", "PROJECT_DESCRIPTION"));
        header.add(new CSVField("uom", "UOM"));
        header.add(new CSVField("serialNumber", "SERIAL_NUMBER_"));
        header.add(new CSVField("lotCode", "LOT_CODE"));
//        for(int i = 1; i < 31; i++) {
//            header.add(new CSVField("serialNumber" + i, "SERIAL_NUMBER_" + i));
//            header.add(new CSVField("lotCode" + i, "LOT_CODE" + i));
//        }
    }

    public ReportResponseDTO generateCSV(String fileName, RiResultCSVGenerateRequestDTO req) {
        Map<String, String> entry = new HashMap<>();
        if(req.getReceiverNum() != null) {
            entry.put("receiverNum", req.getReceiverNum());
        }
        if(req.getPoNumber() != null) {
            entry.put("poNumber", req.getPoNumber());
        }
        if(req.getLineNumber() != null) {
            entry.put("lineNumber", req.getLineNumber().toString());
        }
        if(req.getPartNumber() != null) {
            entry.put("partNumber", req.getPartNumber());
        }
        if(req.getPartDesc() != null) {
            entry.put("partRevision", req.getPartDesc());
        }
        if(req.getSupplier() != null) {
            entry.put("supplier", req.getSupplier());
        }
        if(req.getShelfLifeExpire() != null) {
            entry.put("shelfLifeExpire", req.getShelfLifeExpire().toString());
        }
        if(req.getLotQty() != null) {
            entry.put("lotQty", req.getLotQty().toString());
        }
        if(req.getAcceptedQty() != null) {
            entry.put("acceptedQty", req.getAcceptedQty().toString());
        }
        if(req.getInspectedBy() != null) {
            entry.put("inspectedBy", req.getInspectedBy());
        }
        if(req.getRemarks() != null) {
            entry.put("remarks", req.getRemarks());
        }
        if(req.getSiteCode() != null) {
            entry.put("siteCode", req.getSiteCode());
        }
        if(req.getWdsProject() != null) {
            entry.put("wdsProject", req.getWdsProject());
        }
        if(req.getProjectDesc() != null) {
            entry.put("projectDesc", req.getProjectDesc());
        }
        if(req.getUom() != null) {
            entry.put("uom", req.getUom());
        }
        if(req.getProjectDesc() != null) {
            entry.put("lotCode", req.getLotCode());
        }
        if(req.getUom() != null) {
            entry.put("serialNumber", req.getSerialNumber());
        }
//        if(req.getSerialList() != null) {
////            int i = 1;
////            for(RiResultSerialDTO serial : req.getSerialList()) {
////                if(serial.getSerialNumber() != null) {
////                    entry.put("serialNumber" + i, serial.getSerialNumber());
////                }
////                if(serial.getLotCode() != null) {
////                    entry.put("lotCode" + i, serial.getLotCode());
////                }
////                if(++i == 31) {
////                    break;
////                }
////            }
////        }
        List<Map<String, String>> entries = new ArrayList<>();
        entries.add(entry);
        return csvFileGenerateService.generateCSV(fileName, header, entries);
    }
}
