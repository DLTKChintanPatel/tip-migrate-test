/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.beust.jcommander.internal.Lists;
import com.beust.jcommander.internal.Maps;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.DashboardDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardChartDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardConfigWebDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardValue;
import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.dto.ChartDTO;
import com.tiptech.tipqadatamodel.dto.DashboardFieldDTO;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.QueryProcess;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import com.tiptech.tipqadatamodel.dto.DashboardResponseDTO;
import com.tiptech.tipqadatamodel.dto.FieldOperatorDTO;
import com.tiptech.tipqadatamodel.util.Query;

import java.io.File;
import java.sql.Clob;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collector;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import javax.servlet.ServletContext;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Hibernate;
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
    
    final static Logger LOGGER = LogManager.getLogger(DashboardService.class);
    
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
    SchedulerService schedulerService;
    
//    @Autowired
//    DashboardDAO dashboardDAO;
    
    @Autowired
    UtilDAO utilDao;
    
    @Autowired
    private UserInfo userInfo;
    
    public List<DashboardResponseDTO> getQueries(String loginId, String businessUnit) throws SQLException {
        return gDashboardConfigWebDAO.getQueries()
                .parallelStream()
                .map(query -> generateResponseDTO(query))
                .collect(Collectors.toList());
    }
      
    /**
     * Deactivates the Query in G_Dashboard_CONFIG_WEB table
     * Removes entry of the item from G_DASHBOARD_USER_WEB table
     * 
     * @param query
     */
    //TODO Need to determine the expected response in case of success/failure
    public boolean deleteQuery(long queryId) {
        long itemId = gDashboardConfigWebDAO.deactivateDashboardWebQuery(queryId);
//        gDashboardUserWebDAO.deleteRecordFromUserWeb(itemId);
        return itemId > 0;
    }

    public List<DashboardResponseDTO> getCharts(String loginId, boolean getSupplierCharts, boolean getInternalCharts) {
        List<GDashboardChart> charts = Lists.newArrayList();
        if (getSupplierCharts) {
            charts = gDashboardChartDAO.getSupplierCharts(loginId);
            } else if (getInternalCharts) {
            charts = gDashboardChartDAO.getInternalCharts(loginId);
        } else {
            charts = gDashboardChartDAO.getCharts(false);
        }
        
        return charts.stream().map(chart -> generateResponseDTO(chart)).collect(Collectors.toList());
    }
    
    public void assignChartToDashboard(String loginId, DashboardQueryDTO request) {
        
        GDashboardChart chart = gDashboardChartDAO.getChart(request.getChartId());
        chart.setgDashboardChartPK(null);
        LOGGER.info(request.getUserType());
        if (request.getUserType().equalsIgnoreCase("INTERNAL")) {
            chart.setInternalDashboard("Y");
        } 
        else {
            chart.setInternalDashboard("N");
        }
        
        if (request.getUserType().equals("SUPPLIER")) {
            chart.setSupplierDashboard("Y");
        } else {
            chart.setSupplierDashboard("N");
        }
        
        chart.setDateModified(new Timestamp(Calendar.getInstance().getTimeInMillis()));
        chart.setWhoModified(loginId);
        chart.setrStatus("Y");
       
        gDashboardChartDAO.assignChart(chart);
    }
    
    public boolean addChartToDashboard(String loginId, DashboardQueryDTO request) {
        
        GDashboardChart chart = new GDashboardChart();
        
        chart.setChartId(request.getChartId());
        chart.setInternalDashboard("N");
        chart.setSupplierDashboard("N");
        chart.setDateModified(new Timestamp(Calendar.getInstance().getTimeInMillis()));
        chart.setWhoModified(loginId);
        chart.setrStatus("1");
        gDashboardChartDAO.assignChart(chart);
        return true;
    }
    
    public boolean removeChartFromDashboard(String loginId, Long chartId, boolean removeFromSupplier, boolean removeFromInternal){
        return gDashboardChartDAO.removeChartFromDashboard(loginId, chartId, removeFromInternal, removeFromSupplier);
    }
    
