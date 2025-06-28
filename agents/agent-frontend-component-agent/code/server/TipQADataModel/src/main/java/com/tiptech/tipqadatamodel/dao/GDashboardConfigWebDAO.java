// LINT_TAG 2C62A7E4DB9D0EE2A8F46640A86A0C3F0EEA8C98F019697AE2E69282FCB82FE8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.beust.jcommander.internal.Lists;
import com.beust.jcommander.internal.Maps;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import com.tiptech.tipqadatamodel.dto.DashboardResponseDTO;
import com.tiptech.tipqadatamodel.dto.GDashboardConfigListForCreateDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SqlValidationResult;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.SqlSecurityUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Hibernate;
import org.hibernate.LobHelper;
import org.hibernate.Session;
import org.hibernate.jpa.internal.util.LogHelper;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

/**
 *
 * @author prashant
 */
@Repository("GDashboardConfigWebDAO")
@Transactional
public class GDashboardConfigWebDAO extends BaseDAO {

    final static Logger LOGGER = LogManager.getLogger(GDashboardConfigWebDAO.class);

    @Autowired
    UtilDAO utilDAO;

    @Autowired
    DateUtils dateUtils;

    @Deprecated
    public void createUserQuery(DashboardQueryDTO request) {
        //TODO fill values. Incomplete implementation. Remove annotation after completing.

        GDashboardConfigWeb userQuery = new GDashboardConfigWeb();
        Session session = sessionFactory.getCurrentSession();
        userQuery.setrStatus("A");
        userQuery.setAlarmHigh(new Long(request.getHighAlarm()));
        userQuery.setAlarmLow(new Long(request.getLowAlarm()));
        userQuery.setDateModified(dateUtils.getCurrentUTCDate());
        userQuery.setDescription("");
        userQuery.setDrilldownTable("");
        userQuery.setQuery(session.getLobHelper().createClob(request.getSqlQuery()));
        userQuery.setWhoModified(request.getLastModifiedBy());
        userQuery.setScheduleInterval(request.getFrequency());
        session.save(userQuery);

    }

