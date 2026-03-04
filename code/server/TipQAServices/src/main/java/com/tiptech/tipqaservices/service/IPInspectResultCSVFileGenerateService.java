// LINT_TAG D048BA71F16A5BE467574D3DE56BAFFDC3C0CF4A979E9DBD8EAA1029FEFC0A4E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqaservices.dto.IPInspectResultCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectResultSerialDTO;
import com.tiptech.tipqaservices.dto.IpLabelRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.CSVField;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
/**
 *
 * @author tab
 */
@Service(value = "IPInspectResultCSVFileGenerateService")
public class IPInspectResultCSVFileGenerateService {
    final static Logger logger = LogManager.getLogger(IPInspectResultCSVFileGenerateService.class);

    @Autowired
    private GWorkOrderDAO gWorkOrderDAO;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ServletContext context;

    @Autowired
    CSVFileGenerateService csvFileGenerateService;

    private static List<CSVField> header;
    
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

    public ReportResponseDTO generatePDFLabel(IpLabelRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ipLabel" + File.separator + "IpLabel.jasper";
        response = fillIpLabelReport(compiledReportFilePath, req);
        return response;
    }

    public ReportResponseDTO fillIpLabelReport(String compiledReportFilePath, IpLabelRequestDTO req) throws  JRException, IllegalArgumentException {

        GWorkOrders wo = null;
        if (StringUtils.isEmpty(req.getPartRevision()) || StringUtils.isEmpty(req.getProject())) {
            // get work order, see if it's there
            wo = gWorkOrderDAO.getWorkOrder(req.getWorkOrder(), req.getBusinessUnit());
        }
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy hh:mm:ss a");
        String strDate = df.format(req.getInspectDate());
        Map parameters = new HashMap(11);
        parameters.put("workOrder", req.getWorkOrder());
        parameters.put("workOrderBar", req.getWorkOrder());
        parameters.put("partNumber", req.getPartNumber());
        parameters.put("partNumberBar", req.getPartNumber());
        parameters.put("qtyAccept", req.getQtyAccept().toString());
        parameters.put("qtyLot", req.getQtyLot().toString());
        parameters.put("inspectDate", strDate);
        parameters.put("inspectBy", req.getInspectBy());

        if (StringUtils.isEmpty(req.getPartRevision()) && wo != null) {
            parameters.put("partRevision", wo.getPartRevision());
        } else {
            parameters.put("partRevision", req.getPartRevision());
        }

        if (StringUtils.isEmpty(req.getProject()) && wo != null) {
            parameters.put("project", wo.getProject());
        } else {
            parameters.put("project", req.getProject());
        }
        String temp = (String) parameters.get("project");
        if (temp != null) {
            temp = temp.toUpperCase();
        }
        parameters.put("projectBar", temp);

        List<String> noContent = new ArrayList<>();
        JRBeanCollectionDataSource empty = new JRBeanCollectionDataSource(noContent);

        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, empty);
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "IpLabel.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
}
