// LINT_TAG E9400C08BD7A12399844BB3F891A8F1D2F42C9877A7FA5754301A1E869A65E37
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dto.AmCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelReportDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelationDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionDetailGroupsDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleCalendarReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleCalendarDataDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleDataDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.io.File;
import java.io.IOException;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private AuditDAO auditDAO;
    
    public ReportResponseDTO generateAmToCaRelReport(AmToCaRelReportDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"amToCaRelReport" + File.separator + "amToCaRelReport.jasper";
        response = this.fillAmToCaRelReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillAmToCaRelReport(String compiledReportFilePath, AmToCaRelReportDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException { 
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);
        
        
        List<AmToCaRelationDTO> relationData = new ArrayList<>();
        relationData = fillAmToCaRelationData(request);
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(relationData);
        
        Map parameters = new HashMap();
        
        parameters.put("reportHeader", "AM to CA Relation");
        parameters.put("relationData", relationDataSource);
        parameters.put("dateRange", dateRange);
        
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "AM to CA Relation.pdf");
        
        return response;
   
    }
    
    private List<AmToCaRelationDTO> fillAmToCaRelationData(AmToCaRelReportDTO request){
        List<AmToCaRelationDTO> relationData = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        relationData = auditDAO.AmTypesForCaRelation(request, businessUnits);
        for(AmToCaRelationDTO temp : relationData){
            temp.setCaList(auditDAO.getCaForAmRelation(temp.getAmsn(), request.getPartNumber(), businessUnits));
        }
        return relationData;
    }
    
    public ReportResponseDTO generateAuditCompletionReport(AuditCompletionReportDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"auditCompletionReport" + File.separator + "auditCompletionReport.jasper";
        response = this.fillAuditCompletionDetailReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillAuditCompletionDetailReport(String compiledReportFilePath, AuditCompletionReportDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException { 
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);
        
        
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
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Audit Completion.pdf");
        
        return response;
   
    }
    
    private List<AuditCompletionDetailGroupsDTO>  fillCompletionDetailData(AuditCompletionReportDTO request){
        List<AuditCompletionDetailGroupsDTO>  response = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<AuditCompletionDetailGroupsDTO> groupResults = auditDAO.auditCompletionAuditsReport(request, businessUnits, userInfo.getLoginId());
        for(AuditCompletionDetailGroupsDTO tempGroup : groupResults){
            AuditCompletionDetailGroupsDTO amsnResult = new AuditCompletionDetailGroupsDTO();
            amsnResult.setCount(tempGroup.getCount());
            amsnResult.setGroupBy(tempGroup.getGroupBy());
            amsnResult.setAudits(auditDAO.auditCompletionReport(request, tempGroup.getGroupBy(), businessUnits, userInfo.getLoginId()));
            response.add(amsnResult);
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
    
    public ReportResponseDTO fillAuditScheduleReport(String compiledReportFilePath, AuditScheduleReportRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException { 
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);
        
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
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, scheduleDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Audit Schedule.pdf");
        
        return response;
   
    }
    
    private List<auditScheduleDataDTO> fillAuditScheduleData(AuditScheduleReportRequestDTO req){
        List<auditScheduleDataDTO> response = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response = auditDAO.auditScheduleReport(req, businessUnits, userInfo.getLoginId());
        return response;
    }
    
    public ReportResponseDTO generateAuditScheduleCalendarReport(AuditScheduleCalendarReportRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"auditScheduleCalendarReport" + File.separator + "auditScheduleCalendarReport.jasper";
        response = this.fillAuditScheduleCalendarReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillAuditScheduleCalendarReport(String compiledReportFilePath, AuditScheduleCalendarReportRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException { 
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getToDate());
        String dateFrom = df.format(request.getFromDate());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);
        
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
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, scheduleDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Audit Schedule Calendar.pdf");
        
        return response;
   
    }
    
    private List<auditScheduleCalendarDataDTO> fillAuditScheduleCalendarData(AuditScheduleCalendarReportRequestDTO req){
        List<auditScheduleCalendarDataDTO> response = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response = auditDAO.auditScheduleCalendarReport(req, businessUnits, userInfo.getLoginId());
        return response;
    }
}
