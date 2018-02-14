/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.CaAging;
import com.tiptech.tipqadatamodel.domain.CaAppr;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSearchDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CaBaseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierPerformanceReportDTO;
import static com.tiptech.tipqaservices.service.SupplierPerformanceReportService.logger;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service(value = "CorrectiveActionReportService")
@Scope("singleton")
public class CorrectiveActionReportService {
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;
    
    @Autowired
    private ReportService reportService;
    
    public ReportResponseDTO generateCorrectiveActionReport(CaBaseDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"caProcessReport" + File.separator + "caProcessReport.jasper";
        response = this.fillJasperReport(compiledReportFilePath, request);
        return response;
    }

    private ReportResponseDTO fillJasperReport(String compiledReportFilePath, CaBaseDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException {        
        Correct caRecord = correctiveActionDAO.getCaRecords(request.getBusinessUnit(), request.getCasn());
        String webAppContextPath = context.getRealPath("");
        String fileForLabels = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"caProcessReport" + File.separator + "caProcessReport.properties";
        HashMap<String,String> reportLabels = reportService.getLabelsForReport(fileForLabels);

        //CA Report Header Data
        ArrayList<LabelValuePairDTO> headerContents = new ArrayList<>();
        fillHeaderContents(headerContents, caRecord);
        JRBeanCollectionDataSource headerDataSource = new JRBeanCollectionDataSource(headerContents);
        
        //CA Identification Data
        ArrayList<LabelValuePairDTO> caIdentificationData = new ArrayList<>();
        fillIdentificationData(caIdentificationData, caRecord, reportLabels);
        JRBeanCollectionDataSource caIdentificationDataSource = new JRBeanCollectionDataSource(caIdentificationData);
        
        //CA Discrepancy Data
//        ArrayList<CaProcessTabDTO> caDiscrepancyData = new ArrayList<>();
//        fillCaDiscrepancyData(caDiscrepancyData);
//        JRBeanCollectionDataSource caDiscrepancyDataSource = new JRBeanCollectionDataSource(caDiscrepancyData);
                   
        //CA cause/corrective action Data
//        ArrayList<CaProcessTabDTO> caCauseCorrectiveData = new ArrayList<>();
//        fillCaCauseCorrectiveData(caCauseCorrectiveData);
//        JRBeanCollectionDataSource caCauseCorrectiveDataSource = new JRBeanCollectionDataSource(caCauseCorrectiveData);
        
        //CA Followup data
//        ArrayList<CaProcessTabDTO> ncFollowupData = new ArrayList<>();
//        fillFollowUpDate(ncFollowupData);
//        JRBeanCollectionDataSource caFollowupDataSource = new JRBeanCollectionDataSource(ncFollowupData);
           
        //CA Approval Data        
        List<CaAppr> approvalRows = correctiveActionDAO.getCaApprovals(caRecord.getCasn(), caRecord.getBusinessUnit());
        List<String> approvalAttachments = new ArrayList<>();
        fillApprovalData(approvalRows, approvalAttachments, caRecord);
        JRBeanCollectionDataSource caApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);
        
        //CA Closure Data        
//        ArrayList<CaProcessTabDTO> caClosureData = new ArrayList<>();
//        fillCaClosure(caClosureData);
//        JRBeanCollectionDataSource caClosureDataSource = new JRBeanCollectionDataSource(caClosureData);
        
        //CA Action History Data        
        ArrayList<CaAging> actionHistoryData = new ArrayList<>();
        fillActionHistory(actionHistoryData, caRecord);
        JRBeanCollectionDataSource caActionHistoryDataSource = new JRBeanCollectionDataSource(actionHistoryData);
        
        //CA Task Plan Data        
//        ArrayList<CaTaskPlanReportDTO> caTaskPlanData = new ArrayList<>();
//        fillTaskPlanData(caTaskPlanData);
//        JRBeanCollectionDataSource caTaskPlanDataSource = new JRBeanCollectionDataSource(caTaskPlanData);
        
        
        Map parameters = new HashMap();
        byte dearr[] = userInfo.getReportHeaderImage();
        InputStream companyLogoStream = new ByteArrayInputStream(dearr);
        BufferedImage image = ImageIO.read(companyLogoStream);
        parameters.put("companyLogo", image);
        parameters.put("reportHeader", "Corrective Action Process Report");
        parameters.put("caNumber", "CA00000326");
        parameters.put("revision", "A");
        parameters.put("assignedTo", "njp");
        parameters.put("assignedToName", "Niraj Patel");
        parameters.put("initiatedBy", "njp");
        parameters.put("initiatedByName", "Niraj Patel");
        parameters.put("status", "WCL");
        parameters.put("businessUnit", "ORA");
        parameters.put("caQty", new BigDecimal(BigInteger.ONE));

        parameters.put("headerDataSource", headerDataSource);
        parameters.put("caIdentificationDataSource", caIdentificationDataSource);
//        parameters.put("caDiscrepancyDataSource", caDiscrepancyDataSource);
//        parameters.put("caCauseCorrectiveDataSource", caCauseCorrectiveDataSource);
        //Multiple ncApprovalData
        parameters.put("caApprovalsDataSource", caApprovalDataSource);
        parameters.put("caApprovalComments", "Everything looks good");
        parameters.put("caApprovalAttachments", approvalAttachments);
        //
//        parameters.put("caFollowupDataSource", caFollowupDataSource);
//        parameters.put("caClosureDataSource", caClosureDataSource);
//        parameters.put("caActionHistoryDataSource", caActionHistoryDataSource);
//        parameters.put("caTaskPlanDataSource", caTaskPlanDataSource);
               
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, caRecord.getCanumber()+"_"+"Ca Process Report.pdf");
        
