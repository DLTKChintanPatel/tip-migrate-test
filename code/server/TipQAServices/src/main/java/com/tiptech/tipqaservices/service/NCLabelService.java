// LINT_TAG 2F462D2C882338B97CBF1C9137E47A9AFED060FDA813B406EA96CDDCA0550B2D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.NCLabel;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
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

import static java.util.Objects.isNull;

//public class NCLabelService {
//
//    public static void main(String[] args) {
//        String sourceFileName = "F://TipGit//NCLabel//server//TipQABase//TipQAWeb//src//main//webapp//WEB-INF//reports//ncLabelReport//NCLabelReport.jrxml";
//        System.out.println("Compiling Report Design ...");
//        try {
//            JasperCompileManager.compileReportToFile(sourceFileName);
//        } catch (JRException e) {
//            e.printStackTrace();
//        }
//        System.out.println("Done compiling!!! ...");
//    }
//}

/**
 *
 * @author CSD5595
 */
@Service(value = "NCLabelService")
@Scope("singleton")
public class NCLabelService {

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    public ReportResponseDTO generateNCLabelReport(NcBaseDTO request) throws JRException, IOException, Exception {
        
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "ncLabelReport" + File.separator;
        String fileName = (request.getNcLabelVersion() == 1) ? "NCLabelReport.jasper" : "NCLabelReport2.jasper";
        compiledReportFilePath += fileName;
        response = this.fillNCLabelReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillNCLabelReport(String compiledReportFilePath, NcBaseDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
 
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        if(isNull(ncRecord)) {}
        
//        String webAppContextPath = context.getRealPath("");
//        String fileForLabels = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncLabelReport" + File.separator + "ncProcessReport.properties";
//        Map<String,String> reportLabels = reportService.getLabelsForReport(fileForLabels);

        //NC Label Data      
        List<NCLabel> test = new ArrayList<>();
        //ArrayList<LabelValuePairDTO> labelContents = new ArrayList<>();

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
        //ncLabel.setBusinessUnits("ORA");
        ncLabel.setDescription("bad replacemenmt");
        test.add(ncLabel);

        Map parameters = new HashMap();
        parameters.put("reportHeader", "Sample Report");
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncLabelDataSource);
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "NCLabel.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
 
    }
    

}

