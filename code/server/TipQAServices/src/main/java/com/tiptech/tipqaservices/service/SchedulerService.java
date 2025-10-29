// LINT_TAG 6C3E4AC5DF86E1C9CA106CC68284294197B572BCF3E81240B834D72D99C571C8
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.GDashboardChartDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardConfigWebDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardUserWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QJoin;
import com.tiptech.tipqadatamodel.dto.QFieldWithDBInfo;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.GDashboardConfigWebQuery;
import com.tiptech.tipqadatamodel.util.QueryCriteria;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Scope;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.stereotype.Service;

import java.io.StringReader;
import java.math.BigDecimal;
import java.net.UnknownHostException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author prashant
 */
@Service(value = "SchedulerService")
@EnableScheduling
@Scope( "singleton" )
public class SchedulerService {

    final static Logger LOGGER = LogManager.getLogger(SchedulerService.class);

    @Autowired
    GDashboardConfigWebDAO gDashboardConfigWebDAO;

    @Autowired
    GDashboardChartDAO gDashboardChartDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private QueryDAO queryDAO;

    @Autowired
    DashboardService dashboardService;

    @Autowired
    GDashboardUserWebDAO gDashboardUserWebDAO;

    @Qualifier(value = "SpringScheduler")
    @Autowired
    ThreadPoolTaskScheduler taskScheduler;

    @Autowired
    ApplicationContext context;
    
    @Autowired
    UserDAO userDAO;

    @Autowired
    private ConnectionStats connectionStats;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private LicenseDAO licenseDao;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UtilService utilService;
    private static Long lastAuditRecordTime = 0L;

    @Autowired
    QueryService queryService;

    @Autowired
    private GUserSettingsDAO gUserSettingsDAO;

    // ToDo: We'll probably want to make the schedule run time configurable
    //  for customers, and give them a way of disabling it altogether
    //  Set a 10 min cycle time for now
    @Scheduled(fixedDelay = 600000)
    public void scheduleDashboard() {
        LOGGER.debug("Database Connection Properties: " + connectionStats.getConnectionStats());
        if (ConnectionStats.USED_DATABASE != null) {
            scheduleOverdueJobs();
            LOGGER.debug("scheduleDashboard run Server.DateTime: " + new Date(Calendar.getInstance().getTimeInMillis()));
        }
    }

    //Run evey hour
    @Scheduled(cron = "0 0 * * * *")
    public synchronized void recordHourlyCount() throws UnknownHostException {
        LOGGER.debug("Recording hourly user count Start");
        if(lastAuditRecordTime == null) {
            lastAuditRecordTime = 0L;
        }
        Long currentTime = System.currentTimeMillis();
        //Due to some reason this function is getting called twice by spring hence it needs special handling to run only once
        if((lastAuditRecordTime + 3500000) > currentTime) {
            LOGGER.debug("Recording hourly user count: lastAuditRecordTime > currentTime");
            return;
        }
        lastAuditRecordTime = currentTime;
        if(allowRecordHourlyCountScheduler()) {
            Date currentDate = dateUtils.getCurrentUTCDate();
            currentDate.setSeconds(currentDate.getSeconds() + 5); //This is to avoid any delay of time between database and server (when it's 3 PM on server it's possible that database will have 2.59.59 PM)
            Date timeNow = dateUtils.truncateSeconds(currentDate);
            LOGGER.debug("Recording hourly user count Add Record");
            boolean recorded = licenseDao.recordHourlyCount(timeNow);
            if (!recorded) {
                LOGGER.error("Error in saving hourly user count.");
            }
            gUserSettingsDAO.cleanUpStaleAuditRecords();
        }
    }
    public boolean allowRecordHourlyCountScheduler() {
        LOGGER.debug("allowRecordHourlyCountScheduler: Start");
        List<String> businessUnitList = licenseDao.getBusinessUnitListForHourlyCount();
        if(!isListNullOrEmpty(businessUnitList)) {
            LOGGER.debug("allowRecordHourlyCountScheduler: BU List: " + businessUnitList.toString());
            // BU list is sorted in descending order by latest ping time
            List<String> listContainingLatestLoggedInUserBusinessUnit = Arrays.asList(businessUnitList.get(0));
            LOGGER.debug("allowRecordHourlyCountScheduler: Latest logged in user BU List: "
                    + listContainingLatestLoggedInUserBusinessUnit.toString());
//        using listContainingLatestLoggedInUserBusinessUnit so that the top server name is for a recently logged in user.
            return utilService.canRunScheduler(listContainingLatestLoggedInUserBusinessUnit);
        }

        return false;
    }

