/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.beust.jcommander.internal.Lists;
import com.beust.jcommander.internal.Maps;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.dto.ChartDTO;
import com.tiptech.tipqadatamodel.dto.DashboardFieldDTO;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import com.tiptech.tipqadatamodel.dto.DashboardResponseDTO;
import com.tiptech.tipqadatamodel.dto.FieldOperatorDTO;
import com.tiptech.tipqadatamodel.util.QueryProcess;
import com.tiptech.tipqaservices.service.DashboardService;
import com.tiptech.tipqaservices.service.SchedulerService;
import com.tiptech.tipqaservices.service.UserInfo;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;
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
    
    @Autowired
    private SchedulerService schedulerService;
    
    @Autowired
    QueryDAO queryDAO;
    
    /*
        QUERY/DATA MANAGER END-POINTS
    */
    
    @RequestMapping(value = "/dashboard/getQueries", method = RequestMethod.PUT)
    public @ResponseBody List<DashboardResponseDTO> getDatasets() {
        List<DashboardResponseDTO> queries = Lists.newArrayList();
        try {
            queries = dashboardService.getQueries(userInfo.getLoginId(), userInfo.getBusinessUnit());
        } catch (Exception ex) {
            LOGGER.error(ex.getMessage(), ex);            
            //TODO need response text and format
        }    
        return queries;
    }
    
    @RequestMapping(value = "/dashboard/getQuery", method = RequestMethod.PUT)
    public @ResponseBody
    DashboardResponseDTO getDataset(@RequestBody DashboardQueryDTO query) {
        return dashboardService.getQuery(userInfo.getLoginId(), userInfo.getBusinessUnit(),
                query.getgDashboardConfigWebPk());
    }
    
    @RequestMapping(value = "/dashboard/deleteQuery", method = RequestMethod.PUT)
    public @ResponseBody boolean deleteDataset(@RequestBody DashboardQueryDTO query) {
        return dashboardService.deleteQuery(query.getQueryId());
    }
    
    @RequestMapping(value = "/dashboard/saveQuery", method = {RequestMethod.PUT, RequestMethod.POST})
    public @ResponseBody boolean saveDataset(@RequestBody DashboardQueryDTO query) {
        return dashboardService.saveQuery(userInfo.getLoginId(), userInfo.getBusinessUnit(), userInfo.getMasterBusinessUnit(), query);
    }
    
    @RequestMapping(value = "/dashboard/updateQuery", method = RequestMethod.PUT)
    public @ResponseBody boolean updateDataset(@RequestBody DashboardQueryDTO query) {
    	return dashboardService.updateQuery(query, query.getgDashboardConfigWebPk());
    }
    
    /*
        CHART END-POINTS
    */
    
    @RequestMapping(value = "/dashboard/getChart", method = RequestMethod.PUT)
    public @ResponseBody DashboardResponseDTO getChart(@RequestBody DashboardQueryDTO request) {
    	return dashboardService.getChart(request.getChartId()); 
    }
                              
    @RequestMapping(value = "/dashboard/saveChart", method = RequestMethod.PUT)
    public @ResponseBody boolean saveChart(@RequestBody DashboardQueryDTO request) {
    	return dashboardService.saveChart(request);
    }
    
    @RequestMapping(value = "/dashboard/updateChart", method = RequestMethod.PUT)
    public boolean updateChart(@RequestBody DashboardQueryDTO request) {
    	return dashboardService.saveChart(request);
    }
    
    @RequestMapping(value = "/dashboard/getCharts", method = RequestMethod.PUT)
    public List<DashboardResponseDTO> getCharts(@RequestBody DashboardQueryDTO request) {

        return dashboardService.getCharts(
                userInfo.getLoginId(),
                "SUPPLIER".equals(request.getUserType()),
                "INTERNAL".equals(request.getUserType()));
    }
    
    @RequestMapping(value = "/dashboard/disableChart", method = RequestMethod.PUT)
    public @ResponseBody boolean disableChart(@RequestBody DashboardQueryDTO request) {
    	return dashboardService.disableChart(request.getChartId());
         
    }
    
    @RequestMapping(value = "/dashboard/addChartToDashboard", method = RequestMethod.PUT)
    public @ResponseBody boolean addChartToDashboard(@RequestBody DashboardQueryDTO request) {
        return dashboardService.addChartToDashboard(userInfo.getLoginId(), request);
    }
    
    @RequestMapping(value = "/dashboard/removeChartFromDashboard", method = RequestMethod.PUT)
	public @ResponseBody boolean removeChartFromDashboard(@RequestBody DashboardQueryDTO request) {
		return dashboardService.removeChartFromDashboard(userInfo.getLoginId(), request.getChartId(),
				!"INTERNAL".equalsIgnoreCase(request.getUserType()),
				"INTERNAL".equalsIgnoreCase(request.getUserType()));

	}
    
    @RequestMapping(value = "/dashboard/assignChartToDashboard", method = RequestMethod.PUT)
    public @ResponseBody String assignChartToChart(@RequestBody DashboardQueryDTO request) {
        dashboardService.assignChartToDashboard(userInfo.getLoginId(), request);
        //TODO need to figure out response format
        return null;
    }
    
    /*
        CHART DATA END-POINTS
    */
    
    @RequestMapping(value = "/dashboard/loadChartData", method = RequestMethod.PUT)
    public @ResponseBody List<Map<String, Object>> loadChartData(@RequestBody DashboardQueryDTO request) {
        return dashboardService.loadChartData(request.getChartId());
    }
    
    @RequestMapping(value = "/dashboard/getDashboardPreferences", method = RequestMethod.PUT)
    public @ResponseBody List<ChartDTO> getDashboardPreferences(@RequestBody DashboardQueryDTO request) {
        return dashboardService.getDashboardPreferences(request.getUserType());
    }
    
    @RequestMapping(value = "/dashboard/drillDown", method = RequestMethod.PUT)
    public void drillDownChart(@RequestBody DashboardQueryDTO request) {
        dashboardService.getDrillDownData(request.getgDashboardConfigWebPk());
    }
    
    /*
        FIELDS / OPERATORS END-POINTS
    */
    
    @RequestMapping (value = "/dashboard/queryTypes", method = RequestMethod.PUT)
    public @ResponseBody DashboardResponseDTO getQueryTypes(@RequestBody DashboardQueryDTO request) {
        DashboardResponseDTO response = new DashboardResponseDTO();
        response.setQueryTypes(QueryProcess.getQueryTypes());
        return response;
    }
    
    @RequestMapping(value = "/dashboard/getFieldsForQueryType", method = RequestMethod.PUT )
    public @ResponseBody List<QField> getFieldsForQueryType(@RequestBody DashboardQueryDTO request){
        LOGGER.info("Sending fields for query type " + request.getQueryType());
//        List<DashboardFieldDTO> fieldsForQueryType = dashboardService.getFieldsForQueryType(request.getQueryType());
//        DashboardResponseDTO response = new DashboardResponseDTO();
//        response.setFields(fieldsForQueryType);
        try {
            return queryDAO.getQueryFields(request.getQueryType());
        }catch (Exception e) {
            LOGGER.error("Error reading query fields for queryType " + request.getQueryType());
        }
        return Lists.newArrayList();
    }
    
    @RequestMapping(value = "/dashboard/getFieldOperators", method = RequestMethod.PUT)
    public @ResponseBody DashboardResponseDTO getFieldsOperators() {
        DashboardResponseDTO response = new DashboardResponseDTO();
        Map<String, List<FieldOperatorDTO>> fields= dashboardService.getFieldOperators();
        
/*        FieldOperatorDTO f1 = new FieldOperatorDTO();
        f1.setDisplayKey("TEXT_EQUALS");
        f1.setOpType("text");
        f1.setTemplate("col = 'snip'");
        f1.setValueAllowed("T");
        f1.setValueType("text");
        
        FieldOperatorDTO f2 = new FieldOperatorDTO();
        f2.setDisplayKey("TEXT_WHICH_IS_BLANK");
        f2.setOpType("text");
        f2.setTemplate("(col is null or col = '')");
        f2.setValueAllowed("F");
        f2.setValueType("text");
           
        FieldOperatorDTO f3 = new FieldOperatorDTO();
        f3.setDisplayKey("DATE_IS_ON");
        f3.setOpType("date");
        f3.setTemplate("(col >= snip AND col < snip2)");
        f3.setValueAllowed("T");
        f3.setValueType("date");
        
        Map<String, List<FieldOperatorDTO>> fields = Maps.newHashMap();
        fields.put("text", Lists.newArrayList(f1, f2));
        fields.put("date", Lists.newArrayList(f3));*/
        
        response.setFieldOperators(fields);
        
        return response;
    }
    
    
}
