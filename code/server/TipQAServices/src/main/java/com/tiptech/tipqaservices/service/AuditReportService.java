// LINT_TAG E30450203FBDFCF39893419CE00AAF1AD77549316DADA9B631A260AA4F2FFD93
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelReportDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelationDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.io.File;
import java.io.IOException;
import java.sql.SQLException;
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
    
//    @Autowired
//    private UserInfo userInfo;
    
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private AuditDAO auditDAO;
    
    public ReportResponseDTO generateNcReport(AmToCaRelReportDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"amToCaRelReport" + File.separator + "amToCaRelReport.jasper";
        response = this.fillAmToCaRelReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillAmToCaRelReport(String compiledReportFilePath, AmToCaRelReportDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException { 
        
        //NC Identification Data
        List<AmToCaRelationDTO> relationData = new ArrayList<>();
        fillAmToCaRelationData(relationData, request);
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(relationData);
        
        Map parameters = new HashMap();
        
        parameters.put("reportHeader", "AM to CA Relation");
        parameters.put("relationData", relationDataSource);
        
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "AM to CA Relation.pdf");
        
        return response;
   
    }
    
    private void fillAmToCaRelationData(List<AmToCaRelationDTO> relationData, AmToCaRelReportDTO request){
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        relationData = auditDAO.AmTypesForCaRelation(request, businessUnits);
        for(AmToCaRelationDTO temp : relationData){
            temp.setCaList(auditDAO.getCaForAmRelation(request.getAmsn(), request.getPartNumber(), businessUnits));
        }
    }
    
}
