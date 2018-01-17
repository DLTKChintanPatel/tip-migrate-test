/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.beust.jcommander.internal.Lists;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import com.tiptech.tipqadatamodel.dto.DashboardResponseDTO;
import com.tiptech.tipqaservices.service.DashboardService;
import com.tiptech.tipqaservices.service.UserInfo;
import java.sql.SQLException;
import java.util.List;
import java.util.TreeMap;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author prashant
 */
@RestController(value="DashboardController")
public class DashboardController {
    final static Logger LOGGER = LogManager.getLogger(DashboardController.class);
    
    public DashboardController(){ }
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private DashboardService dashboardService;
    
    @Autowired
    private UserInfo userInfo;
    
    @RequestMapping(value = "/dashboard/getQueries", method = RequestMethod.PUT)
    public @ResponseBody List<DashboardResponseDTO> getQueries(@RequestBody DashboardQueryDTO request) {
        List<DashboardResponseDTO> queries = Lists.newArrayList();
        try {
            queries = dashboardService.getQueries(userInfo.getLoginId(), userInfo.getBusinessUnit());
        } catch (SQLException ex) {
            LOGGER.error(ex.getMessage(), ex);            
            //TODO need response text and format
        }    
        return queries;
    }
    
    @RequestMapping(value = "/dashboard/deleteQuery", method = RequestMethod.DELETE)
    public @ResponseBody String deleteQuery(@RequestBody DashboardQueryDTO query, HttpServletRequest request) {
        dashboardService.deleteQuery(query.getSqlQuery());        
        //TODO need to figure out response        
        
        return "Hello World";
    }
    
    @RequestMapping(value = "/dashboard/getKpiBuilderConfig")
    public String getKpiBuilderConfig(HttpServletRequest request) {
        return dashboardService.createKpiBuilderConfig();
    }
    
    @RequestMapping(value = "/dashboard/getCharts")
    public List<DashboardResponseDTO> getCharts(@RequestBody DashboardQueryDTO request) {
        return dashboardService.getCharts(
                userInfo.getLoginId(),
                userInfo.getRestrictSupplier() != null,
                userInfo.getRestrictSupplier() == null);        
    }
    
    @RequestMapping(value = "/dashboard/addChartToDashboard")
    public @ResponseBody boolean addChartToDashboard(@RequestBody DashboardQueryDTO request) {
        return dashboardService.addChartToDashboard(userInfo.getLoginId(), request);
    }
    
    @RequestMapping(value = "/dashboard/removeChartFromDashboard")
    public @ResponseBody String removeChartFromDashboard(@RequestBody DashboardQueryDTO request) {
        
        LOGGER.info(request);
        
        dashboardService.removeChartFromDashboard(
                userInfo.getLoginId(),
                request.getChartId(), 
                request.isRemoveChartFromSupplierDashboard(), 
                request.isRemoveChartFromInternalDashboard());
        //TODO need to figure out response format
        return "Success";
    }
    
    @RequestMapping(value = "/dashboard/assignChartToDashboard")
    public @ResponseBody String assignChartToChart() {
        LOGGER.info(userInfo.toString());

//        dashboardService.assignChartToDashboard(userInfo.getLoginId(), request);
        //TODO need to figure out response format
        return null;
    }
    
    @RequestMapping(value = "/dashboard/loadChartData")
    public @ResponseBody List<DashboardResponseDTO> loadChartData(@RequestBody DashboardQueryDTO request) {
        LOGGER.info(userInfo.toString());
        LOGGER.info(request.toString());
        // Get all available charts
        // Get values per chart
        
        return Lists.newArrayList();
    }
    
//    @RequestMapping(value = "/dashboard/loadChartData")
//    public String loadChartDat() {
//        LOGGER.debug("loadChartData is called.");
//        
//        System.out.println(userInfo.toString());
//        return null;
//    }
}
