// LINT_TAG 840F6974B5F0984212C916C59AA471FFBEA3A9DA94335D098477502854450732
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.AmCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelReportDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelationDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionDetailGroupsDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionSummaryGroupsDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleCalendarReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.auditCompletionAmsnReport;
import com.tiptech.tipqadatamodel.dto.auditScheduleCalendarDataDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleDataDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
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
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author rs
 */

@Service(value = "AuditReportService")
@Scope("singleton")
public class AuditReportService {
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ReportService reportService;
    
//    @Autowired
//    private BusinessUnitService businessUnitService;
    
    @Autowired
    private AuditDAO auditDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    public ReportResponseDTO generateAmToCaRelReport(AmToCaRelReportDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"amToCaRelReport" + File.separator + "amToCaRelReport.jasper";
        response = this.fillAmToCaRelReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillAmToCaRelReport(String compiledReportFilePath, AmToCaRelReportDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, Exception, SQLException {
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);

        request.setToDate(dateUtils.addDay(request.getToDate(), 1));
        
        List<AmToCaRelationDTO> relationData = new ArrayList<>();
        relationData = fillAmToCaRelationData(request);
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(relationData);
        
        Map parameters = new HashMap();
        
        parameters.put("reportHeader", "AM to CA Relation");
        parameters.put("relationData", relationDataSource);
        parameters.put("dateRange", dateRange);
        
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "AM to CA Relation.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }

    }
    
    private List<AmToCaRelationDTO> fillAmToCaRelationData(AmToCaRelReportDTO request) throws Exception {
        List<AmToCaRelationDTO> relationData = new ArrayList<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<String> businessUnits = Arrays.asList(request.getBusinessUnit());
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        relationData = auditDAO.AmTypesForCaRelation(request, businessUnits, activeBySiteCode);
        for(AmToCaRelationDTO temp : relationData){
            List<Correct> caList = auditDAO.getCaForAmRelation(temp.getAmsn(), businessUnits);
            timeZoneConvertService.convertTimeZoneForCorrect(caList);
            temp.setCaList(caList);
        }
        return relationData;
    }
    
    public ReportResponseDTO generateAuditCompletionReport(AuditCompletionReportDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        if("D".equals(request.getReportOption())){
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"auditCompletionReport" + File.separator + "auditCompletionReport.jasper";
            response = this.fillAuditCompletionDetailReport(compiledReportFilePath, request);
        }else{
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"auditCompletionReport" + File.separator + "auditSummaryCompletionReport.jasper";
            response = this.fillAuditCompletionSummaryDetailReport(compiledReportFilePath, request);
        }
        return response;
    }
    
    public ReportResponseDTO fillAuditCompletionDetailReport(String compiledReportFilePath, AuditCompletionReportDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException, Exception {
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);

        request.setToDate(dateUtils.addDay(request.getToDate(), 1));
        
        List<AuditCompletionDetailGroupsDTO> completionData = new ArrayList<>();
        completionData = fillCompletionDetailData(request);
        JRBeanCollectionDataSource completionDetailedData = new JRBeanCollectionDataSource(completionData);
        
        Map parameters = new HashMap();
        
        parameters.put("reportHeader", "Audit Completion");
        
        String groupBy = new String();
        switch(request.getGroupBy())
        {
            case "A":
                groupBy = "Audit Type";
                break;
            case "L":
                groupBy = "Location";
                break;
            case "T":
                groupBy = "Assigned To";
                break;
            case "B":
                groupBy = "Inspected By";
                break;
            default:
                break;
        }
        parameters.put("groupBy", groupBy);
        parameters.put("dateRange", dateRange);
        parameters.put("completionDetailedData", completionDetailedData);
        
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "Audit Completion.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }

    }

    private List<AuditCompletionDetailGroupsDTO>  fillCompletionDetailData(AuditCompletionReportDTO request) throws Exception {
        List<AuditCompletionDetailGroupsDTO>  response = new ArrayList<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<String> businessUnits = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        List<AuditCompletionDetailGroupsDTO> groupResults = auditDAO.auditCompletionAuditsReport(request, request.getBusinessUnit(),
                businessUnits, userInfo.getLoginId(), userInfo.isActivateSupplierBySiteCode());
        
        for(AuditCompletionDetailGroupsDTO tempGroup : groupResults){
            AuditCompletionDetailGroupsDTO amsnResult = new AuditCompletionDetailGroupsDTO();
            amsnResult.setGroupBy(tempGroup.getGroupBy());
            List<Long> amsnGroup = auditDAO.auditCompletionAmsnGroupReport(request, tempGroup.getGroupBy(), businessUnits, userInfo.getLoginId());
            amsnResult.setCount(Long.valueOf(amsnGroup.size()));
            for(Long tempAmsn : amsnGroup){
                auditCompletionAmsnReport addAmsnGroup = new auditCompletionAmsnReport();
                addAmsnGroup.setAmsn(tempAmsn);
                List<AmCompletionReportDTO> auditList = auditDAO.auditCompletionReport(request, tempGroup.getGroupBy(), businessUnits, userInfo.getLoginId(), tempAmsn);
                timeZoneConvertService.convertTimeZoneForAmCompletionReportDTO(auditList.get(0));
                addAmsnGroup.setDateScheduled(auditList.get(0).getScheduledDate());
                addAmsnGroup.setDateStarted(auditList.get(0).getDateStarted());
                addAmsnGroup.setDateCompleted(auditList.get(0).getDateCompleted());
                addAmsnGroup.setTotalCriteria(Long.valueOf(auditList.size()));
                addAmsnGroup.setWeightedMax(auditList.get(0).getPcntMaxWeighted());
                addAmsnGroup.setWeightedActual(auditList.get(0).getTotalPosWeighted());
                addAmsnGroup.setWeightedTotal(auditList.get(0).getTotalWeighted());
                
                Set<String> caList = new LinkedHashSet<>();
                
                for(AmCompletionReportDTO temp : auditList){
                    if("P".equals(temp.getPfCodeStatus())){
                        addAmsnGroup.setConformingCount(addAmsnGroup.getConformingCount() + 1);
                    }else{
                        addAmsnGroup.setNonconformingCount(addAmsnGroup.getNonconformingCount() + 1);
                    }  
                    if(!StringHelper.isNullorEmpty(temp.getCaNumber())){
                        caList.add(temp.getCaNumber());
                    }
                }
                
                if(caList.size() > 0){
                    addAmsnGroup.setCaInitial(caList.iterator().next());
                    if(caList.size() > 1){
                        addAmsnGroup.setCaOther("Yes");
                    } else {
                        addAmsnGroup.setCaOther("No");
                    }
                }
                addAmsnGroup.setConformingPercent(((double)addAmsnGroup.getConformingCount() / addAmsnGroup.getTotalCriteria()) * 100);
                addAmsnGroup.setNonconformingPercent(((double)addAmsnGroup.getNonconformingCount() / addAmsnGroup.getTotalCriteria()) * 100);
                amsnResult.addAmsnList(addAmsnGroup);
            }
            response.add(amsnResult);
        }
        return response;
    }
    
    public ReportResponseDTO fillAuditCompletionSummaryDetailReport(String compiledReportFilePath, AuditCompletionReportDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);

        String groupBy = new String();
        switch(request.getGroupBy())
        {
            case "A":
                groupBy = "Audit Type";
                break;
            case "L":
                groupBy = "Location";
                break;
            case "T":
                groupBy = "Assigned To";
                break;
            case "B":
                groupBy = "Assigned By";
                break;
            default:
                break;
        }
        
        
        List<AuditCompletionSummaryGroupsDTO> completionData = new ArrayList<>();
        completionData = fillCompletionSummaryData(request, groupBy);
        JRBeanCollectionDataSource completionDetailedData = new JRBeanCollectionDataSource(completionData);
        
        Map parameters = new HashMap();
        
        parameters.put("reportHeader", "Audit Completion");

        parameters.put("groupBy", groupBy);
        parameters.put("dateRange", dateRange);
        parameters.put("completionDetailedData", completionDetailedData);
        
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "Audit Completion.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }

    }

