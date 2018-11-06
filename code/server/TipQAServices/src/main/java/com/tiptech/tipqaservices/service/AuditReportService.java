// LINT_TAG 748E3801CB91451D66955A30B6CF834438104807B97A1C96DD513F68234DFC02
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelReportDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelationDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionDetailGroupsDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionReportDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
        reportService.exportToPdf(jasperPrint, response, "AM to CA Relation.pdf");
        
        return response;
   
    }
    
    private List<AuditCompletionDetailGroupsDTO>  fillCompletionDetailData(AuditCompletionReportDTO request){
        List<AuditCompletionDetailGroupsDTO>  response = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response = auditDAO.auditCompletionAuditsReport(request, businessUnits, userInfo.getLoginId());
//        for(AuditCompletionDetailGroupsDTO tempGroup : response){
//            
//        }
        return response;
    }
}