    //    @PostConstruct
    private void scheduleOverdueJobs() {
        List<GDashboardConfigWeb> jobs = gDashboardConfigWebDAO.getScheduledJobs();
        List<String> businessUnitList =
                jobs.stream().filter(job -> !StringHelper.isNullorEmpty(job.getExecuteBusinessUnit()))
                        .map(GDashboardConfigWeb::getExecuteBusinessUnit)
                        .distinct()
                        .collect(Collectors.toList());
        if (!utilService.canRunScheduler(businessUnitList)) {
            return;
        }

        LOGGER.info(jobs.size() + " jobs found ===================================");

        jobs.forEach(job -> {
            taskScheduler.schedule(
                    () -> {
                        processJob(job);
                    },
                    new Date(Calendar.getInstance().getTimeInMillis() + 1000)); // use server date (not DB) to determine when to start this job
        });
    }

    private boolean processJob(GDashboardConfigWeb request) {
        long delay = calculateDelay(request);
        boolean response = false;
        Date curDate = utilDAO.getCurrentUTCDate();

        LOGGER.debug("Process job at " + curDate + " for item id: " + request.getItemId());

        String eMsg = "processJob: executeQuery ItemId " + request.getItemId();
        try {
            request.setrStatus("P"); // mark as in process so no other App server tries to run it while it's being worked on
            response = gDashboardConfigWebDAO.saveOrUpdate(request);
            request.setrStatus("A"); // now mark as Active so updateRelation outside try/catch will reset even if it errors

            executeQuery(request.getgDashboardConfigWebPk());
            eMsg = "processJob: saveOrUpdate ItemId " + request.getItemId();

            request.setLastRunTime(curDate);
            request.setNextStartTime(new Date(curDate.getTime() + delay * 1000));

        } catch (Exception e) {
            LOGGER.error(eMsg, e);
        }
        response = gDashboardConfigWebDAO.saveOrUpdate(request);
        return response;
    }

    public void executeQuery(long getDashboardConfigWebPk) {
//         LOGGER.info("Executing query with configwebPK id: " + getDashboardConfigWebPk);
        GDashboardConfigWeb request = gDashboardConfigWebDAO.getDashboardWebQuery(getDashboardConfigWebPk);
        if(request != null && request.getAlarmHigh() == null) {
            request.setAlarmHigh(0L);
        }
        if(request != null && request.getAlarmLow() == null) {
            request.setAlarmLow(0L);
        }
        if(request != null && request.getAlertHigh() == null) {
            request.setAlertHigh(0L);
        }
        if(request != null && request.getAlertLow() == null) {
            request.setAlertLow(0L);
        }
        String queryClob = null;
        try {
            queryClob = request.getQuery().getSubString(1, (int) request.getQuery().length());
        } catch (Exception e) {
            //TODOs Need to decide appropriate action in this case
            LOGGER.error("Error reading query clob for scheduled execution.", e);
        }

        LOGGER.debug("Query clob is " + queryClob);

        StringReader sr = new StringReader(queryClob);
        ObjectMapper objectMapper = new ObjectMapper();
        try {
            Long value;
            String aggregate = null;
            List <Long> columnList = new ArrayList<>();
            List<Object[]> response = new ArrayList<>();

            if ("T".equals(request.getIsDefined())) {
                GDashboardConfigWebQuery q = objectMapper.readValue(sr, GDashboardConfigWebQuery.class);
                value = getValueForDefinedConfig(q, response);
                columnList = q.getColumnList();
                aggregate = q.getAggregate();
            } else {
                value = getValueForFreeformConfig(request, response, columnList);
            }

            if (value >= request.getAlertHigh() || value <= request.getAlertLow()) {
                List<GDashboardUserWeb> gDashboardUserWebList = gDashboardUserWebDAO.getGDashboardUserWebByItemId(request.getItemId());
                    for (GDashboardUserWeb gDashboardUserWeb : gDashboardUserWebList) {
                        if (value >= request.getAlertHigh() && "T".equals(gDashboardUserWeb.getEmailOnAlertHigh())
                                && !isNull(request.getHighAlertNotiTemplatePk())) {
                            notificationTemplateService.writeEmailForDashboardTrendWarning(request.getHighAlertNotiTemplatePk(),
                                    request.getDescription(), value, request.getAlertHigh(), gDashboardUserWeb.getLoginid(),
                                    gDashboardUserWeb.getBusinessUnit());
                        } else if (value <= request.getAlertLow() && "T".equals(gDashboardUserWeb.getEmailOnAlertLow())
                                && !isNull(request.getLowAlertNotiTemplatePk())) {
                            notificationTemplateService.writeEmailForDashboardTrendWarning(request.getLowAlertNotiTemplatePk(),
                                    request.getDescription(), value, request.getAlertLow(), gDashboardUserWeb.getLoginid(),
                                    gDashboardUserWeb.getBusinessUnit());
                        }
                    }
            }

            BigDecimal slope;
            Date currDate = utilDAO.getCurrentUTCDate();
            List<GDashboardValueWeb> gDashboardValueWebList = gDashboardConfigWebDAO.getAllGDashboardValueRecordForItem(request.getItemId());

            if (isNull(gDashboardValueWebList) || gDashboardValueWebList.isEmpty()) {
                slope = BigDecimal.ZERO;
            } else {
                slope = calculateSlope(gDashboardValueWebList, value);
            }

            gDashboardConfigWebDAO.saveDashboardValue(request.getItemId(), aggregate, columnList, response, value, slope, currDate);

            if(!isNull(gDashboardValueWebList) && gDashboardValueWebList.size() > request.getPointsToSave() - 1) {
                gDashboardConfigWebDAO.deleteObjects(gDashboardValueWebList.subList((int) request.getPointsToSave() - 1, gDashboardValueWebList.size()));
            }

        } catch (Throwable e) {
            LOGGER.error("Exception parsing and executing query", e);
        }
    }

