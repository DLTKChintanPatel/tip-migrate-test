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

import java.io.File;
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
        
//    @Autowired
    SchedulerService schedulerService;
    
//    @Autowired
//    DashboardDAO dashboardDAO;
    
    @Autowired
    UtilDAO utilDao;
    
    @Autowired
    private UserInfo userInfo;
    
    public String createKpiBuilderConfig(){
        return FileUtils.readFileToString(context.getRealPath("") + File.separator + "kpiBuilder.json");
    }
    
    public List<DashboardResponseDTO> getQueries(String loginId, String businessUnit) throws SQLException {
        return gDashboardConfigWebDAO.getQueries()
                .parallelStream()
                .map(query -> generateResponseDTO(query))
                .collect(Collectors.toList());
    }
    
    public void createOrUpdateQuery(DashboardQueryDTO request) {
        schedulerService.executeQuery(1);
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
    public boolean deleteQuery(long queryId) {
        long itemId = gDashboardConfigWebDAO.deactivateDashboardWebQuery(queryId);
//        gDashboardUserWebDAO.deleteRecordFromUserWeb(itemId);
        return itemId > 0;
    }

    public List<DashboardResponseDTO> getCharts(String loginId, boolean getSupplierCharts, boolean getInternalCharts) {
        return gDashboardChartDAO.getCharts(loginId, getSupplierCharts, getInternalCharts)
                .stream()
                .map(chart -> generateResponseDTO(chart))
                .collect(Collectors.toList());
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
    
    public boolean addChartToDashboard(String loginId, DashboardQueryDTO request) {
        
        GDashboardChart chart = new GDashboardChart();
        
        chart.setChartId(request.getChartId());
        chart.setInternatDashboard(false);
        chart.setSupplierDashboard(false);
        chart.setDateModified(new Timestamp(Calendar.getInstance().getTimeInMillis()));
        chart.setWhoModified(loginId);
        chart.setrStatus("1");
        gDashboardChartDAO.assignChart(chart);
        return true;
    }
    
    public boolean removeChartFromDashboard(String loginId, Long chartId, boolean removeFromSupplier, boolean removeFromInternal){
        return gDashboardChartDAO.removeChartFromDashboard(loginId, chartId, removeFromInternal, removeFromSupplier);
    }
    
    public List<ChartDTO> loadCharts(String userType, String loginId) {

        List<GDashboardChart> charts;
        if (userType.equals("ÏNTERNAL")) {
            charts = gDashboardChartDAO.getCharts(loginId, false, true);
        } else {
            charts = gDashboardChartDAO.getCharts(loginId, true, false);
        }
        
        return charts.stream()
                .map(chart -> loadChart(chart.getQueryId()))
                .map(value -> generateChartData(value))
                .collect(Collectors.toList());

    }

    public GDashboardValueWeb loadChart(long itemId) {
        //Read bean from database based on itemId and possibly chart id
        
        return new GDashboardValueWeb();
    }

    public ChartDTO generateChartData(GDashboardValueWeb chart) {
    
        return new ChartDTO();
    }
    
    private DashboardResponseDTO generateResponseDTO(GDashboardConfigWeb query) {
        DashboardResponseDTO response = new DashboardResponseDTO();
        response.setDescription(query.getDescription());
        response.setItemId(query.getItemId());
        response.setgDashboardConfigWebPk(query.getgDashboardConfigWebPk());
        response.setrStatus(query.getrStatus());
        
        LOGGER.info("Received data format from database:" + query.getDateModified());
        
        response.setLastModified(query.getDateModified());
        
        LOGGER.info("saved in rsponse :: " + response.getLastModified());
        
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
                response.setChart(chart.getChart().getSubString(1, (int)chart.getChart().length()));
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
		FieldOperatorDTO fieldOperatorDTO=null;
		QOperation qOperation=null;
		//map of Operation Type and fieldOperators list DTO
		Map<String, List<FieldOperatorDTO>> fields = Maps.newHashMap();
		//iterate over Qoperation list to fill map
		while(itr.hasNext()){
			qOperation=itr.next();
			fieldOperatorDTO=new FieldOperatorDTO();
			fieldOperatorDTO.setDisplayKey(qOperation.getDisplayKey());
			fieldOperatorDTO.setTemplate(qOperation.getTemplate());
			fieldOperatorDTO.setOpType(qOperation.getqOpGroupName());
			fieldOperatorDTO.setValueType(qOperation.getValueType());
			fieldOperatorDTO.setValueAllowed(qOperation.getValueAllowed());
			if (!fields.containsKey(fieldOperatorDTO.getOpType())) {
				fields.put(fieldOperatorDTO.getOpType(), Lists.newArrayList(fieldOperatorDTO));
			} else {
				List<FieldOperatorDTO> list=fields.get(fieldOperatorDTO.getOpType());
				list.add(fieldOperatorDTO);
				fields.put(fieldOperatorDTO.getOpType(),list);
			}
		}
		return fields;
	}

	public DashboardResponseDTO getQuery(String loginId, String businessUnit, long dashboardConfigWebPk) {
		
		GDashboardConfigWeb gDashBoardConfigWeb=gDashboardConfigWebDAO.getQuery(dashboardConfigWebPk);
		DashboardResponseDTO dashboardResponseDTO=new DashboardResponseDTO();
		dashboardResponseDTO.setItemId(gDashBoardConfigWeb.getItemId());
		dashboardResponseDTO.setDescription(gDashBoardConfigWeb.getDescription());
//		dashboardResponseDTO.setQuery(gDashBoardConfigWeb.getQuery().toString());
		dashboardResponseDTO.setrStatus(gDashBoardConfigWeb.getrStatus());
		dashboardResponseDTO.setgDashboardConfigWebPk(gDashBoardConfigWeb.getgDashboardConfigWebPk());
                dashboardResponseDTO.setScheduleInterval(gDashBoardConfigWeb.getScheduleInterval());
                dashboardResponseDTO.setScheduleIntervalTime(gDashBoardConfigWeb.getScheduleIntervalTime());
                dashboardResponseDTO.setScheduleType(gDashBoardConfigWeb.getScheduleType());
                
                if (gDashBoardConfigWeb.getQuery() != null) {
                    try {
                        String query = gDashBoardConfigWeb.getQuery().getSubString(1, (int)gDashBoardConfigWeb.getQuery().length());
                        LOGGER.info("Query found::" + query);
                        
                        Map<String, Object> queryData = new ObjectMapper().configure(JsonParser.Feature.ALLOW_UNQUOTED_FIELD_NAMES, true).readValue(query, HashMap.class);
                        dashboardResponseDTO.setQueryType(queryData.get("queryType").toString());
                        dashboardResponseDTO.setColumnList((List<Integer>)queryData.get("columnList"));
//                           System.out.println((List<Long>)queryData.get("columnList"));
                    } catch (Exception e) {
                        LOGGER.info("Error reading query", e);
                    }
                }
//                dashboardResponseDTO.setQueryType();
		return dashboardResponseDTO;
		
	}

	public boolean saveQuery(String loginId, String businessUnit, DashboardQueryDTO query) {
            return gDashboardConfigWebDAO.saveQuery(loginId, query);
	}

	public boolean updateQuery(DashboardQueryDTO query, long getgDashboardConfigWebPk) {
		GDashboardConfigWeb gDashboardConfigWeb = new GDashboardConfigWeb();
		gDashboardConfigWeb.setgDashboardConfigWebPk((int)getgDashboardConfigWebPk);
		gDashboardConfigWeb.setItemId(query.getQueryId().intValue());
		gDashboardConfigWeb.setAlarmHigh(query.getHighAlarm());
		gDashboardConfigWeb.setAlarmLow(query.getLowAlarm());
		gDashboardConfigWeb.setAlertHigh(query.getHighAlert());
		gDashboardConfigWeb.setAlertLow(query.getLowAlert());
		gDashboardConfigWeb.setNextStartTime(query.getNextStartTime());
		gDashboardConfigWeb.setLastRunTime(query.getLastRunTime());
		gDashboardConfigWeb.setrStatus(query.getrStatus());
		
		return gDashboardConfigWebDAO.updateUserQuery(gDashboardConfigWeb,getgDashboardConfigWebPk );
		 
	}

	public boolean disableChart(Long chartId) {
		return gDashboardChartDAO.disableChart(chartId);
	}

	public DashboardResponseDTO getChart(Long chartId) {
		GDashboardChart dashboardChart=gDashboardChartDAO.getChart(chartId);
		DashboardResponseDTO dashboardResponseDTO=new DashboardResponseDTO();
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
}
