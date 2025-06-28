// LINT_TAG 9140BBE40530D320CA5C112A860D1894F987EA35137F5381E07C954A670399CC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.beust.jcommander.internal.Lists;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChartDTO;
import com.tiptech.tipqadatamodel.dto.DashboardDrillDownDTO;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import com.tiptech.tipqadatamodel.dto.DashboardResponseDTO;
import com.tiptech.tipqadatamodel.dto.FieldOperatorDTO;
import com.tiptech.tipqadatamodel.dto.QFieldDTO;
import com.tiptech.tipqadatamodel.dto.SaveChartOrdersInGDashboardUserWebRequestDTO;
import com.tiptech.tipqadatamodel.dto.TestQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TestQueryResponseDTO;
import com.tiptech.tipqaservices.dto.DefaultDashboardNotificationTemplateDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.GDashboardConfigWebQuery;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.QueryProcess;
import com.tiptech.tipqaservices.dto.ColumnListResponseDTO;
import com.tiptech.tipqaservices.dto.DashboardCountRequestDTO;
import com.tiptech.tipqaservices.dto.DashboardCountResponseDTO;
import com.tiptech.tipqaservices.dto.DashboardTrendDataListResponseDTO;
import com.tiptech.tipqaservices.dto.DashboardUserTrendDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.DashboardUserTrendInsertRequestDTO;
import com.tiptech.tipqaservices.dto.GDashboardConfigListForCreateResponseDTO;
import com.tiptech.tipqaservices.dto.ReorderDashboardTrendRequestDTO;
import com.tiptech.tipqaservices.dto.RefreshDataRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierDashboardReponseDTO;
import com.tiptech.tipqaservices.dto.SupplierDashboardRequestDTO;
import com.tiptech.tipqaservices.service.DashboardService;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

import jakarta.servlet.http.HttpSession;
import com.fasterxml.jackson.databind.JsonNode;

//import com.tiptech.tipqaservices.service.SchedulerService;

/**
 *
 * @author prashant
 */
@RestController(value="DashboardController")
public class DashboardController {
    final static Logger LOGGER = LogManager.getLogger(DashboardController.class);

    public DashboardController(){ }

//    @Autowired
//    private ServletContext context;

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

//    @Autowired
//    private SchedulerService schedulerService;

    @Autowired
    QueryDAO queryDAO;

    @Autowired
    private HttpSession httpSession;

    /*
        QUERY/DATA MANAGER END-POINTS
    */

    @RequestMapping(value = "/dashboard/getQueries", method = RequestMethod.PUT)
    public @ResponseBody List<DashboardResponseDTO> getDatasets() {
        List<DashboardResponseDTO> queries = Lists.newArrayList();
        try {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                queries = dashboardService.getQueries(userInfo.getLoginId(), userInfo.getBusinessUnit());
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception ex) {
            LOGGER.error(ex.getMessage(), ex);
            //TODO need response text and format
        }
        return queries;
    }

