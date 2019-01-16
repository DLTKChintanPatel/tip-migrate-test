// LINT_TAG 41ADCCF224203764EE3D330E9B6BB955F1403D780EA7F7D759EC2D547425829D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import net.sf.jasperreports.engine.JRException;

import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperExportManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.owasp.esapi.errors.ValidationException;
import com.itextpdf.text.Document;
import com.itextpdf.text.pdf.PdfWriter;
import com.itextpdf.text.Paragraph;
import com.tiptech.tipqadatamodel.dto.NCLabelRequestDTO;
import com.tiptech.tipqaservices.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;

public class NCLabelController {

    @Autowired
    ReportService reportService;

    public static void main(String[] args) throws ValidationException, JRException {

        String sourceFileName = "F://TipGit//NCLabel//server//TipQABase//TipQAWeb//src//main//webapp//WEB-INF//reports//ncLabelReport//NCLabelReport.jrxml";
        System.out.println("Compiling Report Design ...");

        try {
            JasperCompileManager.compileReportToFile(sourceFileName);
        } catch (JRException e) {
            e.printStackTrace();
            System.out.println(e);
        }
        System.out.println("Done compiling!!! ...");
        try {
            /* User home directory location */
            //String userHomeDirectory = System.getProperty("user.home");
            /* Output file location */

            System.out.println("PDF Created!!! ...");
            String outputFile = "C://jasperoutput//JasperTableExample.pdf";

            /* List to hold Items */
            List<NCLabelRequestDTO> ncLabelList = new ArrayList<NCLabelRequestDTO>();
            NCLabelRequestDTO ncLabel = new NCLabelRequestDTO();

            ncLabel.setNcNumber("58");
            ncLabel.setAuthor("Naveen");
            ncLabel.setDate("16/01/2019");
            ncLabel.setNcQty("2456");
            ncLabel.setWoNumber("541");
            ncLabel.setPartNumber("Engine");
            ncLabel.setRevision("0479");
            ncLabel.setDefectLocation("Hyderabad");
            ncLabel.setDescription("WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW");
            ncLabelList.add(ncLabel);

            /* Convert List to JRBeanCollectionDataSource */
            JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(ncLabelList);

            /* Map to hold Jasper report Parameters */
            Map<String, Object> parameters = new HashMap<String, Object>();
            parameters.put("ItemDataSource", itemsJRBean);
            /*Using compiled version(.jasper) of Jasper report to generate PDF */
            JasperPrint jasperPrint = JasperFillManager.fillReport("F://TipGit//NCLabel//server//TipQABase//TipQAWeb//src//main//webapp//WEB-INF//reports//ncLabelReport//NCLabelReport.jasper", parameters, itemsJRBean);
            /* outputStream to create PDF */

            try {
                /* outputStream to create PDF */
                Document document = new Document();
                PdfWriter writer = PdfWriter.getInstance(document, new java.io.FileOutputStream("C://jasperoutput//JasperTableExample.pdf"));
                document.open();
                document.add(new Paragraph(sourceFileName));
                document.close();
                writer.close();

            } catch (Exception e) {
                e.printStackTrace();
                System.out.println(e);
            }
            // FileOutputStream outputStream =new FileOutputStream(new SafeFile(outputFile));
            /* Write content to PDF file */
            JasperExportManager.exportReportToPdfFile(jasperPrint, outputFile);

            System.out.println("File Generated");
        } catch (JRException ex) {
            ex.printStackTrace();
            
        }

    }
}
