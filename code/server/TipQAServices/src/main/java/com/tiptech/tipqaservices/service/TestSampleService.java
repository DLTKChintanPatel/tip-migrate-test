// LINT_TAG CFF7FD6006FED77562078503BC471542FED1BF4710690592984D228007EC2A36
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.NCLabel;
import com.tiptech.tipqadatamodel.dto.NCLabelRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.io.File;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import jakarta.servlet.ServletContext;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author CSD5595
 */
@Service(value = "TestSampleService")
@Scope("singleton")
public class TestSampleService {

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    public ReportResponseDTO generateSampleReport(NCLabelRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "ncLabelReport" + File.separator + "testSampleReport.jasper";
        response = this.fillSampleReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillSampleReport(String compiledReportFilePath, NCLabelRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {

        //NC Daily Activity Data      
        List<NCLabel> test = new ArrayList<>();

        JRBeanCollectionDataSource ncLabelDataSource = new JRBeanCollectionDataSource(test);

        NCLabel ncLabel = new NCLabel();
        ncLabel.setNcNumber("58");
        ncLabel.setAuthor("naveen");
        ncLabel.setDate("12012019");
        ncLabel.setNcQty("2456");
        ncLabel.setWoNumber("541");
        ncLabel.setPartNumber("engine");
        ncLabel.setRevision("engine");
        ncLabel.setDefectLocation("hyderabad");
       
        test.add(ncLabel);

        Map parameters = new HashMap();
        parameters.put("reportHeader", "Sample Report");
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncLabelDataSource);
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "Test Sample.pdf");

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

}