    public String formatValueQuery(GDashboardConfigWebQuery q, QueryOptionsDTO queryOptions) throws JsonProcessingException {
        StringBuilder query = new StringBuilder(2048);
        StringBuilder conditions = new StringBuilder(2048);
        StringBuilder joinClauses = new StringBuilder(2048);
        String dbField;
        String tableName = "";
        String column = "";
        boolean hasCol = false;
            
        String agFunc = q.getAggregateFunction();
        if (StringUtils.isNotEmpty(agFunc)) {
            query.append("SELECT "); // add subselect for aggregate
            String aggregate = "";
            
            String agCol = q.getAggregateColumn();
            Long fieldId = null;
            if (StringUtils.isNotEmpty(agCol) && !"0".equals(agCol)) {
                fieldId = Long.parseLong(agCol);
                
            } else {
                List<Long> clist = q.getColumnList();
                fieldId = clist.get(0);               
            }
            if (fieldId == null) {
                throw new IllegalArgumentException("No field provided");
            }
            QField field = queryDAO.getFieldById(fieldId);
            if (field == null) {
                throw new IllegalArgumentException("No field found: " + fieldId.toString());
            }
            dbField = field.getDbField();
            if (dbField == null) {
                throw new IllegalArgumentException("No dbfield found");
            }
            tableName = dbField.split("[.]")[0];
            column = dbField.split("[.]")[1];
            if (StringUtils.isNotEmpty(column)) {
                hasCol = true;
            }
            if(StringUtils.isEmpty(tableName)) {
                switch(q.getQueryType()) {
                     case "NC":
                        tableName = "NONCONFORM";
                        break;
                    case "CA":
                        tableName = "CORRECT";
                        break;
                    case "AM":
                        tableName = "AM_RECORD";
                        break;
                    case "SI":
                        tableName = "RI_RECORD";
                        break;
                    case "SM":
                        tableName = "G_VENDOR";
                        break;
                    case "FME":
                        tableName = "FME_RECORD";
                        break;
                    case "CM":
                        tableName = "CM_RECORD";
                        break;
                    default:
                        throw new IllegalArgumentException("No tableName found");
                }
            }
            switch (agFunc) {
                case "sum":
                    if (hasCol) {
                        aggregate = " sum(" + column + ") ";
                    } else {
                        throw new IllegalArgumentException("Aggregate column not found: Contact you administrator");
                    }
                    break;
                case "avg":
                    if (hasCol) {
                        aggregate = " avg(" + column + ") ";
                    } else {
                        throw new IllegalArgumentException("Aggregate column not found: Contact you administrator");
                    }
                    break;
                case "count":
                default:
                    aggregate = " count(*) ";
                    break;
            }
            q.setAggregate(aggregate);

            for (String crit : queryOptions.getCriteria()) {
//                crit = crit.replace(tableName, "");
//                crit = crit.replace(".", "");
                conditions.append(crit).append("\n");
            }

            for(String joinClause: queryOptions.getJoins()){
                joinClauses.append(" ").append(joinClause).append("\n");
            }

            query.append(aggregate)
                    .append(" FROM ")
                    .append(tableName)
                    .append(joinClauses)
                    .append(" WHERE 1=1 ")
                    .append(conditions);
            //check for businessUnit
            query.append(" AND " + tableName + ".BUSINESS_UNIT = :executeBu \n");
        }
        return query.toString();
    }

