/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.util.Enumeration;
import java.util.HashMap;
import java.util.List;
import java.util.Properties;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperExportManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.export.JRPdfExporter;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.export.SimplePdfExporterConfiguration;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service(value = "ReportService")
@Scope("singleton")
public class ReportService {
    
    final static Logger logger = LogManager.getLogger(ReportService.class);

    
    /**
     * Convert only one report to pdf stream
     */
    public boolean exportToPdf(JasperPrint jasperPrint, ReportResponseDTO response, String outPutFileName) throws JRException{
        boolean success = false;
        long start = System.currentTimeMillis();
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        JasperExportManager.exportReportToPdfStream(jasperPrint, outputStream);         
        byte[] report = outputStream.toByteArray();
        response.setAttachment(report);
        response.setFilename(outPutFileName);
        logger.info("PDF creation time : "+ (System.currentTimeMillis() - start));
        return success;
    }
    
    /**
     * Convert multiple report to pdf stream
     */
    public boolean exportToPdf(List<JasperPrint> jasperPrintList, ReportResponseDTO response, String outPutFileName) throws JRException{
        boolean success = false;
        long start = System.currentTimeMillis();
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        JRPdfExporter exporter = new JRPdfExporter();	
        exporter.setExporterInput(SimpleExporterInput.getInstance(jasperPrintList));
        exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(outputStream));
        SimplePdfExporterConfiguration configuration = new SimplePdfExporterConfiguration();
        configuration.setCreatingBatchModeBookmarks(true);
        exporter.setConfiguration(configuration);
        exporter.exportReport();
        byte[] report = outputStream.toByteArray();
        response.setAttachment(report);
        response.setFilename(outPutFileName);
        logger.info("PDF creation time : "+ (System.currentTimeMillis() - start));
        return success;
    }
    
     public HashMap<String, String> getLabelsForReport(String filePath) throws FileNotFoundException, IOException{ 
        File file = new File(filePath);
        Properties properties;
        FileInputStream fileInput = new FileInputStream(file);
        properties = new Properties();
        properties.load(fileInput);
        HashMap<String, String> propertyHasMap = new HashMap<String, String>();
        try {    
            Enumeration enuKeys = properties.keys();
            while (enuKeys.hasMoreElements()) {
                 String key = (String) enuKeys.nextElement();
                 String value = properties.getProperty(key);
                 propertyHasMap.put(key, value);
            }                
            return propertyHasMap;
        } catch (Throwable e) {
            System.out.println(e.getMessage());
            return propertyHasMap;
        }
   }

}