    private List<AuditCompletionSummaryGroupsDTO>  fillCompletionSummaryData(AuditCompletionReportDTO request, String groupByType){
        List<AuditCompletionSummaryGroupsDTO>  response = new ArrayList<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<String> businessUnits = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        List<AuditCompletionDetailGroupsDTO> groupResults = auditDAO.auditCompletionAuditsReport(request, request.getBusinessUnit(),
                businessUnits, userInfo.getLoginId(), userInfo.isActivateSupplierBySiteCode());
        
        for(AuditCompletionDetailGroupsDTO tempGroup : groupResults){
            AuditCompletionSummaryGroupsDTO summaryGroup = new AuditCompletionSummaryGroupsDTO();
            summaryGroup.setGroupBy(tempGroup.getGroupBy());
            summaryGroup.setTotalGroup(tempGroup.getCount());
            List<AmCompletionReportDTO> auditList = auditDAO.auditCompletionReport(request, tempGroup.getGroupBy(), businessUnits, userInfo.getLoginId(), 0);
            for(AmCompletionReportDTO amsnList : auditList){
                if("P".equals(amsnList.getPfCodeStatus())){
                    summaryGroup.setConformingCount(summaryGroup.getConformingCount() + 1);
                }else{
                    summaryGroup.setNonconformingCount(summaryGroup.getNonconformingCount() + 1);
                }  
            }
            summaryGroup.setTotalCriteria(Long.valueOf(auditList.size()));
            double value = Long.valueOf(0).equals(summaryGroup.getTotalCriteria()) ? 0 : ((double)summaryGroup.getConformingCount() / summaryGroup.getTotalCriteria());
            summaryGroup.setConformingPercent(value * 100);
            value = Long.valueOf(0).equals(summaryGroup.getTotalCriteria()) ? 0 : ((double)summaryGroup.getNonconformingCount() / summaryGroup.getTotalCriteria());
            summaryGroup.setNonconformingPercent(value * 100);
            summaryGroup.setGroupByType(groupByType);
            response.add(summaryGroup);
            
        }
        
        
        return response;
    }
    
