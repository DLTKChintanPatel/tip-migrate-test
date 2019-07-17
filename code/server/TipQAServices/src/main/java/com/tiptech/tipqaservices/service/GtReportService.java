// LINT_TAG DD377908755AD042B8DE2DB62D4C0F29613D9D9A43A3988BF4F5A73163E081F0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtReportsDAO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleListDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.io.File;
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

@Service(value = "GtReportService")
@Scope("singleton")
public class GtReportService {
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private ServletContext context;
        
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GtReportsDAO gtReportsDAO;
    
    public ReportResponseDTO generateCalibrationSchedule(GtCalibrationScheduleDTO req) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtCalibrationSchedule" + File.separator + "gtCalibrationSchedule.jasper";
        response = this.fillCalibrationSchedule(compiledReportFilePath, req);
        return response;
    }
    
    public ReportResponseDTO fillCalibrationSchedule(String compiledReportFilePath, GtCalibrationScheduleDTO req) throws JRException { 
        
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(req.getDateCreatedTo());
        String dateFrom = df.format(req.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<CalibrationScheduleListDTO> reportList = new ArrayList<>();
        List<CalibrationScheduleDTO> scheduleGroups = gtReportsDAO.calibrationScheduleGroup(req, businessUnitList);
        Long totalCount = 0L;
        for(CalibrationScheduleDTO grp : scheduleGroups){
            CalibrationScheduleListDTO tmp = new CalibrationScheduleListDTO(grp.getGroupBy(), grp.getGroupByDesc(), grp.getgType(), grp.getStockRoom());
            if("T".equals(req.getGroupBy())){
                tmp.setGroupType("Technician");
            } else {
                tmp.setGroupType("Stock Room Location");
            }
            List<CalibrationScheduleObjDTO> objList = gtReportsDAO.calibrationScheduleObj(req, businessUnitList, grp.getGroupBy(), grp.getgType(), grp.getStockRoom());
            Long subCount = 0L;
            for(CalibrationScheduleObjDTO obj : objList) {
                subCount = subCount + obj.getCount();
            }
            tmp.setSubCount(subCount);
            totalCount = totalCount + subCount;
            tmp.setCalibrationScheduleObj(objList);
            reportList.add(tmp);
        }
        
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);  
        Map parameters = new HashMap();
        parameters.put("reportHeader", "Calibration Schedule");
        parameters.put("relationData", relationDataSource);
        parameters.put("dateRange", dateRange);
        parameters.put("totalCount", totalCount);
        if("P".equals(req.getReportSelection())){
            parameters.put("reportSelection", "PM Schedule Overdue");
        } else {
            parameters.put("reportSelection", "Date Scheduled");
        }
        if("E".equals(req.getReportOption())){
            parameters.put("reportOption", "GT Calibrated Ext");
        } else if("I".equals(req.getReportOption())){
            parameters.put("reportOption", "GT Calibrated Int");
        } else {
            parameters.put("reportOption", "PM All Gages Tools");
        }
        if("G".equals(req.getOrderBy())){
            parameters.put("orderBy", "GT Login Id");
        } else if("A".equals(req.getOrderBy())){
            parameters.put("orderBy", "Asset Number");
        } else {
            parameters.put("orderBy", "Date Calibration Due");
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Calibration Schedule.pdf");
        return response;
    }
}