        return response;
    }
    
    private static void fillHeaderContents(ArrayList<LabelValuePairDTO> headerContents, Correct correct) {
        headerContents.add(new LabelValuePairDTO("CA Number", correct.getCanumber()));
        headerContents.add(new LabelValuePairDTO("Revision", correct.getCaRev()));
        headerContents.add(new LabelValuePairDTO("CA Quantity", correct.getCaLotQty()!=null?correct.getCaLotQty().toString() : null));
        headerContents.add(new LabelValuePairDTO("Status", correct.getCaStatus()));
        headerContents.add(new LabelValuePairDTO("barcode", correct.getCanumber()));
        headerContents.add(new LabelValuePairDTO("Assigned To", correct.getCaWhoResp()));
        headerContents.add(new LabelValuePairDTO("Initiated By", correct.getCaInspector()));
    }
    
    private static List<Field> getAllFields(List<Field> fields, Class<?> type) {
        fields.addAll(Arrays.asList(type.getDeclaredFields()));
 
        if (type.getSuperclass() != null) {
            fields = getAllFields(fields, type.getSuperclass());
        }
        return fields;
    }
    
    private static void fillIdentificationData(ArrayList<LabelValuePairDTO> identificationData, Correct caRecord, HashMap<String,String> reportLabels) throws IllegalArgumentException, IllegalAccessException {
        
        Object fieldValueObject;
        
        List<Field> allFields = getAllFields(new ArrayList(), caRecord.getClass());
        for (Field field : allFields){
            if(reportLabels.containsKey("identification."+field.getName())){
                field.setAccessible(true);
                fieldValueObject = field.get(caRecord);
                if (fieldValueObject != null) {
                   identificationData.add(new LabelValuePairDTO(reportLabels.get("identification."+field.getName()), fieldValueObject.toString()));
                } 
                field.setAccessible(false);
            }
        }
//        headerContents.add(new LabelValuePairDTO("Summary", "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic "));
//        headerContents.add(new LabelValuePairDTO("Receiver Number", "00988811"));
//        headerContents.add(new LabelValuePairDTO("Supplier", "2038"));
//        headerContents.add(new LabelValuePairDTO("CA Quantity", "1"));
//        headerContents.add(new LabelValuePairDTO("Status", "WCL"));
//        headerContents.add(new LabelValuePairDTO("PO/Line Number", "17-030102	1"));
//        headerContents.add(new LabelValuePairDTO("Assigned To", "njp  Niraj Patel"));
//        headerContents.add(new LabelValuePairDTO("Date Created", "3/9/2017 10:40:34 AM"));
    }
    