    private String formatQuery(GDashboardConfigWebQuery q, QueryOptionsDTO queryOptions) throws JsonProcessingException {
        StringBuilder query = new StringBuilder(2048);
        StringBuilder joinClauses = new StringBuilder(2048);
        StringBuilder conditions = new StringBuilder(2048);
        String delim = " ";
        String dbField;
        String tableName = "";
        String column;

        q.setColumns(q.getColumnList());

        query.append("SELECT");
        Map<String,String> specialHandlingMap = dashboardService.getSpecialHandlingTableAndColumnNames(q.getQueryType());
        for (Long columnId : q.getColumns()) {
            QField field = queryDAO.getFieldById(columnId);
            if (field.getId() >= 100000) {
                continue;
            }
            dbField = field.getDbField();
            if (dbField.contains("SHAND_")) {
                if (specialHandlingMap.containsKey(dbField)) {
                    dbField = specialHandlingMap.get(dbField);
                } else {
                    continue;
                }
            }
            tableName = dbField.split("[.]")[0];
            column = dbField.split("[.]")[1];
            query.append(delim)
                    .append(tableName)
                    .append(".")
                    .append(column);
            delim = ", ";
        }
        List<SelectDTO> selects = queryOptions.getSelects();
        for(SelectDTO s : selects) {
            query.append(delim);
            query.append(s.getDbField());
            query.append(" AS ");
            query.append(s.getSelectAs());
        }
        query.append(" \n");
        for(String joinClause: queryOptions.getJoins()){
            joinClauses.append(" ").append(joinClause).append("\n");
        }
        for (String crit : queryOptions.getCriteria()) {
            conditions.append(crit).append("\n");
        }
        query.append(" FROM ")
                .append(tableName)
                .append(joinClauses)
                .append(" WHERE 1=1 ")
                .append(conditions);
        //check for businessUnit
        query.append(" AND " + tableName + ".BUSINESS_UNIT = '").append(q.getExecuteBusinessUnit()).append("'")
                .append("\n");
        return query.toString();
    }

    private long calculateDelay(GDashboardConfigWeb request) {
        long delay = 0;
        if (!isNull(request.getScheduleType())) {
            switch (request.getScheduleType()) {
                case "hourly":
                    delay = 60 * 60;
                    break;
                case "daily":
                    delay = 24 * 60 * 60;
                    break;
                case "weekly":
                    delay = 7 * 24 * 60 * 60;
                    break;
                case "monthly":
                    delay = 30 * 24 * 60 * 60;
                    break;
                case "custom":
                default:
                    switch (request.getScheduleInterval()) {
                        case "hours":
                            delay = Integer.parseInt(request.getScheduleIntervalTime()) * 60 * 60;
                            break;
                        case "days":
                            delay = Integer.parseInt(request.getScheduleIntervalTime()) * 24 * 60 * 60;
                            break;
                        case "weeks":
                            delay = Integer.parseInt(request.getScheduleIntervalTime()) * 7 * 24 * 60 * 60;
                            break;
                        case "months":
                            delay = Integer.parseInt(request.getScheduleIntervalTime()) * 30 * 24 * 60 * 60;
                            break;
                        default:
                            break;
                    }
                    break;
            }
        }
        return delay;
    }

    private Long getValueForDefinedConfig(GDashboardConfigWebQuery q, List<Object[]> response) throws Throwable {
        Long value = 0L;
        try {
            QueryOptionsDTO qOptions = dashboardService.processQuery(q);
            qOptions = dashboardService.processSpecialConditionByModule(q.getQueryType(), qOptions);
            if (!StringHelper.isNullorEmpty(q.getQueryType()) && q.getColumnList().size() > 0 && q.getConditions().size() > 0) {
                String query = formatValueQuery(q, qOptions);
                qOptions = dashboardService.addNecessaryFilterValues(qOptions, q, query);
                LOGGER.debug("Value Query formed :: \n" + query);
                value = gDashboardConfigWebDAO.getAggregateValue(query, qOptions, q.getExecuteBusinessUnit());
                qOptions = processQueryForDrilldown(q,qOptions);
                query = formatQuery(q, qOptions);
                LOGGER.debug("Query formed :: \n" + query);
                response.addAll(gDashboardConfigWebDAO.executeQuery(query, qOptions));
                return value;
            }
        } catch (Exception e) {
            LOGGER.warn("Exception parsing and executing query", e);
        }
        return value;
    }

