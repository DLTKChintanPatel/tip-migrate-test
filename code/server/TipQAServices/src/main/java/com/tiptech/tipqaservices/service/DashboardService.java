// LINT_TAG 46A02211F8A4F97290AC037C317B1030339CD73D6842782B3E034F93BD0CB9C6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.beust.jcommander.internal.Lists;
import com.beust.jcommander.internal.Maps;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardApprovalGroupUsersDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardAssignedUsersDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardChartDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardConfigWebDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierCommunicationDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceBlendDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardUserWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWorkOrderCallBoard;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QJoin;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChartDTO;
import com.tiptech.tipqadatamodel.dto.DashboardActionCountDTO;
import com.tiptech.tipqadatamodel.dto.DashboardApprGrpCountDTO;
import com.tiptech.tipqadatamodel.dto.DashboardCallBoardCountDTO;
import com.tiptech.tipqadatamodel.dto.DashboardDrillDownDTO;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import com.tiptech.tipqadatamodel.dto.DashboardResponseDTO;
import com.tiptech.tipqadatamodel.dto.DashboardTrendDataDTO;
import com.tiptech.tipqadatamodel.dto.FieldOperatorDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.QFieldWithDBInfo;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SaveChartOrdersInGDashboardUserWebRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.SqlValidationResult;
import com.tiptech.tipqadatamodel.dto.TestQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TestQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import com.tiptech.tipqadatamodel.util.DrillDownData;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.GDashboardConfigWebQuery;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.QueryCriteria;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.DashBoardSummaryDTO;
import com.tiptech.tipqaservices.dto.DashboardCountRequestDTO;
import com.tiptech.tipqaservices.dto.DashboardCountResponseDTO;
import com.tiptech.tipqaservices.dto.DashboardSummaryBySupplierDTO;
import com.tiptech.tipqaservices.dto.DashboardTrendDataListResponseDTO;
import com.tiptech.tipqaservices.dto.DashboardUserTrendDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.DashboardUserTrendInsertRequestDTO;
import com.tiptech.tipqaservices.dto.DefaultDashboardNotificationTemplateDTO;
import com.tiptech.tipqaservices.dto.GDashboardConfigListForCreateResponseDTO;
import com.tiptech.tipqaservices.dto.RefreshDataRequestDTO;
import com.tiptech.tipqaservices.dto.ReorderDashboardTrendRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierDashboardReponseDTO;
import com.tiptech.tipqaservices.dto.SupplierDashboardRequestDTO;
import jakarta.persistence.Tuple;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.time.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.NonUniqueResultException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.Clob;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.service.QueryService.logger;
import static java.util.Objects.isNull;
import com.tiptech.tipqadatamodel.util.SqlSecurityUtil;

/**
 *
 * @author prashant
 */
@Service(value = "DashboardService")
@Scope("singleton")
public class DashboardService {

    final static Logger LOGGER = LogManager.getLogger(DashboardService.class);

    @Autowired
    private AccessControlDAO accessControlDAO;
    
    @Autowired
    GUserSettingsDAO gUserSettingsDAO;
    
    @Autowired
    private GDashboardAssignedUsersDAO gDashboardAssignedUsersDAO;

    @Autowired
    private GDashboardApprovalGroupUsersDAO gDashboardApprovalGroupUsersDAO;

    @Autowired
    GDashboardUserWebDAO gDashboardUserWebDAO;

    @Autowired
    GDashboardConfigWebDAO gDashboardConfigWebDAO;

    @Autowired
    GDashboardChartDAO gDashboardChartDAO;

    @Autowired
    QueryDAO queryDAO;
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    SchedulerService schedulerService;
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    SupplierPerformanceBlendDAO supplierPerformanceBlendDAO;

//    @Autowired
//    DashboardDAO dashboardDAO;

    @Autowired
    UtilDAO utilDao;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ManufacturingPlanService manufacturingPlanService;
    
    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;

    @Autowired
    private NonconformanceListService nonconformanceListService;

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @Autowired
    private CorrectiveActionService correctiveActionService;

    @Autowired
    IPInspectionListingService inspectionListingService;

    @Autowired
    private AuditService auditService;

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    SupplierCommunicationDAO supplierCommunicationDao;
    
    @Autowired
    SupplierDAO supplierDAO;

    @Autowired
    BusinessUnitDAO businessUnitDao;

    @Autowired
    GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    @Autowired
    private OperationDAO operationDAO;

    public List<DashboardResponseDTO> getQueries(String loginId, String businessUnit) throws SQLException {
        return gDashboardConfigWebDAO.getQueries()
                .parallelStream()
                .map(query -> generateResponseDTO(query))
                .collect(Collectors.toList());
    }

    /**
     * Deactivates the GDashboardConfigWebQuery in G_Dashboard_CONFIG_WEB table
 Removes entry of the item from G_DASHBOARD_USER_WEB table
     */
    //TODO Need to determine the expected response in case of success/failure
    public boolean deleteQuery(long queryId) {
        long itemId = gDashboardConfigWebDAO.deactivateDashboardWebQuery(queryId);
        List<GDashboardUserWeb> userWebRecords = gDashboardUserWebDAO.getGDashboardUserWebByItemId(queryId);
        for (GDashboardUserWeb userWebRecord : userWebRecords) {
            ReorderDashboardTrendRequestDTO reorderDashboardTrendRequest = new ReorderDashboardTrendRequestDTO();
            reorderDashboardTrendRequest.setToIndex(0);
            reorderDashboardTrendRequest.setFromIndex((int) userWebRecord.getDisplayOrder());
            reorderDashboardTrendRequest.setLoginId(userWebRecord.getLoginid());
            reorderDashboardTrendDataForUser(reorderDashboardTrendRequest);
        }
        return itemId > 0;
    }

    public List<DashboardResponseDTO> listAllcharts() {
        return gDashboardChartDAO.getCharts(true).stream().map(chart -> generateResponseDTO(chart)).collect(Collectors.toList());
    }

    public List<DashboardResponseDTO> getCharts(String loginId, boolean getSupplierCharts, boolean getInternalCharts) {
        List<GDashboardConfigWeb> queries = gDashboardConfigWebDAO.getQueries();
        return gDashboardChartDAO.getCharts(true)
                .stream()
                .filter(chart -> queries.stream().anyMatch(query -> (chart.getQueryId() != null && query.getItemId() == chart.getQueryId())))
                .map(chart -> generateResponseDTO(chart)).collect(Collectors.toList());
    }

    public List<ChartDTO> getDashboardPreferences (String userType) {
        List<ChartDTO> response = Lists.newArrayList();
        ChartDTO chartInfo = new ChartDTO();
        chartInfo.setUserType(userType);

        if ("INTERNAL".equals(userType)) {
            chartInfo.setPrefDetails(
                    gDashboardChartDAO.getInternalCharts(userInfo.getLoginId())
                            .stream()
                            .map(chart -> generateResponseDTO(chart))
                            .collect(Collectors.toList()));
            response.add(chartInfo);
        }

        if ("SUPPLIER".equals(userType)) {
            chartInfo.setPrefDetails(
                    gDashboardChartDAO.getSupplierCharts()
                            .stream()
                            .map(chart -> generateResponseDTO(chart))
                            .collect(Collectors.toList()));
            response.add(chartInfo);
        }

        return response;
    }


    public void assignChartToDashboard(String loginId, DashboardQueryDTO request) {

        GDashboardChart chart = gDashboardChartDAO.getChart(request.getChartId());

        if (request.getUserType().equalsIgnoreCase("INTERNAL")) {
            chart.setInternalDashboard("T");
        }

        if (request.getUserType().equals("SUPPLIER")) {
            chart.setSupplierDashboard("T");
        }

        chart.setDateModified(utilDao.getCurrentUTCDate());
        chart.setWhoModified(loginId);
        chart.setrStatus("A");

        gDashboardChartDAO.assignChart(chart);
    }

    public boolean addChartToDashboard(String loginId, String businessUnit, DashboardQueryDTO request) {
        Long result = 0L;
        if ("INTERNAL".equalsIgnoreCase(request.getUserType())) {
            GDashboardUserWeb userChart = new GDashboardUserWeb();
            userChart.setItemId(request.getChartId());
            userChart.setLoginid(loginId);
            userChart.setBusinessUnit(businessUnit);
            userChart.setEmailOnAlertHigh("F");
            userChart.setEmailOnAlertLow("F");
            userChart.setEmailSent("F");
            try {
               result = gDashboardChartDAO.addChartMapping(userChart);
            } catch (Exception e) {
                LOGGER.error("ërror saving", e);
            }
        }
        return result > 0;
    }

    public boolean removeChartFromDashboard(String loginId, DashboardQueryDTO request){
        return gDashboardChartDAO.removeFromUserChart(userInfo.getLoginId(), request.getChartId());
    }