    @Deprecated
    public boolean updateUserQuery(DashboardQueryDTO request) {
        //TODO confirm after implementing createQuery. Might need changes.
        
        // Validate SQL query for security before updating
        SqlValidationResult sqlValidationResult= SqlSecurityUtil.validateSelectQuery(request.getSqlQuery());
        if (!sqlValidationResult.isValid()) {
            LOGGER.warn("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
            throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
        }

        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE G_DASHBOARD_CONFIG_WEB  ");
        sql.append("SET QUERY = :query ");
        sql.append("WHERE G_DASHBOARD_CONFIG_WEB_PK = :gDashboardConfigWebPk ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("query", sqlValidationResult.getSanitizedQuery());
        return query.executeUpdate() > 0;
    }


    public long deactivateDashboardWebQuery(long queryId) {
        //TODO should work on item_id ideally

        Session session = sessionFactory.getCurrentSession();
        GDashboardConfigWeb gDashboardConfigWeb = getDashboardQuery(queryId);
        gDashboardConfigWeb.setrStatus("I");

        session.update(gDashboardConfigWeb);

        return gDashboardConfigWeb.getItemId();
    }


    public GDashboardConfigWeb getDashboardQuery(String query) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "query", query));
        return querySingle(session, GDashboardConfigWeb.class, conditions);
    }

    public GDashboardConfigWeb getDashboardWebQuery(long gDashboardConfigWebPk) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gDashboardConfigWebPk", gDashboardConfigWebPk));
        return querySingle(session, GDashboardConfigWeb.class, conditions);
    }

    public GDashboardConfigWeb getDashboardQuery(long itemId) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "itemId", itemId));
        return querySingle(session, GDashboardConfigWeb.class, conditions);
    }

    public List<GDashboardConfigWeb> getQueries() {
        
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        return  queryList(GDashboardConfigWeb.class, conditions, session);
    }

    public List<Object[]> executeQuery(String queryStr, QueryOptionsDTO qOptions) {
        // Validate SQL query for security before execution
        SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(queryStr);
        if (!sqlValidationResult.isValid()) {
            LOGGER.warn("Invalid SQL query rejected during execution: {}", sqlValidationResult.getMessage());
            throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());
        if (!isNull(qOptions)) {
            Map<String, List> vars = qOptions.getLists();
            for (String key : vars.keySet()) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for (String key : dates.keySet()) {
                query.setParameter(key, dates.get(key));
            }
        }
        return query.list();
    }

    public Long getAggregateValue(String queryStr, QueryOptionsDTO qOptions) {
        Session session = sessionFactory.getCurrentSession();
        return getAggregateValue(queryStr, qOptions, session);
    }

    public Long getAggregateValue(String queryStr, QueryOptionsDTO qOptions, String executeBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getAggregateValue(queryStr, qOptions, session, executeBusinessUnit);
    }

    public Long getAggregateValue(String queryStr, QueryOptionsDTO qOptions, Session session) {
        return getAggregateValue(queryStr, qOptions, session, null);
    }
    public Long getAggregateValue(String queryStr, QueryOptionsDTO qOptions, Session session, String executeBusinessUnit) {
        NativeQuery query = session.createNativeQuery(queryStr);
        if(!isNull(qOptions)) {
            Map<String, List> vars = qOptions.getLists();
            for (String key : vars.keySet()) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for (String key : dates.keySet()) {
                query.setParameter(key, dates.get(key));
            }
        }

        if(queryStr.contains(":executeBu") && !StringHelper.isNullorEmpty(executeBusinessUnit)) {
            query.setParameter("executeBu", executeBusinessUnit);
        }

        LOGGER.debug("Attempting to execute query to get aggregate value :" +query);
        Long value = 0L;
        try {
            Object aggregateValue = query.uniqueResult();
            if (aggregateValue!=null) {
                value = (((Number)aggregateValue).longValue());
            }
        } catch (Exception ex) {
            ex.printStackTrace();
            LOGGER.error("Error executing query to get aggregate value." + ex.getStackTrace());
        }
        return value;
    }
    
    public void saveDashboardValue(long itemId, String fieldName, List<Long> columnList, List<Object[]> records, Long value, BigDecimal slope, Date curDate) {
                
        Session session = sessionFactory.getCurrentSession();
        GDashboardValueWeb valueWeb = new GDashboardValueWeb();
        valueWeb.setItemId(itemId);
        valueWeb.setSnapshotDatetime(curDate);
        valueWeb.setValue(value);        
        
        Map<String, Object> valueMap = Maps.newHashMap();
        valueMap.put("columnList", columnList);
        valueMap.put("values", records);

        try {
            valueWeb.setDrilldownValue(sessionFactory.getCurrentSession().getLobHelper()
                    .createClob( new ObjectMapper().writeValueAsString(valueMap)));
        } catch (Exception e) {
            LOGGER.error("Error creating json for DrilldownValue clob", e);
        }

        valueWeb.setFieldName(fieldName);
        valueWeb.setSlope(slope);

        session.save(valueWeb);
    }

    public GDashboardConfigWeb getQuery(long dashboardConfigWebPk) {
            Session session = sessionFactory.getCurrentSession();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "gDashboardConfigWebPk", dashboardConfigWebPk));
            return querySingle(session, GDashboardConfigWeb.class, conditions);

    }

    public Long saveQuery(String loginId, DashboardQueryDTO query) {
        GDashboardConfigWeb gDashboardConfigWeb = new GDashboardConfigWeb();
        ZNextId zNextId = getNext("G_DASHBOARD_CONFIG_WEB", "N/A", "ITEMID");
        gDashboardConfigWeb.setItemId(zNextId.getNextId());
        gDashboardConfigWeb.setScheduleInterval(query.getScheduleInterval());
        gDashboardConfigWeb.setScheduleIntervalTime(String.valueOf(query.getScheduleIntervalTime()));
        gDashboardConfigWeb.setScheduleType(query.getScheduleType());
        gDashboardConfigWeb.setDescription(query.getDescription());
        gDashboardConfigWeb.setrStatus("A");
        gDashboardConfigWeb.setDateModified(utilDAO.getCurrentUTCDate());
        gDashboardConfigWeb.setWhoModified(loginId);
        gDashboardConfigWeb.setIsDefined(query.getIsDefined());
        gDashboardConfigWeb.setDrilldownTable(query.getDrillDownTable());
        gDashboardConfigWeb.setHighAlertNotiTemplatePk(query.getHighAlertNotiTemplatePk());
        gDashboardConfigWeb.setLowAlertNotiTemplatePk(query.getLowAlertNotiTemplatePk());

        setLimitValues(gDashboardConfigWeb, query);

        if("T".equals(query.getIsDefined())){
        Map<String, Object> queryMap = Maps.newHashMap();
        if (query.getConditions() != null) {
            try {
                queryMap.put("conditions", query.getConditions());
            } catch (Exception e) {
                LOGGER.info("Error writing 'conditions' as clob/string ", e);
            }
        }
        if(!StringHelper.isNullorEmpty(query.getQueryType())){
            queryMap.put("queryType", query.getQueryType());
        }
            gDashboardConfigWeb.setAggregateFunction(query.getAggregateFunction());
            gDashboardConfigWeb.setAggregateColumn(query.getAggregateColumn());
            gDashboardConfigWeb.setExecuteBusinessUnit(query.getBusinessUnit());
            queryMap.put("aggregateFunction", query.getAggregateFunction());
            queryMap.put("aggregateColumn", query.getAggregateColumn());
        queryMap.put("columnList", query.getColumnList());
        queryMap.put("executeBusinessUnit", query.getBusinessUnit());
        try {
            gDashboardConfigWeb.setQuery(sessionFactory.getCurrentSession().getLobHelper()
                    .createClob( new ObjectMapper().writeValueAsString(queryMap)));
        } catch (Exception e) {
            LOGGER.error("Error creating json for query clob", e);
        }
        }else{
            // Validate SQL query for security before storing
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(query.getSqlQuery());
            if (!sqlValidationResult.isValid()) {
                LOGGER.warn("Invalid SQL query rejected during save: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }
            gDashboardConfigWeb.setQuery(sessionFactory.getCurrentSession().getLobHelper()
                    .createClob(sqlValidationResult.getSanitizedQuery()));
            gDashboardConfigWeb.setExecuteBusinessUnit(query.getBusinessUnit());
        }
        try {
            return (Long)sessionFactory.getCurrentSession().save(gDashboardConfigWeb);
        } catch (Exception e) {
            LOGGER.error("Error saving dataset", e);

        }
        return null;
    }

    public boolean updateUserQuery(DashboardQueryDTO query, String loginId, long getgDashboardConfigWebPk) {
        GDashboardConfigWeb gDashboardConfigWeb = getQuery(getgDashboardConfigWebPk);
        boolean isScheduleTypeChange = false;
        if(!query.getScheduleType().equals(gDashboardConfigWeb.getScheduleType())){
            isScheduleTypeChange = true;
        }
        gDashboardConfigWeb.setItemId(query.getQueryId());
//		gDashboardConfigWeb.setNextStartTime(query.getNextStartTime());
//		gDashboardConfigWeb.setLastRunTime(query.getLastRunTime());
        gDashboardConfigWeb.setrStatus("A");
        gDashboardConfigWeb.setScheduleInterval(query.getScheduleInterval()); //?
        gDashboardConfigWeb.setScheduleIntervalTime(String.valueOf(query.getScheduleIntervalTime())); //?
        gDashboardConfigWeb.setScheduleType(query.getScheduleType());
        gDashboardConfigWeb.setDescription(query.getDescription());
        gDashboardConfigWeb.setWhoModified(loginId);
        gDashboardConfigWeb.setDateModified(utilDAO.getCurrentUTCDate());
        gDashboardConfigWeb.setDrilldownTable(query.getDrillDownTable());
        gDashboardConfigWeb.setHighAlertNotiTemplatePk(query.getHighAlertNotiTemplatePk());
        gDashboardConfigWeb.setLowAlertNotiTemplatePk(query.getLowAlertNotiTemplatePk());

        setLimitValues(gDashboardConfigWeb, query);

        if("T".equals(query.getIsDefined())){
        Map<String, Object> queryMap = Maps.newHashMap();
        if (query.getConditions() != null) {
            try {
                queryMap.put("conditions", query.getConditions());
            } catch (Exception e) {
                LOGGER.error("Error writing 'conditions' as clob/string ", e);
            }
        }
        if(!StringHelper.isNullorEmpty(query.getQueryType())){
            queryMap.put("queryType", query.getQueryType());
        }
            gDashboardConfigWeb.setAggregateFunction(query.getAggregateFunction());
            gDashboardConfigWeb.setAggregateColumn(query.getAggregateColumn());
            queryMap.put("aggregateFunction", query.getAggregateFunction());
            queryMap.put("aggregateColumn", query.getAggregateColumn());
        queryMap.put("columnList", query.getColumnList());
        queryMap.put("executeBusinessUnit", query.getBusinessUnit());
        try {
            gDashboardConfigWeb.setQuery(sessionFactory.getCurrentSession().getLobHelper()
                    .createClob(new ObjectMapper().writeValueAsString(queryMap)));
            if(isScheduleTypeChange){
                deleteGDashboardValue(gDashboardConfigWeb.getItemId());
            }
            
        } catch (Exception e) {
            LOGGER.error("Error creating json for query clob", e);

        }
        }else{
            // Validate SQL query for security before updating
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(query.getSqlQuery());
            if (!sqlValidationResult.isValid()) {
                LOGGER.warn("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }
            gDashboardConfigWeb.setQuery(sessionFactory.getCurrentSession().getLobHelper()
                    .createClob(sqlValidationResult.getSanitizedQuery()));
            gDashboardConfigWeb.setExecuteBusinessUnit(query.getBusinessUnit());
        }


        return saveOrUpdate(gDashboardConfigWeb);
    }
    
    public void deleteGDashboardValue(long itemId){
        StringBuilder sql = new StringBuilder(512);
        sql.append("DELETE FROM G_DASHBOARD_VALUE_WEB\n");
        sql.append("WHERE ITEM_ID = :itemId \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("itemId", itemId);
        query.executeUpdate();
    }
    

    public GDashboardValueWeb getChartValue(Long gDashboardValueWebPK) {
        Session session = sessionFactory.getCurrentSession();
        try {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gDashboardValueWebPk", gDashboardValueWebPK));
        return querySingle(session, GDashboardValueWeb.class, conditions);
        } catch (Exception e) {
            LOGGER.error(e);
        }
        return null;
    }

    public List<GDashboardConfigWeb> getScheduledJobs() {
        Session session = sessionFactory.getCurrentSession();
        try {
            Date curDate = utilDAO.getCurrentUTCDate();
            LOGGER.info("Getting jobs scheduled later than.. " + curDate);
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GDashboardConfigWeb> criteria = builder.createQuery(GDashboardConfigWeb.class);
            Root<GDashboardConfigWeb> root = criteria.from(GDashboardConfigWeb.class);
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(builder.or(
                builder.lessThan(root.get("nextStartTime"), curDate),
                builder.isNull(root.get("nextStartTime"))
            ));
            predicates.add(builder.equal(root.get("rStatus"), "A"));

            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            return session.createQuery(criteria).getResultList();
        } catch (Exception e) {
            LOGGER.error("Error fetching scheduled jobs", e);
        }
        return Lists.newArrayList();
    }

    private void setLimitValues(GDashboardConfigWeb gDashboardConfigWeb, DashboardQueryDTO query){
        gDashboardConfigWeb.setAlarmHigh(new Long(query.getHighAlarm()));
        gDashboardConfigWeb.setAlarmLow(new Long(query.getLowAlarm()));
        gDashboardConfigWeb.setAlertHigh(new Long(query.getHighAlert()));
        gDashboardConfigWeb.setAlertLow(new Long(query.getLowAlert()));
        gDashboardConfigWeb.setTrendHigh(query.getTrendHigh());
        gDashboardConfigWeb.setTrendLow(query.getTrendLow());
        gDashboardConfigWeb.setPointsToPlot(query.getPointsToPlot());
        gDashboardConfigWeb.setPointsToSave(query.getPointsToSave());
    }

    public List<GDashboardConfigListForCreateDTO> getActiveGDashboardConfigWebList() {
        List<GDashboardConfigListForCreateDTO> result = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G_DASHBOARD_CONFIG_WEB.ITEM_ID, \n" +
                "       G_DASHBOARD_CONFIG_WEB.DESCRIPTION \n" +
                "   FROM G_DASHBOARD_CONFIG_WEB G_DASHBOARD_CONFIG_WEB\n" +
                "       WHERE G_DASHBOARD_CONFIG_WEB.R_STATUS = :rStatus");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("rStatus", "A");
        List<Object[]> queryResult = query.list();
        for (Object item[] : queryResult) {
            result.add(new GDashboardConfigListForCreateDTO(item));
        }
        return result;
    }

    public List<GDashboardValueWeb> getAllGDashboardValueRecordForItem(long itemId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "itemId", itemId));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "gDashboardValueWebPk"));
        List<GDashboardValueWeb> gDashboardValueWebList = queryList(GDashboardValueWeb.class, conditions, orders, session);
        return gDashboardValueWebList;
    }

    public DashboardResponseDTO getQueryWithNotificationTemplate(long dashboardConfigWebPk) throws IOException, SQLException {
        DashboardResponseDTO dashboardResponseDTO = new DashboardResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G_DASHBOARD_CONFIG_WEB.ITEM_ID, \n" +
                "   G_DASHBOARD_CONFIG_WEB.DESCRIPTION, \n" +
                "   G_DASHBOARD_CONFIG_WEB.ALERT_HIGH, \n" +
                "   G_DASHBOARD_CONFIG_WEB.ALERT_LOW, \n" +
                "   G_DASHBOARD_CONFIG_WEB.ALARM_HIGH, \n" +
                "   G_DASHBOARD_CONFIG_WEB.ALARM_LOW, \n" +
                "   G_DASHBOARD_CONFIG_WEB.R_STATUS, \n" +
                "   G_DASHBOARD_CONFIG_WEB.DRILLDOWN_TABLE, \n" +
                "   G_DASHBOARD_CONFIG_WEB.G_DASHBOARD_CONFIG_WEB_PK, \n" +
                "   G_DASHBOARD_CONFIG_WEB.QUERY, \n" +
                "   G_DASHBOARD_CONFIG_WEB.WHO_MODIFIED, \n" +
                "   G_DASHBOARD_CONFIG_WEB.DATE_MODIFIED, \n" +
                "   G_DASHBOARD_CONFIG_WEB.SCHEDULE_TYPE, \n" +
                "   G_DASHBOARD_CONFIG_WEB.SCHEDULE_INTERVAL, \n" +
                "   G_DASHBOARD_CONFIG_WEB.SCHEDULE_INTERVAL_TIME, \n" +
                "   G_DASHBOARD_CONFIG_WEB.TREND_HIGH, \n" +
                "   G_DASHBOARD_CONFIG_WEB.TREND_LOW, \n" +
                "   G_DASHBOARD_CONFIG_WEB.POINTS_TO_PLOT, \n" +
                "   G_DASHBOARD_CONFIG_WEB.POINTS_TO_SAVE, \n" +
                "   G_DASHBOARD_CONFIG_WEB.IS_DEFINED, \n" +
                "   G_DASHBOARD_CONFIG_WEB.EXECUTE_BUSINESS_UNIT, \n" +
                "   G_DASHBOARD_CONFIG_WEB.HIGH_ALERT_NOTI_TEMPLATE_PK, \n" +
                "   G_DASHBOARD_CONFIG_WEB.LOW_ALERT_NOTI_TEMPLATE_PK, \n" +
                "   G_NOTIFICATION_TEMPLATE_1.DESCRIPTION DESCRIPTION_1, \n" +
                "   G_NOTIFICATION_TEMPLATE_2.DESCRIPTION DESCRIPTION_2\n" +
                " FROM G_DASHBOARD_CONFIG_WEB G_DASHBOARD_CONFIG_WEB\n" +
                "   LEFT JOIN G_NOTIFICATION_TEMPLATE G_NOTIFICATION_TEMPLATE_1\n" +
                "       ON G_NOTIFICATION_TEMPLATE_1.G_NOTIFICATION_TEMPLATE_PK = G_DASHBOARD_CONFIG_WEB.HIGH_ALERT_NOTI_TEMPLATE_PK \n" +
                "   LEFT JOIN G_NOTIFICATION_TEMPLATE G_NOTIFICATION_TEMPLATE_2\n" +
                "       ON G_NOTIFICATION_TEMPLATE_2.G_NOTIFICATION_TEMPLATE_PK = G_DASHBOARD_CONFIG_WEB.LOW_ALERT_NOTI_TEMPLATE_PK \n" +
                " WHERE G_DASHBOARD_CONFIG_WEB.G_DASHBOARD_CONFIG_WEB_PK = :dashboardConfigWebPk \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("dashboardConfigWebPk", dashboardConfigWebPk);
        Object[] queryResult = (Object[]) query.uniqueResult();
        if (!isNull(queryResult)) {
            dashboardResponseDTO = new DashboardResponseDTO(queryResult);
        }
        return dashboardResponseDTO;
    }
}
