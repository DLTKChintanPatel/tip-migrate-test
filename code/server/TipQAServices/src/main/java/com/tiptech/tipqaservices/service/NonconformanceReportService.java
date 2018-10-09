// LINT_TAG FF33B29F63922E535B10435AA642434433F0943F2BF4FC90B32F24A27537FC61
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.domain.NcActivityLog;
import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.NcCreatePreDispReportDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoListDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanReportDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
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
       
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public ReportResponseDTO generateNcReport(NcBaseDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncProcessReport" + File.separator + "ncProcessReport.jasper";
        response = this.fillJasperReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillJasperReport(String compiledReportFilePath, NcBaseDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {        
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        String webAppContextPath = context.getRealPath("");
        String fileForLabels = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncProcessReport" + File.separator + "ncProcessReport.properties";
        HashMap<String,String> reportLabels = reportService.getLabelsForReport(fileForLabels);
        
        //NC Report Header Data
        ArrayList<LabelValuePairDTO> headerContents = new ArrayList<>();
        fillHeaderContents(headerContents, ncRecord, reportLabels);
        JRBeanCollectionDataSource headerDataSource = new JRBeanCollectionDataSource(headerContents);
        
        //NC Identification Data
        ArrayList<LabelValuePairDTO> ncIdentificationData = new ArrayList<>();
        fillIdentificationData(ncIdentificationData, ncRecord, reportLabels);
        JRBeanCollectionDataSource ncIdentificationDataSource = new JRBeanCollectionDataSource(ncIdentificationData);
        
        //NC Create/Predisp data
        ArrayList<NcCreatePreDispReportDTO> ncPredispData = new ArrayList<>();
        fillCreatePreDispData(ncPredispData, ncRecord, reportLabels);
        JRBeanCollectionDataSource ncCreatePredispDataSource = new JRBeanCollectionDataSource(ncPredispData);
        
        //NC Disposition data
        ArrayList<NcCreatePreDispReportDTO> ncDispositionData = new ArrayList<>();
        fillDispositionData(ncDispositionData, ncRecord, reportLabels);
        JRBeanCollectionDataSource ncDispositionDataSource = new JRBeanCollectionDataSource(ncDispositionData);
        
        //NC Cause/Corrective action data
        ArrayList<NcCreatePreDispReportDTO> ncCauseCa = new ArrayList<>();
        fillNcCauseCa(ncCauseCa, ncRecord, reportLabels);
        JRBeanCollectionDataSource ncCauseCaDataSource = new JRBeanCollectionDataSource(ncCauseCa);
           
        //NC Approval Data        
        List<NcAppr> approvalRows = nonconformanceDAO.getNcApprovals(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        String approvalComments = (memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncRecord.getApprovalMtsn())? 0 : ncRecord.getApprovalMtsn()), ncRecord.getBusinessUnit()).getText());
        List<String> approvalAttachments = new ArrayList<>();
        fillApprovalData(approvalAttachments, ncRecord);
        JRBeanCollectionDataSource ncApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);
        
        //NC Closure Data        
        ArrayList<NcCreatePreDispReportDTO> ncClosureData = new ArrayList<>();
        fillNcClosureData(ncClosureData, ncRecord, reportLabels);
        JRBeanCollectionDataSource ncClosureDataSource = new JRBeanCollectionDataSource(ncClosureData);
        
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
        if(dearr != null){
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        parameters.put("reportHeader", "Nonconformance Process Report");
        parameters.put("ncNumber", ncRecord.getNcnumber());
        parameters.put("revision", String.valueOf(ncRecord.getRevision()));
        parameters.put("assignedTo", ncRecord.getNcWhoResp());
//        parameters.put("assignedToName", "Niraj Patel");
        parameters.put("initiatedBy", ncRecord.getNcInspector());
//        parameters.put("initiatedByName", "Niraj Patel");
        parameters.put("status", ncRecord.getNcStatus());
        parameters.put("businessUnit", ncRecord.getBusinessUnit());
        parameters.put("ncQty", ncRecord.getNcQtyNc());

        parameters.put("headerDataSource", headerDataSource);
        parameters.put("ncIdentificationDataSource", ncIdentificationDataSource);
        parameters.put("ncCreatePredispDataSource", ncCreatePredispDataSource);
        parameters.put("ncDispositionDataSource", ncDispositionDataSource);
        //Multiple ncApprovalData
        parameters.put("ncApprovalsDataSource", ncApprovalDataSource);
        parameters.put("ncApprovalComments", approvalComments);
        parameters.put("ncApprovalAttachments", approvalAttachments);
        //
        parameters.put("ncCauseCaDataSource", ncCauseCaDataSource);
        parameters.put("ncClosureDataSource", ncClosureDataSource);
        parameters.put("ncActionHistoryDataSource", ncActionHistoryDataSource);
        parameters.put("ncTaskPlanDataSource", ncTaskPlanDataSource);
               
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, ncRecord.getNcnumber()+"_"+"NC Process Report.pdf");
        
        return response;
    }
    
    private void fillHeaderContents(ArrayList<LabelValuePairDTO> headerContents, Nonconform ncRecord, HashMap<String,String> reportLabels) {//NOPMD
        //Manually add the pairs
        if(!isNullorEmpty(ncRecord.getNcnumber())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncNumber"), ncRecord.getNcnumber()));
    }
        if(!isNull(ncRecord.getRevision())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.revision"), String.valueOf(ncRecord.getRevision())));
        }
        if(!isNull(ncRecord.getNcQtyNc())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncQtyNc"), String.valueOf(ncRecord.getNcQtyNc())));
        }
        if(!isNullorEmpty(ncRecord.getNcStatus())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncStatus"), ncRecord.getNcStatus()));
        }
        if(!isNullorEmpty(ncRecord.getNcnumber())){
            headerContents.add(new LabelValuePairDTO("barcode", ncRecord.getNcnumber()));
        }
        if(!isNullorEmpty(ncRecord.getNcWhoResp())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncWhoResp"), ncRecord.getNcWhoResp()));
        }
        if(!isNullorEmpty(ncRecord.getNcInspector())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncInspector"), ncRecord.getNcInspector()));
        }        
    }
    
    private void fillIdentificationData(ArrayList<LabelValuePairDTO> identificationData, Nonconform ncRecord, HashMap<String,String> reportLabels) throws IllegalArgumentException, IllegalAccessException {//NOPMD
        reportService.createLableValuePairForReport(identificationData, ncRecord, reportLabels, "identification");
    }
    private List<NcAging> fillNcActionHistory(ArrayList<NcAging> response, Nonconform ncRecord) {//NOPMD
        response.addAll(nonconformanceDAO.getNcActionHistory(ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
        return response;
    }
    
    
    private void fillCreatePreDispData(ArrayList<NcCreatePreDispReportDTO> createPreDispData, Nonconform ncRecord, HashMap<String,String> reportLabels) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
        List<Ncline> nclines = nonconformanceDAO.getNclines(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        for(Ncline ncLine : nclines){
            NcCreatePreDispReportDTO letter = new NcCreatePreDispReportDTO();
            ArrayList<LabelValuePairDTO> letterContent1 = new ArrayList<>();
            reportService.createLableValuePairForReport(letterContent1, ncLine, reportLabels, "discrepancy");
            letter.setLetterContents(letterContent1);
            letter.setLetter(ncLine.getNcLetter());
            letter.setDescriptionText1(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLine.getNclineMtsn())? 0 : ncLine.getNclineMtsn()), ncLine.getBusinessUnit()).getText());
            letter.setDescriptionText2(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLine.getInvestigationMtsn())? 0 : ncLine.getInvestigationMtsn()), ncLine.getBusinessUnit()).getText());
            List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialMasterFromNcSerialCreate(ncRecord.getNcsn(), ncLine.getNcLetter(), ncLine.getBusinessUnit(), true);
            
            //Create list for traceable items
            List<String> traceableItems = new ArrayList<>();
            for(NcSerialMaster searialItem : ncSerialMasterList){
                traceableItems.add(searialItem.getSn());
            }
            letter.setTraceableItems(traceableItems);
            // attachments
            if(!isNull(ncLine.getAttachmentGrpInvestigation()) && (ncLine.getAttachmentGrpInvestigation() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(ncLine.getAttachmentGrpInvestigation(), ncRecord.getBusinessUnit(), "A","NC"));
            }
            if(!isNull(ncLine.getAttachmentGrp()) && (ncLine.getAttachmentGrp() > 0)){
                letter.setAttachmentNames2(reportService.getAttachmentFileNameList(ncLine.getAttachmentGrp(), ncRecord.getBusinessUnit(), "A","NC"));
            }
            createPreDispData.add(letter);
        }
    }
    
     private void fillNcCauseCa(ArrayList<NcCreatePreDispReportDTO> createPreDispData, Nonconform ncRecord, HashMap<String,String> reportLabels) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
         List<NclineC> nclinesCaCo = nonconformanceDAO.getNclinesCaCo(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
         for(NclineC ncLineC : nclinesCaCo){
            NcCreatePreDispReportDTO letter = new NcCreatePreDispReportDTO();
            ArrayList<LabelValuePairDTO> letterContent1 = new ArrayList<>();
            reportService.createLableValuePairForReport(letterContent1, ncLineC, reportLabels, "cca");
            letter.setLetterContents(letterContent1);
            letter.setLetter(ncLineC.getNcLetter());
            letter.setDescriptionText1(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineC.getCauseMtsn())? 0 : ncLineC.getCauseMtsn()), ncLineC.getBusinessUnit()).getText());
            letter.setDescriptionText2(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineC.getCorrectMtsn())? 0 : ncLineC.getCorrectMtsn()), ncLineC.getBusinessUnit()).getText());
            // attachments
            if(!isNull(ncLineC.getAttachGrpCause()) && (ncLineC.getAttachGrpCause() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(ncLineC.getAttachGrpCause(), ncLineC.getBusinessUnit(), "A","NC"));
            }
            if(!isNull(ncLineC.getAttachGrpCa()) && (ncLineC.getAttachGrpCa() > 0)){
                letter.setAttachmentNames2(reportService.getAttachmentFileNameList(ncLineC.getAttachGrpCa(), ncLineC.getBusinessUnit(), "A","NC"));
            }
            createPreDispData.add(letter);
        }
     }
     
     private void fillApprovalData(List<String> attachments, Nonconform ncRecord) throws SQLException{ //NOPMD
         //attachments
        if(!isNull(ncRecord.getAttachGrpAppr())  && (ncRecord.getAttachGrpAppr() > 0)){
            attachments = reportService.getAttachmentFileNameList(ncRecord.getAttachGrpAppr(), ncRecord.getBusinessUnit(), "A","NC");
       }
     }
     
     private void fillDispositionData(ArrayList<NcCreatePreDispReportDTO> dispositionData, Nonconform ncRecord, HashMap<String,String> reportLabels) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
         List<NclineD> nclinesD = nonconformanceDAO.getNclinesD(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
         for(NclineD ncLineD : nclinesD){
            NcCreatePreDispReportDTO letter = new NcCreatePreDispReportDTO();
            ArrayList<LabelValuePairDTO> letterContent1 = new ArrayList<>();
            reportService.createLableValuePairForReport(letterContent1, ncLineD, reportLabels, "disposition");
            letter.setLetterContents(letterContent1);
            letter.setLetter(ncLineD.getNcLetter());
            letter.setDescriptionText1(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineD.getDispMtsn())? 0 : ncLineD.getDispMtsn()), ncLineD.getBusinessUnit()).getText());
            letter.setDescriptionText2(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineD.getInvestigationMtsn())? 0 : ncLineD.getInvestigationMtsn()), ncLineD.getBusinessUnit()).getText());
            List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialCreateFromNcSerialDisp(ncRecord.getNcsn(), ncLineD.getNcLetter(), ncLineD.getBusinessUnit(), true, ncLineD.getLineNumber());
            
            //Create list for traceable items
            List<String> traceableItems = new ArrayList<>();
            for(NcSerialMaster searialItem : ncSerialMasterList){
                traceableItems.add(searialItem.getSn());
            }
            letter.setTraceableItems(traceableItems);
            // attachments
            if(!isNull(ncLineD.getAttachmentGrpInvestigation()) && (ncLineD.getAttachmentGrpInvestigation() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(ncLineD.getAttachmentGrpInvestigation(), ncLineD.getBusinessUnit(), "A","NC"));
            }
            if(!isNull(ncLineD.getAttachmentGrp()) && (ncLineD.getAttachmentGrp() > 0)){
                letter.setAttachmentNames2(reportService.getAttachmentFileNameList(ncLineD.getAttachmentGrp(), ncLineD.getBusinessUnit(), "A","NC"));
            }
            dispositionData.add(letter);
        }
    }
     
     
    private void fillNcClosureData(ArrayList<NcCreatePreDispReportDTO> closureData, Nonconform ncRecord, HashMap<String,String> reportLabels) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
        List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
         for(NclineCls nclineCls : nclinesCls){
            NcCreatePreDispReportDTO letter = new NcCreatePreDispReportDTO();
            ArrayList<LabelValuePairDTO> letterContent1 = new ArrayList<>();
            reportService.createLableValuePairForReport(letterContent1, nclineCls, reportLabels, "closure");
            letter.setLetterContents(letterContent1);
            letter.setLetter(nclineCls.getNcLetter());
            letter.setDescriptionText1(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(nclineCls.getCloseMtsn())? 0 : nclineCls.getCloseMtsn()), nclineCls.getBusinessUnit()).getText());
            //attachments
            if(!isNull(nclineCls.getAttachmentGrp()) && (nclineCls.getAttachmentGrp() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(nclineCls.getAttachmentGrp(), nclineCls.getBusinessUnit(), "A","NC"));
            }
            closureData.add(letter);
        }
    
    }
    
    private void fillTaskPlanData(ArrayList<NcTaskPlanReportDTO> response, Nonconform ncRecord) throws SQLException {  //NOPMD
        List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), null, null);
        for(NcTaskPlan ncTaskPlan : ncTaskPlansFromDb){
            NcTaskPlanReportDTO row = new NcTaskPlanReportDTO();
            BeanUtils.copyProperties(ncTaskPlan, row);
            row.setTaskPlanText(memoService.getMemoText(new MemoRequestDTO("NC", "A",isNull(ncTaskPlan.getTaskPlanMtsn())? 0 : ncTaskPlan.getTaskPlanMtsn()), ncRecord.getBusinessUnit()).getText());
            row.setResultsText(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncTaskPlan.getResultMtsn())? 0 : ncTaskPlan.getResultMtsn()), ncRecord.getBusinessUnit()).getText());
            // attachments
            if(!isNull(ncTaskPlan.getAttachGrpResult()) && (ncTaskPlan.getAttachGrpResult() > 0)){
                row.setResultsAttachmentsNames(reportService.getAttachmentFileNameList(ncTaskPlan.getAttachGrpResult(), ncTaskPlan.getBusinessUnit(), "A","NC"));
            }
            if(!isNull(ncTaskPlan.getAttachGrpTaskPlan()) && (ncTaskPlan.getAttachGrpTaskPlan() > 0)){
                row.setInstructionAttachmentsNames(reportService.getAttachmentFileNameList(ncTaskPlan.getAttachGrpTaskPlan(), ncTaskPlan.getBusinessUnit(), "A","NC"));
            }
            //row.setInstructionAttachmentsNames(attachments);
            //row.setResultsAttachmentsNames(attachments);
            response.add(row);
        }
    }
    
    public ReportResponseDTO generateDailyActivityReport(NcBaseDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncDailyActivityLog" + File.separator + "ncDailyActivityLog.jasper";
        response = this.fillDailyActivityReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillDailyActivityReport(String compiledReportFilePath, NcBaseDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {        
         
        //NC Daily Activity Data      
        ArrayList<NcActivityLog> ncActivityLogData = new ArrayList<>();
        fillNcDailyActivity(ncActivityLogData);
        JRBeanCollectionDataSource ncDailyActivityDataSource = new JRBeanCollectionDataSource(ncActivityLogData);
         
        Map parameters = new HashMap();
        parameters.put("reportHeader", "NC Daily Activity Log");
//      parameters.put("ncDailyActivityDataSource", ncDailyActivityDataSource);
               
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncDailyActivityDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "NC Daily Log.pdf");
        
        return response;
    }

    private void fillNcDailyActivity(ArrayList<NcActivityLog> ncActivityLogData) {//NOPMD
        ncActivityLogData.add(new NcActivityLog(new Long(1), new Date(), new Long(2), new Long(4), new Long(6), new Long(12), new Long(14), new Long(16), new Long(18), new Long(19), "PRD"));
        ncActivityLogData.add(new NcActivityLog(new Long(1), new Date(), new Long(2), new Long(4), new Long(6), new Long(12), new Long(14), new Long(16), new Long(18), new Long(19), "PRD"));
        ncActivityLogData.add(new NcActivityLog(new Long(1), new Date(), new Long(2), new Long(4), new Long(6), new Long(12), new Long(14), new Long(16), new Long(18), new Long(19), "PRD"));
    }
    
    
    public ReportResponseDTO generateParetoReport(NcParetoRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncPareto" + File.separator + "ncPareto.jasper";
        if(request.getParetoOption().equals("N")){
           response = this.fillParetoNcCount(compiledReportFilePath, request); 
        }
        
        return response;
    }
    
    public ReportResponseDTO fillParetoNcCount(String compiledReportFilePath, NcParetoRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {        
        //get map of joins and column headers
        HashMap<String,String> groupMap = setNcParetoGroupBy(request.getGroupBy());
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getDateCreatedTo());
        String dateFrom = df.format(request.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);
        
        //NC Pareto Data      
        List<NcParetoDTO> ncParetoData = new ArrayList<>();
        fillNcPareto(ncParetoData, request, groupMap);
        JRBeanCollectionDataSource ncParetoGroupDataSource = new JRBeanCollectionDataSource(ncParetoData);
 
        Map parameters = new HashMap();
        parameters.put("reportHeader", "NC Pareto");
        parameters.put("dateRange", dateRange);
        parameters.put("groupByName", groupMap.get("columnHeader2"));
        parameters.put("columnHeader1", "Nonconformance Count");
        parameters.put("columnHeader2", groupMap.get("columnHeader2"));
        parameters.put("columnHeader3", groupMap.get("columnHeader3"));
        parameters.put("ncParetoGroupDataSource", ncParetoGroupDataSource);
               
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "NC Pareto.pdf");
        
        return response;
    }
    
    private void fillNcPareto(List<NcParetoDTO> ncParetoGroupDataSource, NcParetoRequestDTO req, HashMap<String,String> groupMap) {        
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<NcParetoDTO> groupedList = nonconformanceDAO.ncParetoGroupList(req, groupMap.get("groupTable"), groupMap.get("groupDesc"), groupMap.get("joinNc") , groupMap.get("joinGroup"), businessUnits);
        for(NcParetoDTO listItem : groupedList){
            if(req.getReportOption().equals("D")){
                listItem.setNcParetoList(ncParetoNonconformList(req, listItem.getHeaderValue2(), groupMap.get("groupTable"), groupMap.get("groupDesc"), groupMap.get("joinNc") , groupMap.get("joinGroup")));
            }
            ncParetoGroupDataSource.add(listItem);
        }  
    }
    
    private List<NcParetoListDTO> ncParetoNonconformList(NcParetoRequestDTO req, String group, String groupTable, String groupDesc, String joinNc, String joinGroup ){
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<NcParetoListDTO> response = nonconformanceDAO.ncParetoNonconformList(req, group, groupTable, groupDesc, joinNc, joinGroup, businessUnits);
        for(NcParetoListDTO ncList : response){
            ncList.setNcLine(ncParetoNcLineList(req, ncList.getNcsn()));
        }
        return response;
    }
    
    private List<NclineD> ncParetoNcLineList(NcParetoRequestDTO req, long ncsn){
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<NclineD> response = nonconformanceDAO.ncParetoLineDList(ncsn, businessUnits);
        return response;
    }
    
    private HashMap<String,String> setNcParetoGroupBy(String groupBy){
        HashMap<String,String> map = new HashMap<>();
        switch(groupBy){
            case "partNumber":
                map.put("joinNc", "NC_PN");//nc column that is being used for join
                map.put("groupTable", "G_ITEM_MASTER");//Table that is being joined to
                map.put("joinGroup", "PART_NUMBER");//column used to join to nc table
                map.put("groupDesc", "PART_DESC");//description from the joined group
                map.put("columnHeader2", "Part Number");//actual Group by
                map.put("columnHeader3", "Description");
                break;
            case "supplier":
                map.put("joinNc", "NC_SUPPLIER");
                map.put("groupTable", "G_VENDOR");
                map.put("joinGroup", "V_NUMBER");
                map.put("groupDesc", "V_NAME");
                map.put("columnHeader2", "Supplier");
                map.put("columnHeader3", "Description");
                break;
            case "causeCode": //TODO
                map.put("joinNc", "");
                map.put("groupTable", "");
                map.put("joinGroup", "");
                map.put("groupDesc", "");
                map.put("columnHeader2", "");
                map.put("columnHeader3", "Description");
                break;
            case "dispositionCode": //TODO
                map.put("joinNc", "");
                map.put("groupTable", "");
                map.put("joinGroup", "");
                map.put("groupDesc", "");
                map.put("columnHeader2", "");
                map.put("columnHeader3", "Description");
                break;
            case "ncType":
                map.put("joinNc", "NC_TYPE");
                map.put("groupTable", "NC_TYPE");
                map.put("joinGroup", "TYPE_CODE");
                map.put("groupDesc", "TYPE_DESC");
                map.put("columnHeader2", "NC_TYPE");
                map.put("columnHeader3", "Description");
                break;
            case "factoryCode":
                map.put("joinNc", "NC_FACTORY_CODE");
                map.put("groupTable", "G_FACTORY_CODE");
                map.put("joinGroup", "FACTORY_CODE");
                map.put("groupDesc", "FACTORY_DESC");
                map.put("columnHeader2", "Factory Code");
                map.put("columnHeader3", "Description");
                break;
            case "defectCode": // TODO
                map.put("joinNc", "");
                map.put("groupTable", "");
                map.put("joinGroup", "");
                map.put("groupDesc", "");
                map.put("columnHeader2", "Defect Code");
                map.put("columnHeader3", "Description");
                break;
            case "project":
                map.put("joinNc", "NC_PROJECT");
                map.put("groupTable", "G_CONTRACT");
                map.put("joinGroup", "PROJECT");
                map.put("groupDesc", "PROJECT_DESC");
                map.put("columnHeader2", "Project");
                map.put("columnHeader3", null);
                break;
            case "contract":
                map.put("joinNc", "NC_CONTRACT");
                map.put("groupTable", "G_CONTRACT");
                map.put("joinGroup", "CONTRACT");
                map.put("groupDesc", "PROJECT_DESC");
                map.put("columnHeader2", "Contract");
                map.put("columnHeader3", null);
                break;
            case "workCenter":
                map.put("joinNc", "WORK_CENTER");
                map.put("groupTable", "G_WORK_CENTER");
                map.put("joinGroup", "WORK_CENTER");
                map.put("groupDesc", "WC_DESC");
                map.put("columnHeader2", "Work Center");
                map.put("columnHeader3", "Description");
                break;
            case "processCode":
                map.put("joinNc", "PROCESS_CODE");
                map.put("groupTable", "G_PROCESS_CODE");
                map.put("joinGroup", "PROCESS_CODE");
                map.put("groupDesc", "PROCESS_DESC");
                map.put("columnHeader2", "Process Code");
                map.put("columnHeader3", "Description");
                break;
            case "defectLocation": //todo
                map.put("joinNc", "");
                map.put("groupTable", "");
                map.put("joinGroup", "");
                map.put("groupDesc", "");
                map.put("columnHeader2", "");
                map.put("columnHeader3", "Description");
                break;
            case "locationCode":
                map.put("joinNc", "NC_LOCATION");
                map.put("groupTable", "G_LOCATION_CODES");
                map.put("joinGroup", "LOCATE_CODE");
                map.put("groupDesc", "LOCATE_CODE_DESC");
                map.put("columnHeader2", "Location Code");
                map.put("columnHeader3", "Description");
                break;                
            default:
                break;
        }
        
        return map;
    }
}