    private Long getValueForFreeformConfig(GDashboardConfigWeb request, List<Object[]> response, List<Long> columnList) {
        Long value = null;
        try {
            value = gDashboardConfigWebDAO.getAggregateValue(TipUtils.clobToStringWithNewLine(request.getQuery()), null);

            if (StringHelper.isNullorEmpty(request.getDrillDownTable())) {
                response = null;
            } else {
                try {
                    String formattedQuery = formatFreeFormQuery(request, columnList);
                    response.addAll(gDashboardConfigWebDAO.executeQuery(formattedQuery, null));
                } catch (Exception e) {
                    LOGGER.error("Exception getting data for freeform drilldown query", e);
                }
            }
        } catch (Exception e) {
            LOGGER.error("Exception getting data for freeform drilldown query", e);
        }
        return  isNull(value) ? 0L : value;
    }

    private String formatFreeFormQuery(GDashboardConfigWeb request, List<Long> columnList) throws Exception {
        String query = TipUtils.clobToString(request.getQuery()).toUpperCase();
        int indexOfFrom = query.indexOf("FROM");
        String postFixString = " " + query.substring(indexOfFrom);
        String prefixString = "SELECT ";
        StringBuilder middleStringBuilder = new StringBuilder();
        List<QFieldWithDBInfo> queryFields = dashboardService.getQueryFields(request.getDrillDownTable());

        if (!isNull(queryFields) && !query.isEmpty()) {
            for(QFieldWithDBInfo queryField : queryFields){
                columnList.add(queryField.getId());
                middleStringBuilder.append(queryField.getDbField()).append(", ");
            }
        }

        String middleString = middleStringBuilder.substring(0, middleStringBuilder.length() - 2);
        return prefixString + middleString + postFixString;
    }

    private BigDecimal calculateSlope(List<GDashboardValueWeb> gDashboardValueWebList, Long curValue) {
        double s1 = gDashboardValueWebList.size() + 1; //added one for the current value
        double sX = 1.0;
        double sY = curValue.doubleValue();
        double sXX = sX * sX;
        double sXY = sX * sY;
        for (int index = 0; index < gDashboardValueWebList.size(); index++) {
            double pX = index + 2.0;
            double pY = !isNull(gDashboardValueWebList.get(index).getValue()) ?
                    gDashboardValueWebList.get(index).getValue().doubleValue() : 0.0;
            sX += pX;
            sY += pY;
            sXX += pX * pX;
            sXY += pX * pY;
        }
        double slope = (s1*sXY - sX*sY)/(s1*sXX - sX*sX);
        BigDecimal result = BigDecimal.valueOf(slope);
        return result.setScale(4, BigDecimal.ROUND_HALF_UP);
    }

    public QueryOptionsDTO processQueryForDrilldown(GDashboardConfigWebQuery q, QueryOptionsDTO qOptions) throws Throwable {
        Set<String> aggregateValColumns = new HashSet<>();
        List<String> joins = new ArrayList();
        List<SelectDTO> selects = new ArrayList<>();
        if (!isNull(qOptions.getSelects())) {
            selects.addAll(qOptions.getSelects());
        }

        int varCnt = 0;
        Set<String> tj = new HashSet();
        for ( QueryCriteria crit : q.getConditions() ) {
            QField field = queryDAO.getFieldById(new Long(crit.getColumnValue()));
            String colName = field.getDbField();
            aggregateValColumns.add(colName);
        }
        List<QuerySpecificDTO> specialRequests = new ArrayList<>();
        for (Long columnId : q.getColumnList()) {
            QField field = queryDAO.getFieldById(columnId);
            String dbField = field.getDbField();
            SelectDTO customSelect = new SelectDTO();
            if (dbField.contains("SHAND_") && !aggregateValColumns.contains(dbField)) {
                QuerySpecificDTO specialQuery = new QuerySpecificDTO();
                specialQuery.setRelation("AND");
                specialQuery.setFirst(false);
                specialQuery.setOp(null);
                specialQuery.setValues(null);
                specialQuery.setName(dbField);
                specialRequests.add(specialQuery);
            } else  {
                String[] parts = dbField.split("[.]");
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
                                selects.add(customSelect);
                            }
                        }
                        if (!aggregateValColumns.contains(dbField)) {
                            tj.add(jtext);
                        }
                    }
                }
            }
        }
        qOptions.setSelects(selects);
        for ( String temp : tj ) {
            joins.add(temp);
        }
        qOptions.getJoins().addAll(joins);
        if (!specialRequests.isEmpty()) {
            qOptions.setSpecialRequests(specialRequests);
            qOptions = dashboardService.processSpecialHandlingJoinsByModule(q.getQueryType(),qOptions);
        }
        return qOptions;
    }
}