    @RequestMapping(value = "/dashboard/getQuery", method = RequestMethod.PUT)
    public @ResponseBody
    DashboardResponseDTO getDataset(@RequestBody DashboardQueryDTO query) {
        DashboardResponseDTO response = new DashboardResponseDTO();
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                response = dashboardService.getQuery(query.getgDashboardConfigWebPk());
                return response;
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/dashboard/deleteQuery", method = RequestMethod.PUT)
    public @ResponseBody boolean deleteDataset(@RequestBody DashboardQueryDTO query) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.deleteQuery(query.getQueryId());
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/saveQuery", method = {RequestMethod.PUT, RequestMethod.POST})
    public @ResponseBody boolean saveDataset(@RequestBody DashboardQueryDTO query) {
        //this end-point is not being called form front-end
        return dashboardService.saveQuery(userInfo.getLoginId(), userInfo.getBusinessUnit(), userInfo.getMasterBusinessUnit(), query);
    }

    @RequestMapping(value = "/dashboard/updateQuery", method = RequestMethod.PUT)
    public @ResponseBody boolean updateDataset(@RequestBody DashboardQueryDTO query) {
        //this end-point is not being called form front-end
    	return dashboardService.updateQuery(query, query.getgDashboardConfigWebPk(), userInfo.getBusinessUnit(), userInfo.getMasterBusinessUnit());
    }

    /*
        CHART END-POINTS
    */

    @RequestMapping(value = "/dashboard/getChart", method = RequestMethod.PUT)
    public @ResponseBody DashboardResponseDTO getChart(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.getChart(request.getChartId());
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/saveChart", method = RequestMethod.PUT)
    public @ResponseBody boolean saveChart(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.saveChart(request);
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/updateChart", method = RequestMethod.PUT)
    public boolean updateChart(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.saveChart(request);
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/getCharts", method = RequestMethod.PUT)
    public List<DashboardResponseDTO> getCharts(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.getCharts(
                    userInfo.getLoginId(),
                    "SUPPLIER".equals(request.getUserType()),
                    "INTERNAL".equals(request.getUserType()));
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/listAllCharts", method = RequestMethod.PUT)
    public List<DashboardResponseDTO> listAllCharts() {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.listAllcharts();
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/getDashboardPreferences", method = RequestMethod.PUT)
    public @ResponseBody List<ChartDTO> getDashboardPreferences(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.getDashboardPreferences(request.getUserType());
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/disableChart", method = RequestMethod.PUT)
    public @ResponseBody boolean disableChart(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.disableChart(request.getChartId());
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/addChartToDashboard", method = RequestMethod.PUT)
    public @ResponseBody boolean addChartToDashboard(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.addChartToDashboard(userInfo.getLoginId(), userInfo.getBusinessUnit(), request);
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/removeChartFromDashboard", method = RequestMethod.PUT)
	public @ResponseBody boolean removeChartFromDashboard(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.removeChartFromDashboard(userInfo.getLoginId(), request);
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
	}

    @RequestMapping(value = "/dashboard/assignChartToDashboard", method = RequestMethod.PUT)
    public @ResponseBody String assignChartToChart(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            dashboardService.assignChartToDashboard(userInfo.getLoginId(), request);
            //TODO need to figure out response format
            return null;
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    /*
        CHART DATA END-POINTS
    */

    @RequestMapping(value = "/dashboard/loadChartData", method = RequestMethod.PUT)
    public @ResponseBody List<Map<String, Object>> loadChartData(@RequestBody DashboardQueryDTO request) {
//        if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
            return dashboardService.loadChartData(request.getChartId());
//        }else{
//            throw new IllegalStateException("Unauthorized Access");
//        }
    }

    @RequestMapping(value = "/dashboard/drillDown", method = RequestMethod.PUT)
    public @ResponseBody DashboardDrillDownDTO drillDownChart(@RequestBody DashboardQueryDTO request) {
        DashboardDrillDownDTO response = null;
        try {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null) {
                    return dashboardService.getDrillDownData(request.getgDashboardConfigWebPk());
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardDrillDownDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    /*
        FIELDS / OPERATORS END-POINTS
    */

    @RequestMapping (value = "/dashboard/queryTypes", method = RequestMethod.PUT)
    public @ResponseBody DashboardResponseDTO getQueryTypes(@RequestBody DashboardQueryDTO request) {
        DashboardResponseDTO response = null;
        try {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null) {
                    response = new DashboardResponseDTO();
                    response.setQueryTypes(QueryProcess.getQueryTypes());
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
        
        //DashboardResponseDTO response = new DashboardResponseDTO();
        //response.setQueryTypes(QueryProcess.getQueryTypes());
        //return response;
    }

    @RequestMapping(value = "/dashboard/getFieldsForQueryType", method = RequestMethod.PUT )
    public @ResponseBody List<QFieldDTO> getFieldsForQueryType(@RequestBody DashboardQueryDTO request){
        LOGGER.info("Sending fields for query type " + request.getQueryType());
//        List<DashboardFieldDTO> fieldsForQueryType = dashboardService.getFieldsForQueryType(request.getQueryType());
//        DashboardResponseDTO response = new DashboardResponseDTO();
//        response.setFields(fieldsForQueryType);
        try {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                return queryDAO.getQueryFields(request.getQueryType(), userInfo.getBusinessUnit());
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        }catch (Exception e) {
            LOGGER.error("Error reading query fields for queryType " + request.getQueryType());
        }
        return Lists.newArrayList();
    }

    @RequestMapping(value = "/dashboard/getFieldOperators", method = RequestMethod.PUT)
    public @ResponseBody DashboardResponseDTO getFieldsOperators() {
        DashboardResponseDTO response = null;
        try {
            response = new DashboardResponseDTO();
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                Map<String, List<FieldOperatorDTO>> fields = dashboardService.getFieldOperators();
                response.setFieldOperators(fields);
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

        //DashboardResponseDTO response = new DashboardResponseDTO();
        //Map<String, List<FieldOperatorDTO>> fields= dashboardService.getFieldOperators();
        //response.setFieldOperators(fields);
        //return response;
    }
    
    @RequestMapping(value = "/dashboard/getSupplierRatingSummary", method = RequestMethod.PUT)
    public @ResponseBody SupplierDashboardReponseDTO getSupplierRatingSummary(@RequestBody SupplierDashboardRequestDTO request) throws Exception {
        SupplierDashboardReponseDTO response = null;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    response = dashboardService.getDashboardSummary(request);
                    return response;
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
            response = new SupplierDashboardReponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dashboard/getActionCounts", method = RequestMethod.PUT)
    public @ResponseBody DashboardCountResponseDTO getActionCounts(@RequestBody DashboardCountRequestDTO req) {
        DashboardCountResponseDTO response = null;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (req != null && req.validate()) {
                    response = dashboardService.getActionCounts(req);
                    return response;
                } else if (req == null) {
                    response = new DashboardCountResponseDTO();
                    response.setMessage("No request information received.");
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardCountResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/getActionCountsForApprovalGroup", method = RequestMethod.PUT)
    public @ResponseBody DashboardCountResponseDTO getActionCountsForApprovalGroup(@RequestBody DashboardCountRequestDTO req) {
        DashboardCountResponseDTO response = null;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (req != null && req.validate()) {
                    response = dashboardService.getActionCountsForApprovalGroup(req);
                    return response;
                } else if (req == null) {
                    response = new DashboardCountResponseDTO();
                    response.setMessage("No request information received.");
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardCountResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/getDashboardTrendData", method = RequestMethod.PUT)
    public @ResponseBody
    DashboardTrendDataListResponseDTO getDashboardTrendData(@RequestBody DashboardCountRequestDTO request) {
        DashboardTrendDataListResponseDTO response = null;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    response = dashboardService.getDashboardTrendData(request);
                    return response;
                } else if (request == null) {
                    response = new DashboardTrendDataListResponseDTO();
                    response.setMessage("No request information received.");
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardTrendDataListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/deleteDashboardTrendRow", method = RequestMethod.PUT)
    public @ResponseBody
    DashboardTrendDataListResponseDTO deleteDashboardTrendRow(@RequestBody DashboardUserTrendDeleteRequestDTO request) {
        DashboardTrendDataListResponseDTO response = null;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    response = dashboardService.deleteDashboardUserTrendData(request);
                    return response;
                } else if (request == null) {
                    response = new DashboardTrendDataListResponseDTO();
                    response.setMessage("No request information received.");
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardTrendDataListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/testQuery", method = RequestMethod.PUT)
    public @ResponseBody TestQueryResponseDTO testQuery(@RequestBody TestQueryRequestDTO request) {
        TestQueryResponseDTO response = new TestQueryResponseDTO();;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    response = dashboardService.testFreeFormQuery(request);
                    return response;
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response.setMessage(PropertyUtil.getString("SQL_ERROR").replace("%s%", e.getMessage()));
        }
        return response;
    }

    @RequestMapping(value = "dashboard/getDashboardConfigListForCreate", method = RequestMethod.PUT)
    public @ResponseBody
    GDashboardConfigListForCreateResponseDTO getDashboardConfigListForCreate() {
        GDashboardConfigListForCreateResponseDTO response = null;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                response = dashboardService.getGDashboardConfigListForCreate();
                return response;
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new GDashboardConfigListForCreateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/insertDashboardTrendRow", method = RequestMethod.PUT)
    public @ResponseBody
    DashboardTrendDataListResponseDTO insertDashboardTrendRow(@RequestBody DashboardUserTrendInsertRequestDTO request) {
        DashboardTrendDataListResponseDTO response = null;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    response = dashboardService.insertDashboardUserTrendData(request);
                    return response;
                } else if (request == null) {
                    response = new DashboardTrendDataListResponseDTO();
                    response.setMessage("No request information received.");
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardTrendDataListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/reorderDashboardTrendRows", method = RequestMethod.PUT)
    public @ResponseBody
    DashboardTrendDataListResponseDTO reorderDashboardTrendRows(@RequestBody ReorderDashboardTrendRequestDTO request) {
        DashboardTrendDataListResponseDTO response = null;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    response = dashboardService.reorderDashboardTrendDataForUser(request);
                    return response;
                } else if (request == null) {
                    response = new DashboardTrendDataListResponseDTO();
                    response.setMessage("No request information received.");
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new DashboardTrendDataListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/getColumnList", method = RequestMethod.PUT)
    public @ResponseBody ColumnListResponseDTO getColumnList(@RequestBody DashboardQueryDTO request) {
        ColumnListResponseDTO response =  new ColumnListResponseDTO();
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    response.setTrendDataList(dashboardService.getQueryFields(request.getDrillDownTable()));
                } else if (request == null) {
                    response.setMessage("No request information received.");
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/refreshTrendData", method = RequestMethod.PUT)
    public @ResponseBody DashboardTrendDataListResponseDTO refreshTrendDataforDataset(@RequestBody RefreshDataRequestDTO request) {
        DashboardTrendDataListResponseDTO response =  new DashboardTrendDataListResponseDTO();
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    response.setTrendDataList(dashboardService.refreshDashboardUserTrendDataForDataset(request));
                } else if (request == null) {
                    response.setMessage("No request information received.");
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dashboard/testDefinedQuery", method = RequestMethod.PUT)
    public @ResponseBody TestQueryResponseDTO testDefinedQuery(@RequestBody GDashboardConfigWebQuery request) {
        TestQueryResponseDTO response = new TestQueryResponseDTO();;
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                response = dashboardService.testDefinedQuery(request);
                return response;
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response.setMessage(PropertyUtil.getString("SQL_ERROR").replace("%s%", e.getMessage()));
        }
        return response;
    }

    @RequestMapping(value = "dashboard/getDefaultDashboardEmailTemplate", method = RequestMethod.PUT)
    public @ResponseBody
    DefaultDashboardNotificationTemplateDTO getDefaultDashboardEmailTemplate(@RequestBody BaseRequestDTO request) {
        DefaultDashboardNotificationTemplateDTO response = new DefaultDashboardNotificationTemplateDTO();
        try{
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                response = dashboardService.getDefaultDashboardEmailTemplate(request);
                return response;
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response.setMessage(PropertyUtil.getString("SQL_ERROR").replace("%s%", e.getMessage()));
        }
        return response;
    }

    @RequestMapping(value = "dashboard/saveChartOrdersInGDashboardUserWeb", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO saveChartOrdersInGDashboardUserWeb(@RequestBody SaveChartOrdersInGDashboardUserWebRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (request != null && request.validate()) {
                    dashboardService.saveChartOrdersInGDashboardUserWeb(request);
                }
//            }else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