//    public List<ChartDTO> loadCharts(String userType, String loginId) {
//
//        List<GDashboardChart> charts;
//        if (userType.equals("INTERNAL")) {
//            charts = gDashboardChartDAO.getCharts(loginId, "N", "Y");
//        } else {
//            charts = gDashboardChartDAO.getCharts(loginId, "Y", "N");
//        }
//        
////        charts.stream()
////                .map(chart -> loadChartData(chart.getQueryId(),chart.getChart()))
////                .map(value -> generateChartData(value))
////                .collect(Collectors.toList());
//        
//        List<ChartDTO> chartDTOlist = new ArrayList<>();
//        ChartDTO chartDTO = null;
//        for (GDashboardChart chart : charts) {
//            List<GDashboardValueWeb> dashboardValueWeb = loadChartData(chart.getQueryId(), chart.getChart());
//            chartDTO = new ChartDTO();
//            chartDTO.setChartName(chart.getChartName());
//            Map<Date, Long> chartMap = new HashMap<>();
//            for (GDashboardValueWeb gDashboardValueWeb : dashboardValueWeb) {
//                chartMap.put(gDashboardValueWeb.getSnapshotDatetime(), gDashboardValueWeb.getValue());
//            }
//            chartDTO.setData(chartMap);
//            chartDTO.setChart(chart.getChart());
//            chartDTO.setDateModified(chart.getDateModified());
//            chartDTO.setQueryId(chart.getQueryId());
//            chartDTO.setChartId(chart.getChartId());
//            chartDTO.setrStatus(chart.getrStatus());
//            chartDTO.setInternalDashboard(chart.isInternalDashboard());
//            chartDTO.setSupplierDashboard(chart.isSupplierDashboard());
//            chartDTOlist.add(chartDTO);
//        }
//
//        return chartDTOlist;
//    }

    public List<Map<String, Object>> formatChartData(List<GDashboardValueWeb> values) {
        List<Map<String, Object>> response = Lists.newArrayList();
        for (GDashboardValueWeb value : values) {
            Map<String, Object> dataPoint = new HashMap<>();
            dataPoint.put("xAxisField", value.getValue());
            dataPoint.put("Time", value.getSnapshotDatetime().toString());
            response.add(dataPoint);
        }
        return response;
//        return values.stream()
//                .map(value -> Maps.newHashMap(value.getSnapshotDatetime().toString(), value.getValue()))
//                .collect(Collectors.toList());
        
    }
    
    public List<Map<String, Object>> loadChartData(long chartId) {
        try {
            GDashboardChart chart = gDashboardChartDAO.getChart(chartId);
            List<GDashboardValueWeb> values = loadChartValues(chart.getQueryId(), chart.getChart());
            return formatChartData(values);
        } catch (Exception e) {
            LOGGER.error(e);
        }
        
        return Lists.newArrayList();
    }
    
    public List<ChartDTO> getDashboardPreferences (String userType) {
        List<ChartDTO> response = Lists.newArrayList();
        if ("INTERNAL".equals(userType) || "WEB_ADMIN".equals(userType)) {
            ChartDTO chartInfo = new ChartDTO();
            chartInfo.setUserType("INTERNAL");
            chartInfo.setPrefDetails(
                    gDashboardChartDAO.getInternalCharts(userType)
                            .stream()
                            .map(chart -> generateResponseDTO(chart))
                            .collect(Collectors.toList()));
            response.add(chartInfo);
        } 
        
        if ("SUPPLIER".equals(userType) || "WEB_ADMIN".equals(userType)) {
            ChartDTO chartInfo = new ChartDTO();
            chartInfo.setUserType("SUPPLIER");
            chartInfo.setPrefDetails(
                    gDashboardChartDAO.getSupplierCharts(userType)
                            .stream()
                            .map(chart -> generateResponseDTO(chart))
                            .collect(Collectors.toList()));
            response.add(chartInfo);
        }
        
        return response;
    }
    
    
    public List<GDashboardValueWeb> loadChartValues(long itemId, Clob chart) {
        // Read bean from database based on itemId and possibly chart id
        List<GDashboardValueWeb> gDashboardValueWebList = null;
        try {
            String xAxis = null;
            if (chart != null) {
                String clob = chart.getSubString(1, (int) chart.length());
                try {
                    Map<String, String> chartClob = new ObjectMapper().configure(JsonParser.Feature.ALLOW_UNQUOTED_FIELD_NAMES, true).readValue(clob, HashMap.class);
                    xAxis = chartClob.get("xAxisField");
                } catch (Exception e) {
                    LOGGER.error("Error parsing Chart clob", e);
                }
            }
            gDashboardValueWebList = gDashboardUserWebDAO.getgDashboardValueWeb(itemId, xAxis);

        } catch (SQLException e) {
            System.out.println("SQLException");
        }
        return gDashboardValueWebList;
    }

    
    private DashboardResponseDTO generateResponseDTO(GDashboardConfigWeb query) {
        DashboardResponseDTO response = new DashboardResponseDTO();
        response.setDescription(query.getDescription());
        response.setItemId(query.getItemId());
        response.setgDashboardConfigWebPk(query.getgDashboardConfigWebPk());
        response.setrStatus(query.getrStatus());
        response.setLastModified(query.getDateModified().toString());
        response.setScheduleInterval(query.getScheduleInterval());
        response.setScheduleIntervalTime(query.getScheduleIntervalTime());
        response.setScheduleType(query.getScheduleType());
        if (query.getQuery() != null) {
            try {
                response.setQuery(query.getQuery().getSubString(1, (int) query.getQuery().length()));
            } catch (Exception e) {
                LOGGER.warn("Error generating response object", e);
                //TODO need to identify response here.
            }      
        }
        
        return response;
    }
    
    private DashboardResponseDTO generateResponseDTO(GDashboardChart chart) {
        DashboardResponseDTO response = new DashboardResponseDTO();
        response.setChartId(chart.getChartId());
        response.setChartName(chart.getChartName());
        if (chart.getChart() != null) {
            try {
                response.setxAxisField(chart.getChart().getSubString(1, (int)chart.getChart().length()));
            } catch (SQLException e) {
                LOGGER.warn("Error generating response object", e);
                //TODO need to identify response here.
            }
        }
        response.setQueryId(chart.getQueryId());
        response.setrStatus(chart.getrStatus());
        response.setgDashboardChartPK(chart.getgDashboardChartPK());
        return response;
    }
    
    public List<DashboardFieldDTO> getFieldsForQueryType(String queryType) {
        return gDashboardChartDAO.getFieldsForQueryType(queryType);
    }
    
    public List<String> getQueryTypes() {
        return gDashboardChartDAO.getQueryTypes();
    }

    public Map<String, List<FieldOperatorDTO>> getFieldOperators() {
        //get Qoperation List
        List<QOperation> qOperationList = gDashboardChartDAO.getFieldOperators();
        Iterator<QOperation> itr = qOperationList.iterator();
        FieldOperatorDTO fieldOperatorDTO = null;
        QOperation qOperation = null;
        //map of Operation Type and fieldOperators list DTO
        Map<String, List<FieldOperatorDTO>> fields = Maps.newHashMap();
        //iterate over Qoperation list to fill map
        while (itr.hasNext()) {
            qOperation = itr.next();
            fieldOperatorDTO = new FieldOperatorDTO();
            fieldOperatorDTO.setDisplayKey(qOperation.getDisplayKey());
            fieldOperatorDTO.setTemplate(qOperation.getTemplate());
            fieldOperatorDTO.setOpType(qOperation.getqOpGroupName());
            fieldOperatorDTO.setValueType(qOperation.getValueType());
            fieldOperatorDTO.setValueAllowed(qOperation.getValueAllowed());
            if (!fields.containsKey(fieldOperatorDTO.getOpType())) {
                fields.put(fieldOperatorDTO.getOpType(), Lists.newArrayList(fieldOperatorDTO));
            } else {
                List<FieldOperatorDTO> list = fields.get(fieldOperatorDTO.getOpType());
                list.add(fieldOperatorDTO);
                fields.put(fieldOperatorDTO.getOpType(), list);
            }
        }
        return fields;
    }

    public DashboardResponseDTO getQuery(String loginId, String businessUnit, long dashboardConfigWebPk) {

        GDashboardConfigWeb gDashBoardConfigWeb = gDashboardConfigWebDAO.getQuery(dashboardConfigWebPk);
        DashboardResponseDTO dashboardResponseDTO = new DashboardResponseDTO();
        dashboardResponseDTO.setItemId(gDashBoardConfigWeb.getItemId());
        dashboardResponseDTO.setDescription(gDashBoardConfigWeb.getDescription());
        dashboardResponseDTO.setrStatus(gDashBoardConfigWeb.getrStatus());
        dashboardResponseDTO.setgDashboardConfigWebPk(gDashBoardConfigWeb.getgDashboardConfigWebPk());
        dashboardResponseDTO.setScheduleInterval(gDashBoardConfigWeb.getScheduleInterval());
        dashboardResponseDTO.setScheduleIntervalTime(gDashBoardConfigWeb.getScheduleIntervalTime());
        dashboardResponseDTO.setScheduleType(gDashBoardConfigWeb.getScheduleType());

        if (gDashBoardConfigWeb.getQuery() != null) {
            try {
                String query = gDashBoardConfigWeb.getQuery().getSubString(1, (int) gDashBoardConfigWeb.getQuery().length());
                Query queryObj = new ObjectMapper().readValue(query, Query.class);
                dashboardResponseDTO.setColumnList(queryObj.getColumnList());
                dashboardResponseDTO.setQueryType(queryObj.getQueryType());
                dashboardResponseDTO.setConditions(queryObj.getConditions());

            } catch (Exception e) {
                LOGGER.info("Error reading query", e);
            }
        }
        return dashboardResponseDTO;
    }

    public boolean saveQuery(String loginId, String businessUnit, String masterBusinessUnit, DashboardQueryDTO query) {
        Long gDashboardConfigWebPK = gDashboardConfigWebDAO.saveQuery(loginId, query);
        if (gDashboardConfigWebPK < 1) {
            return false;
        }
        //TODO Bad patch to reduce count of PK by 1. We are getting 1 increased PK Value.
        return schedulerService.executeQuery(gDashboardConfigWebPK + 1, businessUnit, masterBusinessUnit);
    }

    public boolean updateQuery(DashboardQueryDTO query, long getgDashboardConfigWebPk) {
        return gDashboardConfigWebDAO.updateUserQuery(query, userInfo.getLoginId(), getgDashboardConfigWebPk);
    }

    public boolean disableChart(Long chartId) {
        return gDashboardChartDAO.disableChart(chartId);
    }

    public DashboardResponseDTO getChart(Long chartId) {
        GDashboardChart dashboardChart = gDashboardChartDAO.getChart(chartId);
        DashboardResponseDTO dashboardResponseDTO = new DashboardResponseDTO();
        dashboardResponseDTO.setChartId(dashboardChart.getChartId());
        dashboardResponseDTO.setgDashboardChartPK(dashboardChart.getgDashboardChartPK());
        dashboardResponseDTO.setrStatus(dashboardChart.getrStatus());

        return dashboardResponseDTO;
    }

    public boolean saveChart(DashboardQueryDTO request) {
        GDashboardChart dashboardChart = new GDashboardChart();
        //dashboardChart.setChartId(request.getChartId());
        dashboardChart.setgDashboardChartPK(request.getgDashboardChartPK());
        dashboardChart.setrStatus(request.getrStatus());
        dashboardChart.setChartName(request.getChartName());
        dashboardChart.setDateModified(new Timestamp(utilDao.getDBCurrentDate().getTime()));
        dashboardChart.setWhoModified(userInfo.getLoginId());
        return gDashboardChartDAO.saveChart(dashboardChart);
    }
    
    public void getDrillDownData(Long gDashboardConfigWebPK){
        
    }
}