    public List<Map<String, Object>> formatChartData(List<GDashboardValueWeb> values) {
        List<Map<String, Object>> response = Lists.newArrayList();
        for (GDashboardValueWeb value : values) {
            Map<String, Object> dataPoint = new HashMap<>();
            dataPoint.put("xAxisField", value.getValue());
            dataPoint.put("Time", value.getSnapshotDatetime().toString());
            dataPoint.put("key", value.getgDashboardValueWebPk());
            response.add(dataPoint);
        }
        //Limit the datapoints upto 12. Remove below line if we need to show all data in charts
        List<Map<String, Object>> visibleDatapoints = response.subList(Math.max(response.size() - 12, 0), response.size());
        return visibleDatapoints;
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

    public List<GDashboardValueWeb> loadChartValues(long itemId, Clob chart) {
        // Read bean from database based on itemId and possibly chart id
        List<GDashboardValueWeb> gDashboardValueWebList = null;

        String yAxisField = null;
        if (chart != null) {
            try {
                String clob = chart.getSubString(1, (int) chart.length());
                Map<String, Object> chartClob = new ObjectMapper().configure(JsonParser.Feature.ALLOW_UNQUOTED_FIELD_NAMES, true).readValue(clob, Map.class);
                long fieldId = ((chartClob != null && chartClob.containsKey("yAxisField") &&  chartClob.get("yAxisField") !=null) ? Long.parseLong(chartClob.get("yAxisField").toString()): -1L);
                if(fieldId >= 0L) {
                    yAxisField = queryDAO.getFieldById(fieldId).getDbField();
                }
            } catch (Exception e) {
                LOGGER.error("Error parsing Chart clob", e);
            }
        }
        gDashboardValueWebList = gDashboardUserWebDAO.getgDashboardValueWeb(itemId, yAxisField);

        return gDashboardValueWebList;
    }


    private DashboardResponseDTO generateResponseDTO(GDashboardConfigWeb query) {
        DashboardResponseDTO response = new DashboardResponseDTO();
        response.setDescription(query.getDescription());
        response.setItemId(query.getItemId());
        response.setgDashboardConfigWebPk(query.getgDashboardConfigWebPk());
        response.setrStatus(query.getrStatus());
        response.setLastModified(String.valueOf(query.getDateModified()));
        response.setScheduleInterval(query.getScheduleInterval());
        response.setScheduleIntervalTime(query.getScheduleIntervalTime());
        response.setScheduleType(query.getScheduleType());
        response.setWhoModified(query.getWhoModified());
        response.setAggregateColumn(query.getAggregateColumn());
        response.setAggregateFunction(query.getAggregateFunction());
        response.setPointsToPlot(query.getPointsToPlot());
        response.setIsDefined(query.getIsDefined());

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

    public DashboardResponseDTO getChart(Long chartId) {
        GDashboardChart chart = gDashboardChartDAO.getChart(chartId);
        return generateResponseDTO(chart);
    }

    private DashboardResponseDTO generateResponseDTO(GDashboardChart chart) {
        DashboardResponseDTO response = new DashboardResponseDTO();
        GDashboardConfigWeb gDashboardConfigWeb = gDashboardConfigWebDAO.getDashboardQuery(chart.getQueryId());
        List<GDashboardUserWeb> gDashboardUserWebs = gDashboardUserWebDAO.getGDashboardUserWebForUserByItemId(userInfo.getLoginId(), chart.getgDashboardChartPK());
        response.setChartId(chart.getgDashboardChartPK());
        response.setgDashboardChartPK(chart.getgDashboardChartPK());
        response.setrStatus(chart.getrStatus());
        response.setChartName(chart.getChartName());
        response.setItemId(chart.getQueryId());
        response.setLastModified(chart.getDateModified().toString());
        response.setxAxisLabel(chart.getxLabel());
        response.setWhoModified(chart.getWhoModified());
        response.setChartPointsToPlot(chart.getPointsToPlot());
        if(gDashboardConfigWeb != null) {
            response.setQueryName(gDashboardConfigWeb.getDescription());
            response.setAlarmHigh(gDashboardConfigWeb.getAlarmHigh());
            response.setAlertHigh(gDashboardConfigWeb.getAlertHigh());
            response.setAlarmLow(gDashboardConfigWeb.getAlarmLow());
            response.setAlertLow(gDashboardConfigWeb.getAlertLow());
        }
        if(gDashboardUserWebs != null && gDashboardUserWebs.size() > 0) {
            response.setChartOrder(gDashboardUserWebs.get(0).getChartOrder());
        }

        try {
            String chartClob = chart.getChart().getSubString(1, (int)chart.getChart().length());
            Map<String, Object> chartData = new ObjectMapper().readValue(chartClob, Map.class);
            String chartType = ((chartData != null && chartData.containsKey("chartType")) ? chartData.get("chartType").toString(): "");
            response.setChartType(chartType);
            int yAxisField = ((chartData != null && chartData.containsKey("yAxisField") &&  chartData.get("yAxisField") !=null) ? (int)chartData.get("yAxisField"): -1);
            response.setyAxisField(yAxisField);
            if (response.getyAxisField() > 0) {
                response.setyAxisLabel(queryDAO.getFieldById(Long.valueOf(response.getyAxisField())).getDisplayKey() != null ? queryDAO.getFieldById(Long.valueOf(response.getyAxisField())).getDisplayKey()
                        : chart.getyLabel());
            } else {
                response.setyAxisLabel(chart.getyLabel());
            }
        } catch (Exception e) {
            LOGGER.error("Error parsing chart clob ", e);
        }
        return response;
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

    public DashboardResponseDTO getQuery(long dashboardConfigWebPk) throws IOException, SQLException {
        return gDashboardConfigWebDAO.getQueryWithNotificationTemplate(dashboardConfigWebPk);
    }

    public boolean saveQuery(String loginId, String businessUnit, String masterBusinessUnit, DashboardQueryDTO query) {
        return (gDashboardConfigWebDAO.saveQuery(loginId, query) > 0);
    }

    public boolean updateQuery(DashboardQueryDTO query, long getgDashboardConfigWebPk, String BU, String MBU) {
        return gDashboardConfigWebDAO.updateUserQuery(query, userInfo.getLoginId(), getgDashboardConfigWebPk);
    }

    public boolean disableChart(Long chartId) {
        return gDashboardChartDAO.disableChart(chartId);
    }

    public boolean saveChart(DashboardQueryDTO request) {
        return gDashboardChartDAO.saveChart(request, userInfo.getLoginId());
    }
    
    public DashboardDrillDownDTO getDrillDownData(Long gDashboardConfigWebPK){
        GDashboardValueWeb record = gDashboardConfigWebDAO.getChartValue(gDashboardConfigWebPK);
        DashboardDrillDownDTO response = new DashboardDrillDownDTO();
        try {
            String clob = record.getDrilldownValue().getSubString(1, (int)record.getDrilldownValue().length());
            LOGGER.info("Clob : " + clob);
            ObjectMapper mapper = new ObjectMapper();
            mapper.configure(DeserializationFeature.ACCEPT_SINGLE_VALUE_AS_ARRAY, true);
            DrillDownData drillDownDataInfo = mapper.readerFor(DrillDownData.class).readValue(clob);
            List<Map<String, Object>> entries = Lists.newArrayList();
            List<List<Object>> data = drillDownDataInfo.getValues();
            
            //Build map to get field name by id
            LinkedHashMap<String, String> columNames = new LinkedHashMap<>();
            Map<String, String> dataTypes = Maps.newHashMap();
            for(int i = 0; i< drillDownDataInfo.getColumnList().size(); i++ ){
                QField fieldObj = queryDAO.getFieldById(Long.parseLong(drillDownDataInfo.getColumnList().get(i)));
                columNames.put(String.valueOf(fieldObj.getId()) , fieldObj.getDisplayKey());
                dataTypes.put(fieldObj.getDisplayKey(), fieldObj.getqOpGroupName());
            }
            List<String> displayKeys = new ArrayList<>();
            for(List<Object> entry : data) {
                Map<String, Object> dataMap = Maps.newHashMap();
                for(int j = 0; j< drillDownDataInfo.getColumnList().size(); j++ ){
                    dataMap.put(columNames.get(drillDownDataInfo.getColumnList().get(j)), entry.get(j));
                }
                entries.add(dataMap);
                //This is workaround to display right column name with it's values
                if(displayKeys.isEmpty()){
                    for (Map.Entry<String, Object> row : dataMap.entrySet()) {
                        displayKeys.add(row.getKey());
                    }
                }
            }
            
            GDashboardConfigWeb gDashboardConfigWeb = gDashboardConfigWebDAO.getDashboardQuery(record.getItemId());
            Clob queryClob = gDashboardConfigWeb.getQuery();
            String query = queryClob.getSubString(1, (int) queryClob.length());
            response.setQueryData(query);
            response.setData(entries);
            response.setHeaders(new ArrayList<>(columNames.values()));
            response.setDisplayKeys(drillDownDataInfo.getColumnList());
            response.setDataTypes(dataTypes);
        } catch (Exception e) {
            LOGGER.error("Error parsing chart clob ", e);
        }
        return response;
    }

    public QueryOptionsDTO processQuery(GDashboardConfigWebQuery q) {
        List<String> joins = new ArrayList();
        List<String> criteria = new ArrayList();
        Map<String,List> variables = new HashMap<>();
        Map<String,Date> dates = new HashMap<>();
        List<QuerySpecificDTO> specialRequests = new ArrayList<>();

        int varCnt = 0;
        Set<String> tj = new HashSet();

        Date today = DateUtils.truncate(utilDao.getCurrentUTCDate(), Calendar.DAY_OF_MONTH);

        try {
            for ( QueryCriteria crit : q.getConditions() ) {
                logger.debug("process.columnValue: " + crit.getColumnValue());
                QField field = queryDAO.getFieldById(new Long(crit.getColumnValue()));
                String colName = field.getDbField();
                QOperation op = queryDAO.getOpById(crit.getOperationValue());
                String template = op.getTemplate();
                String opGroup = op.getqOpGroupName();
                List value = null;
                SelectDTO customSelect = new SelectDTO();

                if ( op.getId().contains("-") ) {
                    Set<String> opNeeded = new HashSet<>();
                    opNeeded.add(opGroup);
                    List<QOperation> opList = queryDAO.getQueryOps(opNeeded);
                    for ( QOperation qop : opList ) {
                        if ( qop.getId().equals(op.getId()) ) {
                            value = new ArrayList<String>();
                            value.add(qop.getDisplayKey());
                            break;
                        }
                    }
                } else {
                    value = crit.getCriteriaValue();
                }

                //For checkbox datasegment false check includes both false and null
                if("tfOnly".equals(opGroup) && "E".equals(value.get(0))) {
                    String eitherCheck = template.replace("snip", "snip2");
                    String additionalCheckForDataSegment = template.replace("=", "is");
                    additionalCheckForDataSegment = additionalCheckForDataSegment.replace("'snip'", "NULL");
                    template +=  " OR " + additionalCheckForDataSegment;
                    template += " OR " + eitherCheck;
                }

                if(colName.contains("SHAND_")){
                    QuerySpecificDTO specialQuery = new QuerySpecificDTO();
                    specialQuery.setRelation("AND");
                    specialQuery.setFirst(false);
                    specialQuery.setOp(op);
                    specialQuery.setValues(value);
                    specialQuery.setName(colName);
                    specialRequests.add(specialQuery);
                    criteria.add(colName);
                    continue;
                }

                // add join if needed
                String[] parts = colName.split("[.]");
                List<QJoin> jlist = queryDAO.getJoin(q.getQueryType(), parts[0]);
                if(!jlist.isEmpty()) {
                    for(QJoin join : jlist) {
                        String jtext = join.getJoinText();
                        if(field.getId() >= 100000) {
                            varCnt++;
                            String tName = "CTAB" + Integer.toString(varCnt);
                            jtext = queryService.getCustomJoinText(jtext,tName,varCnt,parts);
                            if(jtext.contains(tName)) {
                                customSelect.setDbField(tName + "." + parts[1]);
                                customSelect.setSelectAs(tName + "_" + parts[1]);
                            }
                        }
                        tj.add(jtext);
                    }
                }

                // add variables
                String key = null;
                if ("T".equals(op.getValueAllowed()) && "listtext".equals(op.getValueType())
                        || "choicemulti".equals(op.getValueType()) ) {
                    varCnt++;
                    key = "QB" + Integer.toString(varCnt);
                    variables.put(key, value);
                }

                // build criteria string
                StringBuilder newCrit = new StringBuilder(200);
                newCrit.append(" AND ");
                if (!StringHelper.isNullorEmpty(template)) {
                    if(customSelect.getDbField() == null){
                        if (colName != null) {
                            template = template.replace("col", colName);
                        }

                    }else{
                        if (customSelect.getDbField() != null) {
                            template = template.replace("col", customSelect.getDbField());
                        }
                    }
                }

                String temp = "";
                String temp2 = "";
                
                if ( value != null && value.size() > 0 ) {
                    if ( key != null ) {
                        temp = ":" + key;
                    } else {
                        switch ( opGroup ) {
                            case "text":
                                temp = ((String) value.get(0)).replace("'", "''");
                                break;
                            case "number":
                                temp = value.get(0).toString();
                                if ( value.size() > 1 ) {
                                    temp2 = value.get(1).toString();
                                }
                                break;
                            case "date":
                                varCnt++;
                                List<String> dateres = queryService.processDate(dates, op, value, today, "QB"+varCnt, 1);
                                switch(dateres.size()) {
                                    case 2:
                                        temp2 = dateres.get(1);
                                    case 1:
                                        temp = dateres.get(0);
                                    default:
                                        break;
                                }
                                break;
                            case "tfOnly":
                                if("E".equals((String)value.get(0))) {
                                    temp = "T".replace("'", "''");
                                    temp2 = "F".replace("'", "''");
                                } else {
                                    temp = ((String)value.get(0)).replace("'", "''");
                                }
                                break;
                            default:
                                temp = ((String) value.get(0));
                                if(!"choicemulti".equals(op.getValueType())) {
                                    temp = ((String) value.get(0)).replace("'", "''");
                                }
                                break;
                        } // end of switch on opGroup
                    }
                    if (template != null) {
                        if (temp2 != null) {
                            template = template.replace("snip2", temp2);
                        }
                        if (temp != null) {
                            template = template.replace("snip", temp);
                        }
                    }
                }
                newCrit.append(template);
                newCrit.append(" ");
                criteria.add(newCrit.toString());

            }
        }
        catch(Exception e) {
            //
            logger.error("QueryService.processQuery", e);
        }
        for ( String temp : tj ) {
            joins.add(temp);
        }

        QueryOptionsDTO result = new QueryOptionsDTO(joins, criteria, variables, dates);
        result.setSpecialRequests(specialRequests);
        return result;
    }
    
    public SupplierDashboardReponseDTO getDashboardSummary(SupplierDashboardRequestDTO request) throws Exception {
        
        SupplierDashboardReponseDTO response = new SupplierDashboardReponseDTO();
        
        //Prepare data for getting rating data from db
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.MONTH, -1);    //Set calender to one month back
        int startMonth = cal.get(Calendar.MONTH);
        int startYear  = cal.get(Calendar.YEAR);
        startMonth = startMonth + 2;  //Calendar.MONTH is 1 less from current so add 1. getSupplierRatesForBlendRating sql query doesn't return current result if startMonth = ratingMonth so add another 1. So add total 2.
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        SrVendorLetter letterSetupDef = supplierCommunicationDao.getLetterSetupPortalDefaultRecord(businessUnitList);
        long targetMonthsDeliveryChart = isNull(letterSetupDef) ? 0 : letterSetupDef.getPeriodsDelvryChart();
        long targetMonthsQualityChart = isNull(letterSetupDef) ? 0 : letterSetupDef.getPeriodsQualityChart();
        Date activityDateLimitDeliveryChart = com.tiptech.tipqadatamodel.util.DateUtils.truncate(com.tiptech.tipqadatamodel.util.DateUtils.addOrSubtractMonths(com.tiptech.tipqadatamodel.util.DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsDeliveryChart));
        Date activityDateLimitQualityChart = com.tiptech.tipqadatamodel.util.DateUtils.truncate(com.tiptech.tipqadatamodel.util.DateUtils.addOrSubtractMonths(com.tiptech.tipqadatamodel.util.DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsQualityChart));
        //endYear and endMonth are in the past
        int endYearDeliveryChart = com.tiptech.tipqadatamodel.util.DateUtils.getYearFromDate(activityDateLimitDeliveryChart);
        int endMonthDeliveryChart = com.tiptech.tipqadatamodel.util.DateUtils.getMonthFromDate(activityDateLimitDeliveryChart);
        int endYearQualityChart = com.tiptech.tipqadatamodel.util.DateUtils.getYearFromDate(activityDateLimitQualityChart);
        int endMonthQualityChart = com.tiptech.tipqadatamodel.util.DateUtils.getMonthFromDate(activityDateLimitQualityChart);
        int endYear;
        int endMonth;
        if (endYearDeliveryChart == endYearQualityChart) {
            endYear = endYearDeliveryChart;
            endMonth = Math.min(endMonthDeliveryChart, endMonthQualityChart);
        } else if (endYearDeliveryChart > endYearQualityChart) {
            endYear = endYearQualityChart;
            endMonth = endMonthQualityChart;
        } else {
            endYear = endYearDeliveryChart;
            endMonth = endMonthDeliveryChart;
        }
        response.setEndYearDeliveryChart(endYearDeliveryChart);
        response.setEndMonthDeliveryChart(endMonthDeliveryChart);
        response.setEndYearQualityChart(endYearQualityChart);
        response.setEndMonthQualityChart(endMonthQualityChart);
        response.setShowDeliveryChart(isNull(letterSetupDef) ? "F" : letterSetupDef.getShowDelvryChart());
        response.setShowQualityChart(isNull(letterSetupDef) ? "F" : letterSetupDef.getShowQualityChart());
        boolean bySiteCode = (request.isActivateSupplierBySiteCode());
            
        //Get all supplier sitecode code combination
        Map<String, Set<String>> suppliers = userInfo.getSiteCodesBySupplierNum();
        List<GVendor> suppliersInfo = supplierDAO.getSuppliersWithSupNumber(userInfo.getSuppliers(), businessUnitList);
        Map<String, GVendor> suppliersMap = suppliersInfo.stream().collect(Collectors.toMap(GVendor::getVNumber, Function.identity()));
        List<DashboardSummaryBySupplierDTO> ratingSummary = new ArrayList<>();
        long chartId = 0;
        for (Map.Entry<String, Set<String>> supplierEntry : suppliers.entrySet()) {
            String supplierNum = supplierEntry.getKey();
            String supplierName = suppliersMap.get(supplierNum).getVName();
            Set<String> siteCodes = supplierEntry.getValue();
            
            //For each supplier, fill DashboardSummaryBySupplierDTO
            //create list of DashboardSummaryBySupplierDTO
            //For each DashboardSummaryBySupplierDTO, get quality and delivery performance rating
            if(!bySiteCode){
                DashboardSummaryBySupplierDTO ratingSummaryBySupplier = new DashboardSummaryBySupplierDTO();
                ratingSummaryBySupplier.setSupplier(supplierNum);
                ratingSummaryBySupplier.setSupplierName(supplierName);
                ratingSummaryBySupplier.setBusinessUnit(request.getBusinessUnit());
                ratingSummaryBySupplier.setChartId(chartId++);
                List<DashBoardSummaryDTO> ratingForEachSupplier = getRowForSupplierSite(request.getBusinessUnit(), supplierNum, null, startYear, startMonth, endYear, endMonth, bySiteCode);
                ratingSummaryBySupplier.setQualDelSummary(ratingForEachSupplier);
                ratingSummary.add(ratingSummaryBySupplier);
            }else if(bySiteCode && !siteCodes.isEmpty()){
                for (String siteCode : siteCodes) {
                    DashboardSummaryBySupplierDTO ratingSummaryBySupplier = new DashboardSummaryBySupplierDTO();
                    ratingSummaryBySupplier.setSupplier(supplierNum);
                    ratingSummaryBySupplier.setSupplierName(supplierName);
                    ratingSummaryBySupplier.setSiteCode(siteCode);
                    ratingSummaryBySupplier.setChartId(chartId++);
                    ratingSummaryBySupplier.setBusinessUnit(request.getBusinessUnit());
                    List<DashBoardSummaryDTO> ratingForEachSupplier = getRowForSupplierSite(request.getBusinessUnit(), supplierNum, siteCode, startYear, startMonth, endYear, endMonth, bySiteCode);
                    ratingSummaryBySupplier.setQualDelSummary(ratingForEachSupplier);
                    ratingSummary.add(ratingSummaryBySupplier);
                }
            }
            response.setRatingSummary(ratingSummary);   
        }
        return response;
    }
    
    private List<DashBoardSummaryDTO> getRowForSupplierSite(String businessUnit,String supplierNum, String siteCode, int startYear, int startMonth, int endYear, int endMonth, boolean bySiteCode) throws Exception {
        String label;
        List<SupplierRating> rateList = supplierPerformanceBlendDAO.getSupplierRatesForBlendRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, 
            businessUnit, 
            supplierNum, 
            siteCode,
            startYear, 
            startMonth,
            endYear, 
            endMonth, 
            null, //part number not needed  
            null, //commodity not needed
            bySiteCode,
            null);
        List<DashBoardSummaryDTO> ratingForEachSupplier = new ArrayList<>();
        for(SupplierRating rate : rateList) {
            DashBoardSummaryDTO dto = new DashBoardSummaryDTO();
//                    qtyTotal = rate.getPiecesTotal().longValue();
//                    activity = rate.getRiActivity();
            label = constructLabel(rate.getRatingMonth(), rate.getRatingYear());
            dto.setLabel(label);
            dto.setDeliveryRating(rate.getRiDelivery());
            dto.setQualityRating(rate.getRiQuality());
            ratingForEachSupplier.add(dto);
        }
        //Limit the datapoints upto 12. Remove below lines if we need to show all data in charts
        List<DashBoardSummaryDTO> visibleDatapoints = new ArrayList<>();
        HashMap<String, Boolean> map = new HashMap();
        for(DashBoardSummaryDTO ratingForSupplier: ratingForEachSupplier) {
            if(!map.containsKey(ratingForSupplier.getLabel())) {
                map.put(ratingForSupplier.getLabel(), true);
                visibleDatapoints.add(ratingForSupplier);
            }
        }
        return visibleDatapoints;
    }
    
    private String constructLabel(long month, long year) throws Exception {
        String label = Long.toString(month) + "-" + Long.toString(year);

        Date date = new SimpleDateFormat("MM-yyyy").parse(label);
        label = new SimpleDateFormat("MMM-yy").format(date);

        return label;
    }
    
    private DashboardActionCountDTO getDACDTO(String bu, String log, List<DashboardActionCountDTO> resList) {
        DashboardActionCountDTO dto = null;
        for (DashboardActionCountDTO item : resList) {
            if(item.getBusinessUnit().equals(bu) && item.getLoginid().equals(log)) {
                dto = item;
                break;
            }
        }
        if (dto == null) {
            dto = new DashboardActionCountDTO();
            dto.setBusinessUnit(bu);
            dto.setLoginid(log);
            resList.add(dto);
        }
        return dto;
    }

    private DashboardApprGrpCountDTO getDashboardApprGrpCountDTOForActionItem(String bu, String approvalGroup, List<DashboardApprGrpCountDTO> resList) {
        DashboardApprGrpCountDTO dashboardApprGrpCountDTO = null;
        if (!resList.isEmpty()) {
            dashboardApprGrpCountDTO = resList.stream().filter(dto ->
                    bu.equals(dto.getBusinessUnit()) && approvalGroup.equals(dto.getApprovalGroup())).findAny().orElse(null);
        }
        if (dashboardApprGrpCountDTO == null) {
            dashboardApprGrpCountDTO = new DashboardApprGrpCountDTO();
            dashboardApprGrpCountDTO.setBusinessUnit(bu);
            dashboardApprGrpCountDTO.setApprovalGroup(approvalGroup);
            resList.add(dashboardApprGrpCountDTO);
        }
        return dashboardApprGrpCountDTO;
    }

    private DashboardApprGrpCountDTO getDashboardApprGrpDTOList(String bu, String apprGroup, List<DashboardApprGrpCountDTO> resList) {
        DashboardApprGrpCountDTO dto = null;
        for (DashboardApprGrpCountDTO item : resList) {
            if(item.getBusinessUnit().equals(bu) && item.getApprovalGroup().equals(apprGroup)) {
                dto = item;
                break;
            }
        }
        if (dto == null) {
            dto = new DashboardApprGrpCountDTO();
            dto.setBusinessUnit(bu);
            dto.setApprovalGroup(apprGroup);
            resList.add(dto);
        }
        return dto;
    }
    
    private String getUsersFullName(String log, List<AcIds> users) {
        for(AcIds user : users) {
            if(user.getLoginid().equals(log)) {
                List<String> slist = new ArrayList<>();
                if(StringUtils.isNotEmpty(user.getFirstname())) {
                    slist.add(user.getFirstname());
                }
                if(StringUtils.isNotEmpty(user.getLastname())) {
                    slist.add(user.getLastname());
                }
                return StringHelper.getConcatenatedString(slist, " ");
            }
        }
        return "";
    }
    @Transactional
    public DashboardCountResponseDTO getActionCountsForApprovalGroup(DashboardCountRequestDTO req) {
        DashboardCountResponseDTO response = new DashboardCountResponseDTO();

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypesToView = allowDenyMap.get("NCTypesView");
        List<String> caTypesToView = allowDenyMap.get("CATypesView");
        List<String> chTypesToView = allowDenyMap.get("CHTypesView");
        List<String> dmTypesToView = allowDenyMap.get("DMTypesView");
        List<String> amTypesToView = allowDenyMap.get("AMTypesView");
        List<String> apqTypesToView = allowDenyMap.get("APQTypesView");
        List<String> rskTypesToView = allowDenyMap.get("RSKTypesView");
        List<String> fmeTypesToView = allowDenyMap.get("FMETypesView");
        List<String> cmTypesToView = allowDenyMap.get("CMTypesView");

        Session session = sessionFactory.getCurrentSession();

        List<String> logins = new ArrayList<>();
        logins.add(req.getLoginid());
        String businessUnit = req.getBusinessUnit();
        AcIdsBum user = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(session, req.getLoginid(), businessUnit);

        List<DashboardApprGrpCountDTO> result = new ArrayList<>();

        Map<String,Map<String,Integer>> mapMap;
        Map<String,Integer> userMap;

        List<String> allowedApprovalGroupsList = null;
        List<String> matchedApprovalGrpWithLoginId = null;
        List<String> matchedApprovalGrpWithLoginIdForSfe = null;
        Map<String, Set<String>> combinedApprovalGroupsModuleMap = null;
        if(user != null) {
            GBusinessUnit businessUnitObj = businessUnitDao.getGBusinessUnit(req.getBusinessUnit(), session);
            allowedApprovalGroupsList = manufacturingPlanService.getApprovalGroupsBySecurityGroup(user.getLoginid(), user.getBusinessUnit(), true);
            matchedApprovalGrpWithLoginId = manufacturingPlanDAO.getMatchingApprovalGrpListByLoginIdThroughSupplierRelation(user.getLoginid(), user.getBusinessUnit(), "T".equals(businessUnitObj.getActivateSupplierBySiteCode()));
            matchedApprovalGrpWithLoginIdForSfe = gApprGroupsToLoginRelDAO.getApprovalGrpListByLoginIdFromApprovalGrpRel(user.getLoginid(), user.getBusinessUnit());
            Set<String> combinedApprovalGroup = new HashSet<>();
            combinedApprovalGroup.addAll(matchedApprovalGrpWithLoginId);
            combinedApprovalGroup.addAll(allowedApprovalGroupsList);

            Set<String> approvalGroupsForCallBoard = new HashSet<>();
            approvalGroupsForCallBoard.addAll(allowedApprovalGroupsList);
            approvalGroupsForCallBoard.addAll(matchedApprovalGrpWithLoginIdForSfe);

            Set<String> approvalGroupsForSfeActionCount = new HashSet<>();
            approvalGroupsForSfeActionCount.addAll(combinedApprovalGroup);
            approvalGroupsForSfeActionCount.addAll(matchedApprovalGrpWithLoginIdForSfe);

            List<String> businessUnitList = new ArrayList();
            businessUnitList.add(user.getBusinessUnit());

            combinedApprovalGroupsModuleMap = getCombinedApprovalGroupsModuleMap(user.getLoginid(), user.getBusinessUnit(), combinedApprovalGroup, allowedApprovalGroupsList, matchedApprovalGrpWithLoginIdForSfe);

            if(!combinedApprovalGroupsModuleMap.isEmpty()) {
                List<String> approvalGroupsForSfe = combinedApprovalGroupsModuleMap.get("SFE").stream().toList();

                List<Tuple> approvalListForPlan = manufacturingPlanDAO.getManufacturingPlanForDashBoard(approvalGroupsForSfe, user.getBusinessUnit());
                approvalListForPlan.forEach(tuple -> {
                    DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(user.getBusinessUnit(), tuple.get("approvalGroup", String.class), result);
                    dto.setManufacturingPlanCount(tuple.get("planCount", Number.class).intValue());
                });

                List<Tuple> approvalListForWorkOrder = manufacturingPlanDAO.getGPlanApprovalList(approvalGroupsForSfe, user.getBusinessUnit());
                approvalListForWorkOrder.forEach(tuple -> {
                    DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(user.getBusinessUnit(), tuple.get("approvalGroup", String.class), result);
                    dto.setWorkOrderCount(tuple.get("woCount", Number.class).intValue());
                });

                if(combinedApprovalGroupsModuleMap.get("NC") != null && combinedApprovalGroupsModuleMap.get("NC").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupNCCounts(session, combinedApprovalGroupsModuleMap.get("NC").stream().toList(), user.getBusinessUnit(), ncTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setNcApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupNCAssignedCounts(session, combinedApprovalGroupsModuleMap.get("NC").stream().toList(), user.getBusinessUnit(), ncTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setNcAssignedCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupNcTaskCounts(session, combinedApprovalGroupsModuleMap.get("NC").stream().toList(), user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setNcTaskCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("CA") != null && combinedApprovalGroupsModuleMap.get("CA").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupCaCounts(session, combinedApprovalGroupsModuleMap.get("CA").stream().toList(), user.getBusinessUnit(), caTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setCaApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupCaAssignedCounts(session, combinedApprovalGroupsModuleMap.get("CA").stream().toList(), user.getBusinessUnit(), caTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setCaAssignedCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupCaTaskCounts(session, combinedApprovalGroupsModuleMap.get("CA").stream().toList(), user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setCaTaskCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("CH") != null && combinedApprovalGroupsModuleMap.get("CH").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupChCounts(session, combinedApprovalGroupsModuleMap.get("CH").stream().toList(), user.getBusinessUnit(), chTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setChApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupChAssignedCounts(session, combinedApprovalGroupsModuleMap.get("CH").stream().toList(), user.getBusinessUnit(), chTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setChAssignedCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("AM") != null && combinedApprovalGroupsModuleMap.get("AM").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupAmCounts(session, combinedApprovalGroupsModuleMap.get("AM").stream().toList(), user.getBusinessUnit(), amTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setAmCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("DM") != null && combinedApprovalGroupsModuleMap.get("DM").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupDmCounts(session, combinedApprovalGroupsModuleMap.get("DM").stream().toList(), user.getBusinessUnit(), dmTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setDmApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupDmAssignedCounts(session, combinedApprovalGroupsModuleMap.get("DM").stream().toList(), user.getBusinessUnit(), dmTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setDmAssignedCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupDMTaskCounts(session, combinedApprovalGroupsModuleMap.get("DM").stream().toList(), user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            // ...
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setDmTaskCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(allowedApprovalGroupsList != null && allowedApprovalGroupsList.size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupRiCriteriaCounts(session, logins, user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            String riApprovalGrp = riSetupDAO.getSiConfig(session, bu).getApprovalGroup();
                            int cnt = 0;
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                cnt += userMap.get(log);
                            }
                            if( allowedApprovalGroupsList.contains(riApprovalGrp) ) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, riApprovalGrp, result);
                                dto.setRiCriteriaCount(cnt);
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupRiCommCritCounts(session, logins, user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            String riApprovalGrp = riSetupDAO.getSiConfig(session, bu).getApprovalGroup();
                            int cnt = 0;
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                cnt += userMap.get(log);
                            }
                            if( allowedApprovalGroupsList.contains(riApprovalGrp) ) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, riApprovalGrp, result);
                                dto.setRiCommCritCount(cnt);
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupIpCriteriaCounts(session, logins, user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            String ipApprovalGrp = inspectionDAO.getIpSetup(session, user.getBusinessUnit()).getApprovalGroup();
                            int cnt = 0;
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                cnt += userMap.get(log);
                            }
                            if( allowedApprovalGroupsList.contains(ipApprovalGrp) ) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, ipApprovalGrp, result);
                                dto.setIpCriteriaCount(cnt);
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupIpCommCritCounts(session, logins, user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            String ipApprovalGrp = inspectionDAO.getIpSetup(session, user.getBusinessUnit()).getApprovalGroup();
                            int cnt = 0;
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                cnt += userMap.get(log);
                            }
                            if( allowedApprovalGroupsList.contains(ipApprovalGrp) ) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, ipApprovalGrp, result);
                                dto.setIpCommCritCount(cnt);
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("APQ") != null && combinedApprovalGroupsModuleMap.get("APQ").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupApqCounts(session, combinedApprovalGroupsModuleMap.get("APQ").stream().toList(), user.getBusinessUnit(), apqTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setApqApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupApqAssignedCounts(session, combinedApprovalGroupsModuleMap.get("APQ").stream().toList(), user.getBusinessUnit(), apqTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setApqAssignedCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupApqTaskCounts(session, combinedApprovalGroupsModuleMap.get("APQ").stream().toList(), user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setApqTaskCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("CM") != null && combinedApprovalGroupsModuleMap.get("CM").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupCmCounts(session, combinedApprovalGroupsModuleMap.get("CM").stream().toList(), user.getBusinessUnit(), cmTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setCmApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupCmAssignedCounts(session, combinedApprovalGroupsModuleMap.get("CM").stream().toList(), user.getBusinessUnit(), cmTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setCmAssignedCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupCmTaskCounts(session, combinedApprovalGroupsModuleMap.get("CM").stream().toList(), user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setCmTaskCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("FME") != null && combinedApprovalGroupsModuleMap.get("FME").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupFmeCounts(session, combinedApprovalGroupsModuleMap.get("FME").stream().toList(), user.getBusinessUnit(), fmeTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setFmeApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupFmeAssignedCounts(session, combinedApprovalGroupsModuleMap.get("FME").stream().toList(), user.getBusinessUnit(), fmeTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setFmeAssignedCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupFmeTaskCounts(session, combinedApprovalGroupsModuleMap.get("FME").stream().toList(), user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setFmeTaskCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupFmeCounts(session, combinedApprovalGroupsModuleMap.get("FME").stream().toList(), user.getBusinessUnit(), rskTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setFmeApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupFmeTaskCounts(session, combinedApprovalGroupsModuleMap.get("FME").stream().toList(), user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setFmeTaskCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("RSK") != null && combinedApprovalGroupsModuleMap.get("RSK").size() > 0) {
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupRskCounts(session, combinedApprovalGroupsModuleMap.get("RSK").stream().toList(), user.getBusinessUnit(), rskTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setRskApprCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupRskAssignedCounts(session, combinedApprovalGroupsModuleMap.get("RSK").stream().toList(), user.getBusinessUnit(), rskTypesToView);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setRskAssignedCount(userMap.get(log));
                            }
                        }
                    }

                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupRskTaskCounts(session, combinedApprovalGroupsModuleMap.get("RSK").stream().toList(), user.getBusinessUnit());
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setRskTaskCount(userMap.get(log));
                            }
                        }
                    }
                }

                if (!approvalGroupsForSfe.isEmpty()) {
                    List<String> buList = businessUnitService.getBusinessUnitList(session, user.getBusinessUnit()); // MBU's Operation Code can be added to CBU's Work Order Operation Steps
                    mapMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupSfeWitnessCounts(session, approvalGroupsForSfe, user.getBusinessUnit(), buList);
                    if (!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String log : userMap.keySet()) {
                                DashboardApprGrpCountDTO dto = getDashboardApprGrpDTOList(bu, log, result);
                                dto.setSfeWitnessCount(userMap.get(log));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("SFE_ACTION") != null && combinedApprovalGroupsModuleMap.get("SFE_ACTION").size() > 0) {
                    mapMap = gDashboardAssignedUsersDAO.getActionItemCounts(session, combinedApprovalGroupsModuleMap.get("SFE_ACTION").stream().toList(),true);
                    if(!mapMap.isEmpty()) {
                        for (String bu : mapMap.keySet()) {
                            userMap = mapMap.get(bu);
                            for (String assignTo : userMap.keySet()) {
                                DashboardApprGrpCountDTO dashboardApprGrpCountDTO = getDashboardApprGrpCountDTOForActionItem(bu, assignTo, result);
                                dashboardApprGrpCountDTO.setSfeActionItemCount(userMap.get(assignTo));
                            }
                        }
                    }
                }

                if(combinedApprovalGroupsModuleMap.get("CALL_BOARD") != null && combinedApprovalGroupsModuleMap.get("CALL_BOARD").size() > 0) {
                    Map<String, DashboardCallBoardCountDTO> callBoardCountMap = gDashboardApprovalGroupUsersDAO.getApprovalGroupCallBoardCount(session,
                            combinedApprovalGroupsModuleMap.get("CALL_BOARD").stream().toList(), user.getBusinessUnit());

                    List<DashboardCallBoardCountDTO> callBoardCountList = new ArrayList<>();
                    if (!callBoardCountMap.isEmpty()) {
                        callBoardCountList = new ArrayList<>(callBoardCountMap.values());;
                    }
                    callBoardCountList.addAll(approvalGroupsForCallBoard.stream()
                            .filter(group -> callBoardCountMap.isEmpty() || !callBoardCountMap.containsKey(group))
                            .map(group -> new DashboardCallBoardCountDTO(group, user.getBusinessUnit(), 0))
                            .collect(Collectors.toList()));
                    response.setDashboardCallBoardCountList(callBoardCountList);
                }
            }
        }

        result.removeIf(item -> !TipUtils.isApprovalGroup(item.getApprovalGroup()));
        for (DashboardApprGrpCountDTO item : result) {
            // fill in Group Name info
            List<String> buList = new ArrayList<>();
            buList.add(item.getBusinessUnit());
            String approvalGroup = item.getApprovalGroup();
            String groupName = null;
            GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(buList, approvalGroup);
            if(gApprGroups != null) {
                groupName = gApprGroups.getGroupName();
            }
            item.setApprovalGroup(approvalGroup);
            item.setGroupName(groupName);
        }

        response.setDashboardApprGroupCountList(result);
        return response;
    }

    @Transactional
    public DashboardCountResponseDTO getActionCounts(DashboardCountRequestDTO req) {
        DashboardCountResponseDTO response = new DashboardCountResponseDTO();


        Session session = sessionFactory.getCurrentSession();
        
        //build login list
        List<String> logins;
        if(req.isViewSupervised()) {
            logins = accessControlDAO.getSupervisedLogins(session, req.getLoginid());
        } else {
            logins = new ArrayList<>();
            logins.add(req.getLoginid());
        }
        
        List<AcIds> users;
        
        if(logins.isEmpty()) {
            users = new ArrayList<>();
        } else {
            users = accessControlDAO.getLoginIdRecords(session, logins);
        }
        
        List<LoginIdDTO> acIdsBums = accessControlDAO.getLoginIdDetails(logins);
        
        List<DashboardActionCountDTO> result = new ArrayList<>();
        instantiateDtoForAllBuAndLogin(acIdsBums, result);
        
        if(!logins.isEmpty()) {
            Map<String,Map<String,Integer>> mapMap;
            Map<String,Integer> userMap;

            List<Tuple> approvalListForPlan = manufacturingPlanDAO.getManufacturingPlanForDashBoard(logins);
            approvalListForPlan.forEach(tuple -> {
                DashboardActionCountDTO dto = getDACDTO(tuple.get("businessUnit", String.class), tuple.get("loginId", String.class), result);
                dto.setManufacturingPlanCount(tuple.get("planCount", Number.class).intValue());
            });

            List<Tuple> approvalListForWorkOrder = manufacturingPlanDAO.getGPlanApprovalList(logins);
            approvalListForWorkOrder.forEach(tuple -> {
                DashboardActionCountDTO dto = getDACDTO(tuple.get("businessUnit", String.class), tuple.get("loginId", String.class), result);
                dto.setWorkOrderCount(tuple.get("woCount", Number.class).intValue());
            });

            mapMap = gDashboardAssignedUsersDAO.getAssignedNcCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setNcAssignedCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getApprNcCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setNcApprCount(userMap.get(log));
                    }
                }
            }
            
            mapMap = gDashboardAssignedUsersDAO.getAssignedToNcTaskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setNcTaskCount(userMap.get(log));
                    }
                }
            }
            
            mapMap = gDashboardAssignedUsersDAO.getAssignedCaCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setCaAssignedCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getApprCaCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setCaApprCount(userMap.get(log));
                    }
                }
            }
            
            mapMap = gDashboardAssignedUsersDAO.getAssignedToCaTaskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setCaTaskCount(userMap.get(log));
                    }
                }
            }
            
            mapMap = gDashboardAssignedUsersDAO.getAssignedChCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setChAssignedCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getApprChCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setChApprCount(userMap.get(log));
                    }
                }
            }
            
            mapMap = gDashboardAssignedUsersDAO.getAssignedAmCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setAmCount(userMap.get(log));
                    }
                }
            }
            
            mapMap = gDashboardAssignedUsersDAO.getAssignedDmCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setDmAssignedCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getApprDmCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setDmApprCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getAssignedToDMTaskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    // ...
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setDmTaskCount(userMap.get(log));
                    }
                }
            }
            
            mapMap = gDashboardAssignedUsersDAO.getAssignedApqCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setApqAssignedCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getApprAPQCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setApqApprCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getAssignedToApqTaskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setApqTaskCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getAssignedRskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setRskAssignedCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getApprRskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setRskApprCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getAssignedToRskTaskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setRskTaskCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getAssignedFmeCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setFmeAssignedCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getApprFmeCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setFmeApprCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getAssignedToFmeTaskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setFmeTaskCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getAssignedCmCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setCmAssignedCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getApprCmCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setCmApprCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getAssignedToCmTaskCounts(session, logins);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setCmTaskCount(userMap.get(log));
                    }
                }
            }

            mapMap = gDashboardAssignedUsersDAO.getActionItemCounts(session, logins, false);
            if(!mapMap.isEmpty()) {
                for (String bu : mapMap.keySet()) {
                    userMap = mapMap.get(bu);
                    for (String log : userMap.keySet()) {
                        DashboardActionCountDTO dto = getDACDTO(bu, log, result);
                        dto.setSfeActionItemCount(userMap.get(log));
                    }
                }
            }
        }

        for(int i=0; i< result.size(); i++){
            // fill in name info
            String login = result.get(i).getLoginid();
            String fullname = getUsersFullName(login, users);
            result.get(i).setName(fullname);
            String currentBU = req.getBusinessUnit();
            //find current bu record and move it to first
            if( i!=0 && currentBU.equals(result.get(i).getBusinessUnit())){
                DashboardActionCountDTO temp = result.get(0);
                result.set(0, result.get(i));
                result.set(i, temp);
            }
        }

        if (req.isViewSupervised()) {
            result.removeIf(r ->
                    acIdsBums.stream()
                            .anyMatch(a ->
                                    a.getBusinessUnit().equals(r.getBusinessUnit()) &&
                                            a.getLoginid().equals(r.getLoginid()) &&
                                            ("F".equals(a.getAllowBuAccess()) || "I".equals(a.getRStatus()))
                            ) &&
                            !r.hasAnyNonZeroCount()
            );
        }



        response.setDashboardAssignedToCountList(result);
        return response;
    }

    private void instantiateDtoForAllBuAndLogin (List<LoginIdDTO> acIdsBums, List<DashboardActionCountDTO> resList) {
        acIdsBums.forEach(acIdsBum -> getDACDTO(acIdsBum.getBusinessUnit(), acIdsBum.getLoginid(), resList));
    }

    public DashboardTrendDataListResponseDTO getDashboardTrendData(DashboardCountRequestDTO request) {
        DashboardTrendDataListResponseDTO response = new DashboardTrendDataListResponseDTO();
        response.setTrendDataList(gDashboardUserWebDAO.getDashBoardTrendValueListForUser(request.getLoginid(), null));
        return response;
    }

    public DashboardTrendDataListResponseDTO deleteDashboardUserTrendData(DashboardUserTrendDeleteRequestDTO request) throws Exception {
        gDashboardUserWebDAO.deleteDashboardUserWebForUser(request.getgDashboardUserWebPk(), request.getLoginId());
        ReorderDashboardTrendRequestDTO reorderDashboardTrendRequest = new ReorderDashboardTrendRequestDTO();
        reorderDashboardTrendRequest.setLoginId(request.getLoginId());
        reorderDashboardTrendRequest.setFromIndex(request.getDisplayOrder().intValue());
        reorderDashboardTrendRequest.setToIndex(request.getLength().intValue());
        return reorderDashboardTrendDataForUser(reorderDashboardTrendRequest);
    }

    @Transactional
    public TestQueryResponseDTO testFreeFormQuery(TestQueryRequestDTO request){
        TestQueryResponseDTO response = new TestQueryResponseDTO();
        
        // Validate the SQL query for security
        SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(request.getQuerySQL());
        if (!sqlValidationResult.isValid()) {
            response.setMessage(sqlValidationResult.getMessage());
            return response;
        }
        
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());
            long queryResult = ((Number) query.uniqueResult()).longValue();
            tx.commit();
            response.setQueryResult((int) queryResult);
        }catch(NonUniqueResultException e){
            response.setMessage(PropertyUtil.getString("MULTIPLE_RESULTS_RETURNED"));
        }
        catch(ClassCastException e){
            response.setMessage(PropertyUtil.getString("NON_INTEGER_ERROR"));
        }catch(Exception e){
            response.setMessage(PropertyUtil.getString("SQL_ERROR").replace("%s%", e.getMessage()));
        } finally {
            if ( tx != null ) {
                tx.rollback();
            }
        }
        return response;
    }

    public GDashboardConfigListForCreateResponseDTO getGDashboardConfigListForCreate() {
        GDashboardConfigListForCreateResponseDTO response = new GDashboardConfigListForCreateResponseDTO();
        response.setgDashboardConfigList(gDashboardConfigWebDAO.getActiveGDashboardConfigWebList());
        return response;
    }

    public DashboardTrendDataListResponseDTO insertDashboardUserTrendData(DashboardUserTrendInsertRequestDTO request) {
        GDashboardUserWeb gDashboardUserWeb = new GDashboardUserWeb();
        BeanUtils.copyProperties(request, gDashboardUserWeb);
        gDashboardUserWeb.setEmailOnAlertHigh(request.getEmailOnAlertHigh());
        gDashboardUserWeb.setEmailOnAlertLow(request.getEmailOnAlertLow());
        gDashboardUserWeb.setEmailSent(request.getEmailSent());
        gDashboardUserWebDAO.saveObject(gDashboardUserWeb);
        DashboardCountRequestDTO dashboardCountRequest = new DashboardCountRequestDTO();
        dashboardCountRequest.setLoginid(request.getLoginid());
        return getDashboardTrendData(dashboardCountRequest);
    }

    public DashboardTrendDataListResponseDTO reorderDashboardTrendDataForUser(ReorderDashboardTrendRequestDTO request) {
        List<GDashboardUserWeb> gDashboardUserWebList = gDashboardUserWebDAO.getGDashboardValueWebForUser(request.getLoginId());
        List<GDashboardUserWeb> recordsToUpdate = new ArrayList<>();
        int toIndex = request.getToIndex() == 0 ? gDashboardUserWebList.size() : request.getToIndex();
        int fromIndex = request.getFromIndex();
        boolean isFromLower = request.getToIndex() == 0 || fromIndex < toIndex;
        for (GDashboardUserWeb gDashboardUserWeb : gDashboardUserWebList) {
            if (gDashboardUserWeb.getDisplayOrder() == fromIndex ) {
                gDashboardUserWeb.setDisplayOrder(request.getToIndex());
                recordsToUpdate.add(gDashboardUserWeb);
                continue;
            }
            if (isFromLower) {
                if (gDashboardUserWeb.getDisplayOrder() > fromIndex && gDashboardUserWeb.getDisplayOrder() <= toIndex ) {
                    gDashboardUserWeb.setDisplayOrder(gDashboardUserWeb.getDisplayOrder() - 1);
                    recordsToUpdate.add(gDashboardUserWeb);
                }
            } else {
                if (gDashboardUserWeb.getDisplayOrder() < fromIndex && gDashboardUserWeb.getDisplayOrder() >= toIndex ) {
                    gDashboardUserWeb.setDisplayOrder(gDashboardUserWeb.getDisplayOrder() + 1);
                    recordsToUpdate.add(gDashboardUserWeb);
                }
            }
        }
        gDashboardUserWebDAO.saveOrUpdateObjects(recordsToUpdate);
        DashboardCountRequestDTO dashboardCountRequest = new DashboardCountRequestDTO();
        dashboardCountRequest.setLoginid(request.getLoginId());
        return getDashboardTrendData(dashboardCountRequest);
    }

    public List<QFieldWithDBInfo> getQueryFields(String tableName) throws Exception {
        List<QFieldWithDBInfo> response = new ArrayList<>();
        List<QFieldWithDBInfo> columnList;

        String queryType = getQueryTypeFromTableName(tableName);
        if (!StringHelper.isNullorEmpty(queryType)) {
            columnList = queryDAO.getQueryFieldsWithDbInfo(queryType);
            for(QFieldWithDBInfo column : columnList){
                if(column.getDbField().toUpperCase().startsWith(tableName)){
                    response.add(column);
                }
            }
        }
        return response;
    }

    private String getQueryTypeFromTableName( String tableName) {
        switch (tableName) {
            case "NONCONFORM":
                return "NC";
            case "AM_RECORD":
                return "AM";
            case "CORRECT":
                return "CA";
            case "IP_RECORD":
                return "IP";
            case "RI_RECORD":
                return "RI";
            case "FME_RECORD":
                return "FME";
            default:
                return "";
        }
    }

    public List<DashboardTrendDataDTO> refreshDashboardUserTrendDataForDataset(RefreshDataRequestDTO request){
        List<DashboardTrendDataDTO> response;
        response = gDashboardUserWebDAO.getDashBoardTrendValueListForUser(request.getLoginid(), request.getItemId());
        return response;
    }

    @Transactional
    public TestQueryResponseDTO testDefinedQuery(GDashboardConfigWebQuery request){
        TestQueryResponseDTO response = new TestQueryResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        try{
            QueryOptionsDTO qOption = processQuery(request);
            qOption = processSpecialConditionByModule(request.getQueryType(), qOption);
            String querySql = schedulerService.formatValueQuery(request, qOption);
            qOption = addNecessaryFilterValues(qOption, request, querySql);
            int res = gDashboardConfigWebDAO.getAggregateValue(querySql, qOption, session, request.getExecuteBusinessUnit()).intValue();
            response.setQueryResult(res);
        } catch(NonUniqueResultException e){
            response.setMessage(PropertyUtil.getString("MULTIPLE_RESULTS_RETURNED"));
        } catch(ClassCastException e){
            response.setMessage(PropertyUtil.getString("NON_INTEGER_ERROR"));
        } catch(Exception e){
            response.setMessage(PropertyUtil.getString("SQL_ERROR").replace("%s%", e.getMessage()));
        } catch (Throwable throwable) {
            throwable.printStackTrace();
        }
        return response;
    }

    public DefaultDashboardNotificationTemplateDTO getDefaultDashboardEmailTemplate(BaseRequestDTO request) {
        DefaultDashboardNotificationTemplateDTO response = new DefaultDashboardNotificationTemplateDTO();
        List<String> defaultNotificationDescriptions = new ArrayList<>();
        defaultNotificationDescriptions.add(EnumTypes.DEFAULT_NOTIFICATION_TEMPLATE.DASHBOARD.getValue().replace("<Type>",
                EnumTypes.DASHBO_NOTIFICATION_TYPE.HIGH.getValue()));
        defaultNotificationDescriptions.add(EnumTypes.DEFAULT_NOTIFICATION_TEMPLATE.DASHBOARD.getValue().replace("<Type>",
                EnumTypes.DASHBO_NOTIFICATION_TYPE.LOW.getValue()));
        List<GNotificationTemplate> defaultTemplateList = notificationTemplateDAO.getNotificationTemplatesByDescriptionList(
                "DASHBO", request.getBusinessUnit(), defaultNotificationDescriptions);
        if (!isNull(defaultTemplateList) && !defaultNotificationDescriptions.isEmpty()) {
            for (GNotificationTemplate defaultTemplate : defaultTemplateList) {
                if (defaultTemplate.getDescription().contains(EnumTypes.DASHBO_NOTIFICATION_TYPE.HIGH.getValue())) {
                    response.setHighAlertNotiTemplate(defaultTemplate.getDescription());
                    response.setHighAlertNotiTemplatePk(defaultTemplate.getgNotificationTemplatePk());
                }
                if (defaultTemplate.getDescription().contains(EnumTypes.DASHBO_NOTIFICATION_TYPE.LOW.getValue())) {
                    response.setLowAlertNotiTemplate(defaultTemplate.getDescription());
                    response.setLowAlertNotiTemplatePk(defaultTemplate.getgNotificationTemplatePk());
                }
            }
        }
        return response;
    }

    public QueryOptionsDTO processSpecialConditionByModule(String module, QueryOptionsDTO source) throws Throwable {
        switch (module){
            case "NC":
                nonconformanceListService.specialHandling(source);
                break;
            case "RI":
                receivingInspectionService.specialHandling(source);
                break;
            case "CA":
                correctiveActionService.specialHandling(source);
                break;
            case "IP":
                inspectionListingService.specialHandling(source);
                break;
            case "AM":
                auditService.specialHandling(source);
                break;
            default:
                break;
        }
        return source;
    }

    public QueryOptionsDTO addNecessaryFilterValues(QueryOptionsDTO source, GDashboardConfigWebQuery request, String sql){
        if(sql.contains("buList")){
            source.getLists().put("buList", businessUnitService.getChildParentBusinessUnitList(request.getExecuteBusinessUnit()));
        }
        return source;
    }


    public void saveChartOrdersInGDashboardUserWeb(SaveChartOrdersInGDashboardUserWebRequestDTO req) {
        if(req.getLoginId() != null && req.getChartIdsToOrders() != null && !req.getChartIdsToOrders().isEmpty()) {
            List<GDashboardUserWeb> gDashboardUserWebs = gDashboardUserWebDAO.getGDashboardValueWebForUser(req.getLoginId());
            if(gDashboardUserWebs != null && !gDashboardUserWebs.isEmpty()) {
                for(GDashboardUserWeb userWeb : gDashboardUserWebs) {
                    userWeb.setChartOrder(req.getChartIdsToOrders().get(userWeb.getItemId()));
                }
                gDashboardUserWebDAO.saveOrUpdateObjects(gDashboardUserWebs);
            }
        }
    }

    public QueryOptionsDTO processSpecialHandlingJoinsByModule(String module, QueryOptionsDTO source) throws Throwable {
        switch (module){
            case "NC":
                nonconformanceListService.specialHandlingJoins(source);
                break;
            case "RI":
                receivingInspectionService.specialHandlingJoins(source);
                break;
            case "CA":
                correctiveActionService.specialHandlingJoins(source);
                break;
            case "IP":
                inspectionListingService.specialHandlingJoins(source);
                break;
            case "AM":
                auditService.specialHandlingJoins(source);
                break;
            default:
                break;
        }
        return source;
    }

    public Map<String,String> getSpecialHandlingTableAndColumnNames(String module) {
        Map<String,String > spcHandlingTabAndColName = new HashMap<>();
        switch (module){
            case "NC":
                spcHandlingTabAndColName = nonconformanceListService.specialHandlingTabColNames(module);
                break;
            case "CA":
                spcHandlingTabAndColName = correctiveActionService.specialHandlingTabColNames(module);
                break;
            default:
                break;
        }
        return spcHandlingTabAndColName;
    }

    public void increaseCallBoardCount(String workOrder, String approvalGroup, String businessUnit,
                                       long stepOrder, long stepOrderSub, Session session) {
        List<GWorkOrderCallBoard> callBoardRecordsToUpdate = getCallBoardRecordsToDeactivate(workOrder, businessUnit, stepOrder, stepOrderSub, session);
        GWorkOrderCallBoard newRecord = new GWorkOrderCallBoard(workOrder, approvalGroup, utilDao.getCurrentUTCDate(),
                businessUnit, stepOrder, stepOrderSub);
        callBoardRecordsToUpdate.add(newRecord);
        gDashboardApprovalGroupUsersDAO.saveOrUpdateObjects(callBoardRecordsToUpdate);
    }

    public void decreaseCallBoardCount(String workOrder, String businessUnit) {
        decreaseCallBoardCount(workOrder, businessUnit, null);
    }

    public void decreaseCallBoardCount(String workOrder, String businessUnit, long stepOrder, long stepOrderSub) {
        decreaseCallBoardCount(workOrder, businessUnit, stepOrder, stepOrderSub, null);
    }

    public void decreaseCallBoardCount(String workOrder, String businessUnit, Session session) {
        List<GWorkOrderCallBoard> callBoardRecordsToUpdate = getCallBoardRecordsToDeactivate(workOrder, businessUnit,
                0L, 0L, session);
        if (!callBoardRecordsToUpdate.isEmpty()) {
            gDashboardApprovalGroupUsersDAO.saveOrUpdateObjects(callBoardRecordsToUpdate);
        }
    }

    public void decreaseCallBoardCount(String workOrder, String businessUnit, long stepOrder, long stepOrderSub,
                                       Session session) {
        List<GWorkOrderCallBoard> callBoardRecordsToUpdate = getCallBoardRecordsToDeactivate(workOrder, businessUnit,
                stepOrder, stepOrderSub, session);
        if (!callBoardRecordsToUpdate.isEmpty()) {
            gDashboardApprovalGroupUsersDAO.saveOrUpdateObjects(callBoardRecordsToUpdate);
        }
    }

    public void decreaseCallBoardCountBasedOnApprovalGrp(String approvalGrp, String businessUnit) {
        List<GWorkOrderCallBoard> previousCallBoardRecords = gDashboardApprovalGroupUsersDAO.getActiveCallBoardRecordsByApprovalGroup(approvalGrp, businessUnit);
        deactivateWorkOrderCallBoardRecords(previousCallBoardRecords);
        if (!previousCallBoardRecords.isEmpty()) {
            gDashboardApprovalGroupUsersDAO.saveOrUpdateObjects(previousCallBoardRecords);
        }
    }

    public List<GWorkOrderCallBoard> getCallBoardRecordsToDeactivate(String workOrder, String businessUnit,
                                                                     long stepOrder, long stepOrderSub,
                                                                     Session session) {
        List<GWorkOrderCallBoard> previousCallBoardRecords;
        if (stepOrder == 0L) {
            previousCallBoardRecords = gDashboardApprovalGroupUsersDAO.
                    getActiveCallBoardRecordsByWorkOrder(workOrder, businessUnit, session);
        } else {
            previousCallBoardRecords = gDashboardApprovalGroupUsersDAO.
                    getActiveCallBoardRecordsByWorkOrderAndStep(workOrder, businessUnit, stepOrder, stepOrderSub, session);
        }
        deactivateWorkOrderCallBoardRecords(previousCallBoardRecords);
        return isNull(previousCallBoardRecords) ? new ArrayList<>() : previousCallBoardRecords;
    }

    private Map<String, Set<String>> getCombinedApprovalGroupsModuleMap ( String loginId, String businessUnit, Set<String> combinedApprovalGroup, List<String> allowedApprovalGroupsList, List<String> matchedApprovalGrpWithLoginIdForSfe) {
        Map<String, Set<String>> approvalGroupsModuleMap = new HashMap<>();
        List<String> moduleList = new ArrayList<>(List.of("AM", "APQ", "CA", "CH", "CM", "DM", "FME", "NC", "RSK", "SFE", "TM"));
        List<String> buList = businessUnitService.getBusinessUnitList( businessUnit);

        moduleList.forEach((module) -> {
            if("SFE".equals(module)){
                approvalGroupsModuleMap.putIfAbsent("SFE", new HashSet<>(allowedApprovalGroupsList));
                approvalGroupsModuleMap.putIfAbsent("SFE_ACTION", new HashSet<>(combinedApprovalGroup));
                approvalGroupsModuleMap.putIfAbsent("CALL_BOARD", new HashSet<>(allowedApprovalGroupsList));

                approvalGroupsModuleMap.get("SFE_ACTION").addAll(matchedApprovalGrpWithLoginIdForSfe);
                approvalGroupsModuleMap.get("CALL_BOARD").addAll(matchedApprovalGrpWithLoginIdForSfe);
            } else {
                approvalGroupsModuleMap.putIfAbsent(module, new HashSet<>(combinedApprovalGroup));
            }
        });

        List<GApprGroupsToLoginRel> gApprGroupsToLoginRelList = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelByLoginId( loginId, buList );
        if ( gApprGroupsToLoginRelList != null ) {
            gApprGroupsToLoginRelList.forEach( ( gApprGroupsToLoginRel ) -> {
                if("T".equals(gApprGroupsToLoginRel.getAppliesToApprovals())){
                    approvalGroupsModuleMap.putIfAbsent(gApprGroupsToLoginRel.getAppliesToModule(), new HashSet<>());
                    approvalGroupsModuleMap.get(gApprGroupsToLoginRel.getAppliesToModule()).add(gApprGroupsToLoginRel.getApprovalGroup());
                    if("SFE".equals(gApprGroupsToLoginRel.getAppliesToApprovals())) {
                        approvalGroupsModuleMap.get("SFE_ACTION").add(gApprGroupsToLoginRel.getApprovalGroup());
                        approvalGroupsModuleMap.get("CALL_BOARD").add(gApprGroupsToLoginRel.getApprovalGroup());
                    }
                }
            } );
        }
        return approvalGroupsModuleMap;
    }

    public void increaseCallBoardCount(WoOpStepResultDTO opStep) {
        GOperation operation = operationDAO.getOperationByHist(opStep.getGOperationHistPk());
        if (operation != null && !isNullorEmpty(operation.getInspectApprovalGrp()) && !"C".equals(opStep.getOperationStatus())) {
            increaseCallBoardCount(opStep.getWorkOrder(), operation.getInspectApprovalGrp(),
                    opStep.getBusinessUnit(), opStep.getStepOrder(), opStep.getStepOrderSub(), null);
        }
    }

    private void deactivateWorkOrderCallBoardRecords(List<GWorkOrderCallBoard> previousCallBoardRecords) {
        if (!ListUtils.isListNullOrEmpty(previousCallBoardRecords)) {
            previousCallBoardRecords.forEach(record -> {
                record.setrStatus("I");
            });
        }
    }
}