//    private static void fillCaDiscrepancyData(ArrayList<CaProcessTabDTO> response) {
//        //Create letter A dto
//        CaProcessTabDTO letterA = new CaProcessTabDTO();
//        List<String> attachments = new ArrayList<>();
//        attachments.add("test_attach.abc");
//        attachments.add("abc.ext");
//        
//        letterA.setLetter("A");
//        letterA.setDescriptionText1("This is descripancy text for letter A.");
//        letterA.setAttachmentNames1(attachments); 
//        letterA.setDescriptionText2("This is ERA comment for letter A.");
//        letterA.setAttachmentNames2(attachments);    
//        letterA.setDescriptionText3("This is Containment Action for letter A.");
//        letterA.setAttachmentNames3(attachments);      
//        letterA.setDescriptionText4("This is Risk Assessment letter A.");
//        letterA.setAttachmentNames4(attachments);        
//        
//        List<LabelValuePairDTO> letterContents1 = new ArrayList<>();
//        letterContents1.add(new LabelValuePairDTO("Quantity", "1"));
//        letterContents1.add(new LabelValuePairDTO("Revised By", "njp  Niraj Patel"));
//        letterContents1.add(new LabelValuePairDTO("Quantity", "1"));
//        letterContents1.add(new LabelValuePairDTO("Defect Code", "ASSEMBLY  Applieis to Assembly"));
//        letterContents1.add(new LabelValuePairDTO("CA Number", "CA00000003"));
//        letterContents1.add(new LabelValuePairDTO("Defect Location", "Surface"));
//        letterContents1.add(new LabelValuePairDTO("Process Code", "PC1"));
//        letterA.setLetterContents1(letterContents1);
//        
//        List<LabelValuePairDTO> letterContents2 = new ArrayList<>();
//        letterContents2.add(new LabelValuePairDTO("ERA Implemented", "T"));
//        letterContents2.add(new LabelValuePairDTO("ERA Performed By", "njp  Niraj Patel"));
//        letterContents2.add(new LabelValuePairDTO("Date Revised", "2/1/2018"));
//        letterContents2.add(new LabelValuePairDTO("Revision", "1"));
//        letterA.setLetterContents2(letterContents2);
//        
//        List<LabelValuePairDTO> letterContents3 = new ArrayList<>();
//        letterContents3.add(new LabelValuePairDTO("Containment Implemented", "T"));
//        letterContents3.add(new LabelValuePairDTO("Performed By", "njp  Niraj Patel"));
//        letterContents3.add(new LabelValuePairDTO("Date Containment Completed", "2/1/2018"));
//        letterA.setLetterContents3(letterContents3);
//        
//        List<LabelValuePairDTO> letterContents4 = new ArrayList<>();
//        letterContents4.add(new LabelValuePairDTO("Risk Assessment Completed", "T"));
//        letterContents4.add(new LabelValuePairDTO("Completed By", "njp  Niraj Patel"));
//        letterContents4.add(new LabelValuePairDTO("Date Risk Assessment Completed", "2/1/2018"));
//        letterContents4.add(new LabelValuePairDTO("Risk Assessment Level", "MBU RISK ASSESSMENT"));
//        letterA.setLetterContents4(letterContents4);
//    
//        response.add(letterA);
//        
//        //Create letter B dto
//        CaProcessTabDTO letterB = new CaProcessTabDTO();
//        letterB.setLetter("B");
//        letterB.setDescriptionText1("This is descripancy text for letter A.");
//        letterB.setAttachmentNames1(attachments); 
//        letterB.setDescriptionText2("This is ERA comment for letter A.");
//        letterB.setAttachmentNames2(attachments);    
//        letterB.setDescriptionText3("This is Containment Action for letter A.");
//        letterB.setAttachmentNames3(attachments);      
//        letterB.setDescriptionText4("This is Risk Assessment letter A.");
//        letterB.setAttachmentNames4(attachments);        
//        
//        List<LabelValuePairDTO> letterContents1b = new ArrayList<>();
//        letterContents1b.add(new LabelValuePairDTO("Quantity", "1"));
//        letterContents1b.add(new LabelValuePairDTO("Revised By", "njp  Niraj Patel"));
//        letterContents1b.add(new LabelValuePairDTO("Quantity", "1"));
//        letterContents1b.add(new LabelValuePairDTO("Defect Code", "ASSEMBLY  Applieis to Assembly"));
//        letterContents1b.add(new LabelValuePairDTO("CA Number", "CA00000003"));
//        letterContents1b.add(new LabelValuePairDTO("Defect Location", "Surface"));
//        letterContents1b.add(new LabelValuePairDTO("Process Code", "PC1"));
//        letterB.setLetterContents1(letterContents1b);
//        
//        List<LabelValuePairDTO> letterContents2b = new ArrayList<>();
//        letterContents2b.add(new LabelValuePairDTO("ERA Implemented", "T"));
//        letterContents2b.add(new LabelValuePairDTO("ERA Performed By", "njp  Niraj Patel"));
//        letterContents2b.add(new LabelValuePairDTO("Date Revised", "2/1/2018"));
//        letterContents2b.add(new LabelValuePairDTO("Revision", "1"));
//        letterB.setLetterContents2(letterContents2b);
//        
//        List<LabelValuePairDTO> letterContents3b = new ArrayList<>();
//        letterContents3b.add(new LabelValuePairDTO("Containment Implemented", "T"));
//        letterContents3b.add(new LabelValuePairDTO("Containment Performed By", "njp  Niraj Patel"));
//        letterContents3b.add(new LabelValuePairDTO("Date Containment Completed", "2/1/2018"));
//        letterB.setLetterContents3(letterContents3b);
//        
//        List<LabelValuePairDTO> letterContents4b = new ArrayList<>();
//        letterContents4b.add(new LabelValuePairDTO("Risk Assessment Completed", "T"));
//        letterContents4b.add(new LabelValuePairDTO("Risk Assessment Completed By", "njp  Niraj Patel"));
//        letterContents4b.add(new LabelValuePairDTO("Date Risk Assessment Completed", "2/1/2018"));
//        letterContents4b.add(new LabelValuePairDTO("Risk Assessment Level", "MBU RISK ASSESSMENT"));
//        letterB.setLetterContents4(letterContents4b);
//    
//        response.add(letterB);
//    }
//    
//    private static void fillCaCauseCorrectiveData(ArrayList<CaProcessTabDTO> response) {
//        //Create letter A dto
//        
//        CaProcessTabDTO letterA = new CaProcessTabDTO();
//        List<String> attachments = new ArrayList<>();
//        attachments.add("test_attach.abc");
//        attachments.add("abc.ext");
//        
//        
//        /** Section1 - "General"
//         *  Section2 - "Root cause analysis/cause description"
//         *  Section3 - "Corrective Action section and description"
//         *  Section4 - "Preventive action section description section"
//         */
//        letterA.setLetter("A");
//        letterA.setDescriptionText2("This is D4 Root cause analysys text for letter A.");
//        letterA.setAttachmentNames2(attachments); 
//        letterA.setDescriptionText3("This is D5 Corrective Action description text for letter A.");
//        letterA.setAttachmentNames3(attachments);    
//        letterA.setDescriptionText4("This is D& preventive action description for letter A.");
//        letterA.setAttachmentNames4(attachments);            
//
//        List<LabelValuePairDTO> letterContents1 = new ArrayList<>();
//        letterContents1.add(new LabelValuePairDTO("Cause Code", "BC - Ben's Case Code"));
//        letterContents1.add(new LabelValuePairDTO("Corrective Action Code", "CA"));
//        letterContents1.add(new LabelValuePairDTO("Revised By", "njp - Niraj Patel"));
//        letterContents1.add(new LabelValuePairDTO("Action Due", " 2/22/2018"));
//        letterContents1.add(new LabelValuePairDTO("Revision", "2"));
//        letterContents1.add(new LabelValuePairDTO("Task Planning Required", "T"));
//        letterContents1.add(new LabelValuePairDTO("Preventive Action", "T"));
//        letterContents1.add(new LabelValuePairDTO("Corrective Action", "T"));
//        letterA.setLetterContents1(letterContents1);
//
//        
//        List<LabelValuePairDTO> letterContents2 = new ArrayList<>();
//        letterContents2.add(new LabelValuePairDTO("RCA Defined", "T"));
//        letterContents2.add(new LabelValuePairDTO("RCA Performed By", "njp  Niraj Patel"));
//        letterContents2.add(new LabelValuePairDTO("Date RCA Defined", "2/1/2018"));
//        letterA.setLetterContents2(letterContents2);
//        
//        List<LabelValuePairDTO> letterContents3 = new ArrayList<>();
//        letterContents3.add(new LabelValuePairDTO("CA Verified", "T"));
//        letterContents3.add(new LabelValuePairDTO("CA Verified By", "njp  Niraj Patel"));
//        letterContents3.add(new LabelValuePairDTO("Date CA Verified", "2/1/2018"));
//        letterA.setLetterContents3(letterContents3);
//    
//        response.add(letterA);
//        
//        //Create letter B dto
//        CaProcessTabDTO letterB = new CaProcessTabDTO();
//        letterB.setLetter("B");
//        letterB.setDescriptionText2("This is D4 Root cause analysys text for letter B.");
//        letterB.setAttachmentNames2(attachments); 
//        letterB.setDescriptionText3("This is D5 Corrective Action description text for letter B.");
//        letterB.setAttachmentNames3(attachments);    
//        letterB.setDescriptionText4("This is D& preventive action description for letter B.");
//        letterB.setAttachmentNames4(attachments);            
//
//        List<LabelValuePairDTO> letterContents1b = new ArrayList<>();
//        letterContents1b.add(new LabelValuePairDTO("Cause Code", "BC - Ben's Case Code"));
//        letterContents1b.add(new LabelValuePairDTO("Corrective Action Code", "CA"));
//        letterContents1b.add(new LabelValuePairDTO("Revised By", "njp - Niraj Patel"));
//        letterContents1b.add(new LabelValuePairDTO("Action Due", " 2/22/2018"));
//        letterContents1b.add(new LabelValuePairDTO("Revision", "2"));
//        letterContents1b.add(new LabelValuePairDTO("Task Planning Required", "T"));
//        letterContents1b.add(new LabelValuePairDTO("Preventive Action", "T"));
//        letterContents1b.add(new LabelValuePairDTO("Corrective Action", "T"));
//        letterB.setLetterContents1(letterContents1b);
//
//        
//        List<LabelValuePairDTO> letterContents2b = new ArrayList<>();
//        letterContents2b.add(new LabelValuePairDTO("RCA Defined", "T"));
//        letterContents2b.add(new LabelValuePairDTO("RCA Performed By", "njp  Niraj Patel"));
//        letterContents2b.add(new LabelValuePairDTO("Date RCA Defined", "2/1/2018"));
//        letterB.setLetterContents2(letterContents2b);
//        
//        List<LabelValuePairDTO> letterContents3b = new ArrayList<>();
//        letterContents3b.add(new LabelValuePairDTO("CA Verified", "T"));
//        letterContents3b.add(new LabelValuePairDTO("CA Verified By", "njp  Niraj Patel"));
//        letterContents3b.add(new LabelValuePairDTO("Date CA Verified", "2/1/2018"));
//        letterB.setLetterContents3(letterContents3b);
//    
//        response.add(letterB);
//    }
//    
//    private static void fillFollowUpDate(ArrayList<CaProcessTabDTO> response) {
//        //Create letter A dto
//        CaProcessTabDTO followupData = new CaProcessTabDTO();
//        List<String> attachments = new ArrayList<>();
//        attachments.add("test_attach.abc");
//        attachments.add("abc.ext");
//        
//        /** Section1 - "Follow up + Re-inspection result + Effectivity"
//         *  Section2 - "Corrective Action Effectivity"
//         *  Section3 - "Effectiveness"
//         */
//        
//        followupData.setDescriptionText1("Final Followup Comments.");
//        followupData.setAttachmentNames1(attachments);    
//        followupData.setDescriptionText3("Effectivity comment is here.");
//        followupData.setAttachmentNames3(attachments);       
//        
//        List<LabelValuePairDTO> section1 = new ArrayList<>();
//        section1.add(new LabelValuePairDTO("Date Effective", "02/08/2018"));
//        section1.add(new LabelValuePairDTO("Unit Effective", "10"));
//        section1.add(new LabelValuePairDTO("Quantity Effective", "5"));
//        section1.add(new LabelValuePairDTO("Date Action Due", "02/15/2018"));
//        section1.add(new LabelValuePairDTO("Date Verified", "02/7/2018"));
//        section1.add(new LabelValuePairDTO("Verified", "T"));
//        section1.add(new LabelValuePairDTO("Verified By", "njp - Niraj Patel"));
//        followupData.setLetterContents1(section1);
//        
//        List<LabelValuePairDTO> section2 = new ArrayList<>();
//        section2.add(new LabelValuePairDTO("PCA Verified", "T"));
//        section2.add(new LabelValuePairDTO("Verified By", "njp  Niraj Patel"));
//        section2.add(new LabelValuePairDTO("Date Verified", "2/1/2018"));
//        followupData.setLetterContents2(section2);
//        
//        List<LabelValuePairDTO> section3 = new ArrayList<>();
//        section3.add(new LabelValuePairDTO("Effectiveness Verified", "T"));
//        section3.add(new LabelValuePairDTO("Verified By", "njp  Niraj Patel"));
//        section3.add(new LabelValuePairDTO("Date Verified", "2/1/2018"));
//        followupData.setLetterContents3(section3);
//    
//        response.add(followupData);
//    }
//     
//    private static void fillCaClosure(ArrayList<CaProcessTabDTO> response) {
//         //Create letter A dto
//        CaProcessTabDTO letterA = new CaProcessTabDTO();
//        List<String> attachments = new ArrayList<>();
//        attachments.add("test_attach.abc");
//        attachments.add("abc.ext");
//        
//        letterA.setLetter("A");
//        letterA.setDescriptionText1("This is closure comments text for letter A.");
//        letterA.setAttachmentNames1(attachments);   
//        
//        List<LabelValuePairDTO> letterContents1 = new ArrayList<>();
//        letterContents1.add(new LabelValuePairDTO("Date Revised", "2/1/2018"));
//        letterContents1.add(new LabelValuePairDTO("Revised By", "njp  Niraj Patel"));
//        letterContents1.add(new LabelValuePairDTO("Revision", "2"));
//        letterA.setLetterContents1(letterContents1);
//        
//        List<LabelValuePairDTO> letterContents2 = new ArrayList<>();
//        letterContents2.add(new LabelValuePairDTO("Team Recognized", "T"));
//        letterContents2.add(new LabelValuePairDTO("Performed By", "njp  Niraj Patel"));
//        letterContents2.add(new LabelValuePairDTO("Date Recognized", "2/1/2018"));
//        letterA.setLetterContents2(letterContents2);
//        response.add(letterA);
//        
//        //Create letter B dto
//        CaProcessTabDTO letterB = new CaProcessTabDTO();
//        letterB.setLetter("B");
//        letterB.setDescriptionText1("This is closure comments text for letter B.");
//        List<LabelValuePairDTO> letterContents1b = new ArrayList<>();
//        letterContents1b.add(new LabelValuePairDTO("Date Revised", "2/1/2018"));
//        letterContents1b.add(new LabelValuePairDTO("Revised By", "njp  Niraj Patel"));
//        letterContents1b.add(new LabelValuePairDTO("Revision", "2"));
//        letterB.setLetterContents1(letterContents1b);
//        
//        List<LabelValuePairDTO> letterContents2b = new ArrayList<>();
//        letterContents2b.add(new LabelValuePairDTO("Team Recognized", "T"));
//        letterContents2b.add(new LabelValuePairDTO("Performed By", "njp  Niraj Patel"));
//        letterContents2b.add(new LabelValuePairDTO("Date Recognized", "2/1/2018"));
//        letterB.setLetterContents2(letterContents2b);
//        response.add(letterB);
//    }
//        
    private void fillApprovalData(List<CaAppr> response, List<String> attachments, Correct caRecord) {
        attachments.add("test_attach.abc");
        attachments.add("abc.ext");
        //Todo add attachments
     }
    
    private static void fillActionHistory(ArrayList<CaAging> response, Correct caRecord) {
//        response.add(new CaAging(new Date(2017, 12, 13), "WPD", "WD", "njp", "1", "njp", "C", new Long(120)));
//        response.add(new CaAging(new Date(2017, 12, 12), "SPR", "WPD", "njp", "1", "njp", "A", new Long(40)));
//        response.add(new CaAging(new Date(2017, 12, 10), "NEW", "SPR", "njp", "1", "njp", "A", new Long(40)));
    }
    

}