    public ReportResponseDTO generateAuditScheduleReport(AuditScheduleReportRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"auditScheduleReport" + File.separator + "auditScheduleReport.jasper";
        response = this.fillAuditScheduleReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillAuditScheduleReport(String compiledReportFilePath, AuditScheduleReportRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException, Exception {
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);

        request.setToDate(dateUtils.addDay(request.getToDate(), 1));

        List<String> auditStatusList = new ArrayList<>();
        String reportOption = new String();
        if(request.isWaitingAudit()){
            auditStatusList.add("W");
            reportOption = "Waiting Audit";
        }
        if(request.isStartedAudit()){
            if(StringHelper.isNullorEmpty(reportOption)){
                reportOption = "Started Audit";
            }else{
                reportOption = reportOption + ", Started Audit";
            }
            auditStatusList.add("S");
        }
        if(request.isCompletedAudit()){
            if(StringHelper.isNullorEmpty(reportOption)){
                reportOption = "Completed Audit";
            }else{
                reportOption = reportOption + ", Completed Audit";
            }
            auditStatusList.add("C");
        }
        request.setAuditStatus(auditStatusList);
        
        
        List<auditScheduleDataDTO> scheduleData = new ArrayList<>();
        scheduleData = fillAuditScheduleData(request);
        JRBeanCollectionDataSource scheduleDataSource = new JRBeanCollectionDataSource(scheduleData);
        
        Map parameters = new HashMap();
        
        parameters.put("reportHeader", "Audit Schedule");
        //parameters.put("scheduleData", scheduleDataSource);
        parameters.put("dateRange", dateRange);
        parameters.put("groupBy", reportOption);
        parameters.put("totalScheduled", scheduleData.size());
        
        
        if(request.getGroupBy().equals("A")){
            parameters.put("reportOption", "Audit Type");
        }
        if(request.getGroupBy().equals("D")){
            parameters.put("reportOption", "Date Scheduled");
        }
        if(request.getGroupBy().equals("T")){
            parameters.put("reportOption", "Assigned To");
        }
                
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, scheduleDataSource);
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "Audit_Schedule.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }

    }
    
