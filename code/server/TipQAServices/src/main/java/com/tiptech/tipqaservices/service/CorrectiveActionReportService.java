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
import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.ArrayList;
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

    private ReportResponseDTO fillJasperReport(String compiledReportFilePath, CaBaseDTO request) throws IOException, JRException {        
        Correct caRecord = correctiveActionDAO.getCaRecords(request.getBusinessUnit(), request.getCasn());
        //CA Report Header Data
        ArrayList<LabelValuePairDTO> headerContents = new ArrayList<>();
        fillHeaderContents(headerContents, caRecord);
        JRBeanCollectionDataSource headerDataSource = new JRBeanCollectionDataSource(headerContents);
        
        //CA Identification Data
//        ArrayList<LabelValuePair> caIdentificationData = new ArrayList<>();
//        fillIdentificationData(caIdentificationData);
//        JRBeanCollectionDataSource caIdentificationDataSource = new JRBeanCollectionDataSource(caIdentificationData);
        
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
        List<CaAppr> approvalRows = new ArrayList<>();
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
//        parameters.put("caIdentificationDataSource", caIdentificationDataSource);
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
        
    private void fillApprovalData(List<CaAppr> response, List<String> attachments, Correct caRecord) {
        attachments.add("test_attach.abc");
        attachments.add("abc.ext");
        response = correctiveActionDAO.getCaApprovals(caRecord.getCasn(), caRecord.getBusinessUnit());
        //Todo add attachments
     }
    
    private static void fillActionHistory(ArrayList<CaAging> response, Correct caRecord) {
//        response.add(new CaAging(new Date(2017, 12, 13), "WPD", "WD", "njp", "1", "njp", "C", new Long(120)));
//        response.add(new CaAging(new Date(2017, 12, 12), "SPR", "WPD", "njp", "1", "njp", "A", new Long(40)));
//        response.add(new CaAging(new Date(2017, 12, 10), "NEW", "SPR", "njp", "1", "njp", "A", new Long(40)));
    }

}
