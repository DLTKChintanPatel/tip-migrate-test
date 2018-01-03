/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import com.tiptech.tipqaservices.service.DashboardService;
import java.sql.SQLException;
import java.util.List;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author prashant
 */
@RestController(value="DashboardController")
@RequestMapping(value="/dashboard")
public class DashboardController {
    final static Logger LOGGER = LogManager.getLogger(DashboardController.class);
    
    public DashboardController(){ }
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private DashboardService dashboardService;
    
    @RequestMapping(value = "getQueries", method = RequestMethod.PUT)
    public void getQueries(@RequestBody DashboardQueryDTO request) {
        try {
            dashboardService.getQueries("", "");
        } catch (SQLException ex) {
            LOGGER.error(ex.getMessage(), ex);
            
            //TODO need response text and format
        }
    
        //TODO need to figure out response format
    }
    
    @RequestMapping(value = "deleteQuery", method = RequestMethod.DELETE)
    public void deleteQuery(@RequestBody DashboardQueryDTO query, HttpServletRequest request) {
        dashboardService.deleteQuery(query.getSqlQuery());        
        //TODO need to figure out response        
    }
    
    @RequestMapping(value = "getKpiBuilderConfig")
    public String getKpiBuilderConfig(HttpServletRequest request) {
        return dashboardService.createKpiBuilderConfig();
    }
    
    @RequestMapping(value = "getCharts")
    public String getCharts(@RequestBody DashboardQueryDTO request) {
        List<GDashboardChart> availableCharts = dashboardService.getCharts(request, "");
        //TODO need to figure out response format
        return null;
    }
    
    @RequestMapping(value = "addChartToDashboard")
    public String addChartToDashboard(@RequestBody DashboardQueryDTO request) {
        dashboardService.addChartToDashboard("", request);
        //TODO need to figure out response format
        return null;
    }
    
    @RequestMapping(value = "removeChartFromDashboard")
    public String removeChartFromDashboard(@RequestBody DashboardQueryDTO request) {
        dashboardService.removeChartFromDashboard(
                "",
                request.getChartId(), 
                request.isRemoveChartFromSupplierDashboard(), 
                request.isRemoveChartFromInternalDashboard());
        //TODO need to figure out response format
        return null;
    }
    
    @RequestMapping(value = "aassignChartToDashboard")
    public String assignChartToChart(@RequestBody DashboardQueryDTO request) {
        dashboardService.assignChartToDashboard("", request);
        //TODO need to figure out response format
        return null;
    }
}
