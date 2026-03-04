// LINT_TAG 205E7806B8571266E4788AAFBD461EC8944228FCC9F4DFC8DB2F96619D2F5433
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.UidLabelRequestDTO;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 *
 * @author CSD5595
 */
@Service(value = "UidLabelService")
@Scope("singleton")
public class UidLabelService {

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;
    
    public ReportResponseDTO generateUidLabel(UidLabelRequestDTO request) throws JRException, IOException, Exception {
        
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath;
        if("T".equals(request.getWithBarcode())) {
            compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "uidLabelWithBarcode" + File.separator + "UidLabelWithBarcode.jasper";
        } else {
            compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "uidLabelWithoutBarcode" + File.separator + "UidLabelWithoutBarcode.jasper";
        }
        response = this.fillUidLabel(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillUidLabel(String compiledReportFilePath, UidLabelRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {

        List<UidLabelRequestDTO> test = new ArrayList<>();
        test.add(request);

        JRBeanCollectionDataSource uidLabelDataSource = new JRBeanCollectionDataSource(test);

        Map parameters = new HashMap();
        parameters.put("reportHeader", "Sample Report");
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, uidLabelDataSource);
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "UidLabel.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
 
    }
    

}

