/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDashboardChartDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardConfigWebDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.QueryProcess;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import java.io.File;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import javax.servlet.ServletContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author prashant
 */
@Service(value = "DashboardService")
@Scope("singleton")
public class DashboardService {
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    GUserSettingsDAO gUserSettingsDAO;
    
    @Autowired
    GDashboardUserWebDAO gDashboardUserWebDAO;
   
    @Autowired
    GDashboardConfigWebDAO gDashboardConfigWebDAO;
    
    @Autowired
    GDashboardChartDAO gDashboardChartDAO;
    
    @Autowired
    FileUtils fileUtils;
    
    public String createKpiBuilderConfig(){
        return fileUtils.readFileToString(context.getRealPath("") + File.separator + "kpiBuilder.json");
    }
    
    public void getQueries(String loginId, String businessUnit) throws SQLException {
        
        //NOTE: Dont need this functionality. Removed from requirements.
        
//        String settingType = "4";
//        String genericName = "suppliermaster";
//        String specificName = "SAVED_QUERIES";
//                
//        List<GUserSettings> preBuiltQueries = gUserSettingsDAO.getAllGUserSettings(loginId, settingType, genericName, specificName);
//        for (GUserSettings preBuiltQuery : preBuiltQueries) {
//            String query = QueryProcess.getQueryFromJson(preBuiltQuery.getLData().getSubString(1, (int) preBuiltQuery.getLData().length()));
//            
//            
//            
//        }
        
        List<GDashboardConfigWeb> customQueries = gDashboardConfigWebDAO.getQueries(loginId, businessUnit);
        //TODO figure out the JSON response format to send to frontend
       
    }
    
    public void createOrUpdateQuery(DashboardQueryDTO request) {
        
    }
    
    public boolean createUserQuery(DashboardQueryDTO request) { 
        
        return false;
    }
    
    /**
     * Deactivates the Query in G_Dashboard_CONFIG_WEB table
     * Removes entry of the item from G_DASHBOARD_USER_WEB table
     * 
     * @param query
     */
    //TODO Need to determine the expected response in case of success/failure
    public void deleteQuery(String query) {
        String itemId = gDashboardConfigWebDAO.deactivateDashboardWebQuery(query);
        gDashboardUserWebDAO.deleteRecordFromUserWeb(itemId);
    }

    public List<GDashboardChart> getCharts(DashboardQueryDTO request, String loginId) {
        //TODO need to figure out security implementation to call appropriate method below.       
        
//        if (isInternalUser)
//          return gDashboardChartDAO.getInternalCharts(loginId);
//        else 
            return gDashboardChartDAO.getSupplierCharts(loginId);
    }
    
    public void assignChartToDashboard(String loginId, DashboardQueryDTO request) {
        
        GDashboardChart chart = new GDashboardChart();
        
        chart.setChartId(request.getChartId());
        if (request.isAddChartToInternalDashboard()) {
            chart.setInternatDashboard(true);
        } else {
            chart.setInternatDashboard(false);
        }
        
        if (request.isAddChartToSupplierDashboard()) {
            chart.setSupplierDashboard(true);
        } else {
            chart.setSupplierDashboard(false);
        }
        
        chart.setDateModified(new Timestamp(Calendar.getInstance().getTimeInMillis()));
        chart.setWhoModified(loginId);
        chart.setrStatus("1");
       
        gDashboardChartDAO.assignChart(chart);
    }
    
    public void addChartToDashboard(String loginId, DashboardQueryDTO request) {
        
        GDashboardChart chart = new GDashboardChart();
        
        chart.setChartId(request.getChartId());
        chart.setInternatDashboard(false);
        chart.setSupplierDashboard(false);
        chart.setDateModified(new Timestamp(Calendar.getInstance().getTimeInMillis()));
        chart.setWhoModified(loginId);
        chart.setrStatus("1");
        gDashboardChartDAO.assignChart(chart);
    }
    
    public boolean removeChartFromDashboard(String loginId, Long chartId, boolean removeFromSupplier, boolean removeFromInternal){
        return gDashboardChartDAO.removeChartFromDashboard(loginId, chartId, removeFromInternal, removeFromSupplier);
    }
}
