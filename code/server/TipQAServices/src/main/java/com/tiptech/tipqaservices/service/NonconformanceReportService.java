/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanReportDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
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
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service(value = "NonconformanceReportService")
@Scope("singleton")
public class NonconformanceReportService {
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    public ReportResponseDTO generateNcReport(NcBaseDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"caProcessReport" + File.separator + "caProcessReport.jasper";
        response = this.fillJasperReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillJasperReport(String compiledReportFilePath, NcBaseDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException {        
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        String webAppContextPath = context.getRealPath("");
        String fileForLabels = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncProcessReport" + File.separator + "ncProcessReport.properties";
        HashMap<String,String> reportLabels = reportService.getLabelsForReport(fileForLabels);
        
        //NC Report Header Data
        ArrayList<LabelValuePairDTO> headerContents = new ArrayList<>();
        fillHeaderContents(headerContents, ncRecord);
        JRBeanCollectionDataSource headerDataSource = new JRBeanCollectionDataSource(headerContents);
        
        //NC Identification Date
//        ArrayList<LabelValuePairDTO> ncIdentificationData = new ArrayList<>();
//        fillIdentificationData(ncIdentificationData, ncRecord);
//        JRBeanCollectionDataSource ncIdentificationDataSource = new JRBeanCollectionDataSource(ncIdentificationData);
        
        //NC Create/Predisp data
//        ArrayList<NcCreatePreDispReportDto> ncPredispData = new ArrayList<>();
//        fillCreatePreDispData(ncPredispData);
//        JRBeanCollectionDataSource ncCreatePredispDataSource = new JRBeanCollectionDataSource(ncPredispData);
        
        //NC Disposition data
//        ArrayList<NcCreatePreDispReportDto> ncDispositionData = new ArrayList<>();
//        fillCreatePreDispData(ncDispositionData);
//        JRBeanCollectionDataSource ncDispositionDataSource = new JRBeanCollectionDataSource(ncDispositionData);
        
        //NC Cause/Corrective action data
//        ArrayList<NcCreatePreDispReportDto> ncCauseCa = new ArrayList<>();
//        fillNcCauseCa(ncCauseCa);
//        JRBeanCollectionDataSource ncCauseCaDataSource = new JRBeanCollectionDataSource(ncCauseCa);
           
        //NC Approval Data        
//        List<NcAppr> approvalRows = new ArrayList<>();
//        List<String> approvalAttachments = new ArrayList<>();
//        fillApprovalData(approvalRows, approvalAttachments, ncRecord);
//        JRBeanCollectionDataSource ncApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);
        
        //NC Closure Data        
//        ArrayList<NcCreatePreDispReportDto> ncClosureDate = new ArrayList<>();
//        fillNcClosure(ncClosureDate);
//        JRBeanCollectionDataSource ncClosureDataSource = new JRBeanCollectionDataSource(ncClosureDate);
        
        //NC Action History Data        
        ArrayList<NcAging> ncHistoryData = new ArrayList<>();
        fillNcActionHistory(ncHistoryData, ncRecord);
        JRBeanCollectionDataSource ncActionHistoryDataSource = new JRBeanCollectionDataSource(ncHistoryData);
        
        //NC Task Plan Data        
        ArrayList<NcTaskPlanReportDTO> ncTaskPlanData = new ArrayList<>();
        fillTaskPlanData(ncTaskPlanData, ncRecord);
        JRBeanCollectionDataSource ncTaskPlanDataSource = new JRBeanCollectionDataSource(ncTaskPlanData);
        
        
        Map parameters = new HashMap();
        byte dearr[] = userInfo.getReportHeaderImage();
        InputStream companyLogoStream = new ByteArrayInputStream(dearr);
        BufferedImage image = ImageIO.read(companyLogoStream);
        parameters.put("companyLogo", image);
        parameters.put("reportHeader", "Nonconformance Process Report");
        parameters.put("ncNumber", "NC00000084");
        parameters.put("revision", "A");
        parameters.put("assignedTo", "njp");
        parameters.put("assignedToName", "Niraj Patel");
        parameters.put("initiatedBy", "njp");
        parameters.put("initiatedByName", "Niraj Patel");
        parameters.put("status", "WCL");
        parameters.put("businessUnit", "ORA");
        parameters.put("ncQty", new BigDecimal(BigInteger.ONE));

//        parameters.put("headerDataSource", headerDataSource);
//        parameters.put("ncIdentificationDataSource", ncIdentificationDataSource);
//        parameters.put("ncCreatePredispDataSource", ncCreatePredispDataSource);
//        parameters.put("ncDispositionDataSource", ncDispositionDataSource);
//        //Multiple ncApprovalData
//        parameters.put("ncApprovalsDataSource", ncApprovalDataSource);
//        parameters.put("ncApprovalComments", "Everything looks good");
//        parameters.put("ncApprovalAttachments", approvalAttachments);
//        //
//        parameters.put("ncCauseCaDataSource", ncCauseCaDataSource);
//        parameters.put("ncClosureDataSource", ncClosureDataSource);
        parameters.put("ncActionHistoryDataSource", ncActionHistoryDataSource);
        parameters.put("ncTaskPlanDataSource", ncTaskPlanDataSource);
               
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, ncRecord.getNcnumber()+"_"+"NC Process Report.pdf");
        
        return response;
    }
    
    private void fillHeaderContents(ArrayList<LabelValuePairDTO> headerContents, Nonconform ncRecord) {
        //TODO for DDD
        //Manually add the pairs
//        headerContents.add(new LabelValuePair("NC Number", "NC00000084"));
//        headerContents.add(new LabelValuePair("Revision", "A"));
//        headerContents.add(new LabelValuePair("NC Quantity", "1"));
//        headerContents.add(new LabelValuePair("Status", "WCL"));
//        headerContents.add(new LabelValuePair("barcode", "NC00000084"));
//        headerContents.add(new LabelValuePair("Assigned To", "njp  Niraj Patel"));
//        headerContents.add(new LabelValuePair("Initiated By", "njp   Niraj Patel"));
    }
    
    private List<NcAging> fillNcActionHistory(ArrayList<NcAging> response, Nonconform ncRecord) {
        response.addAll(nonconformanceDAO.getNcActionHistory(ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
        return response;
    }
    
    private void fillTaskPlanData(ArrayList<NcTaskPlanReportDTO> response, Nonconform ncRecord) {  
        List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), null, null);
        for(NcTaskPlan ncTaskPlan : ncTaskPlansFromDb){
            NcTaskPlanReportDTO row = new NcTaskPlanReportDTO();
            BeanUtils.copyProperties(ncTaskPlan, row);
            row.setTaskPlanText(memoService.getMemoText(new MemoRequestDTO("NC", "A", ncTaskPlan.getTaskPlanMtsn()), ncRecord.getBusinessUnit()).getText());
            row.setResultsText(memoService.getMemoText(new MemoRequestDTO("NC", "A", ncTaskPlan.getResultMtsn()), ncRecord.getBusinessUnit()).getText());
            //Todo attachments
            //row.setInstructionAttachmentsNames(attachments);
            //row.setResultsAttachmentsNames(attachments);
            response.add(row);
        }
    }
}