    private List<auditScheduleDataDTO> fillAuditScheduleData(AuditScheduleReportRequestDTO req) throws Exception {
        List<auditScheduleDataDTO> response = new ArrayList<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> businessUnits = Arrays.asList(req.getBusinessUnit());
        GBusinessUnit buInfo = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        response = auditDAO.auditScheduleReport(req, businessUnits, userInfo.getLoginId(), buInfo, userInfo.isActivateSupplierBySiteCode());
        for (auditScheduleDataDTO item : response) {
            timeZoneConvertService.convertTimeZoneForAuditScheduleDataDTO(item);
        }
        return response;
    }
    
    public ReportResponseDTO generateAuditScheduleCalendarReport(AuditScheduleCalendarReportRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"auditScheduleCalendarReport" + File.separator + "auditScheduleCalendarReport.jasper";
        response = this.fillAuditScheduleCalendarReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillAuditScheduleCalendarReport(String compiledReportFilePath, AuditScheduleCalendarReportRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException, Exception {
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);

        request.setToDate(dateUtils.addDay(request.getToDate(), 1));

        List<String> auditStatusList = new ArrayList<>();
        String reportOption = new String();
        if(request.isWaitingAudit()){
            auditStatusList.add("W");
            reportOption = "Waiting Audit";
        }
        if(request.isStartedAudit()){
            if(StringHelper.isNullorEmpty(reportOption)){
                reportOption = "Started Audit";
            }else{
                reportOption = reportOption + ", Started Audit";
            }
            auditStatusList.add("S");
        }
        if(request.isCompletedAudit()){
            if(StringHelper.isNullorEmpty(reportOption)){
                reportOption = "Completed Audit";
            }else{
                reportOption = reportOption + ", Completed Audit";
            }
            auditStatusList.add("C");
        }
        request.setAuditStatus(auditStatusList);
        
        
        List<auditScheduleCalendarDataDTO> scheduleData = new ArrayList<>();
        scheduleData = fillAuditScheduleCalendarData(request);
        JRBeanCollectionDataSource scheduleDataSource = new JRBeanCollectionDataSource(scheduleData);
        
        Map parameters = new HashMap();
        
        parameters.put("reportHeader", "Audit Schedule Calendar");
        parameters.put("dateRange", dateRange);
        parameters.put("groupBy", reportOption);
        parameters.put("toDate", request.getToDate());
        parameters.put("fromDate", request.getFromDate());
        
        if(request.getGroupBy().equals("A")){
            parameters.put("reportOption", "Audit Type");
        }
        if(request.getGroupBy().equals("D")){
            parameters.put("reportOption", "Date Scheduled");
        }
        if(request.getGroupBy().equals("T")){
            parameters.put("reportOption", "Assigned To");
        }
                
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, scheduleDataSource);
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "Audit_Schedule_Calendar.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }

    }
    
    private List<auditScheduleCalendarDataDTO> fillAuditScheduleCalendarData(AuditScheduleCalendarReportRequestDTO req) throws Exception{
        List<auditScheduleCalendarDataDTO> response = new ArrayList<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> businessUnits = Arrays.asList(req.getBusinessUnit());
        response = auditDAO.auditScheduleCalendarReport(req, businessUnits, userInfo.getLoginId(), userInfo.isActivateSupplierBySiteCode());
        for (auditScheduleCalendarDataDTO item : response) {
            timeZoneConvertService.convertTimeZoneForAuditScheduleCalendarDataDTO(item);
        }
        return response;
    }
}
