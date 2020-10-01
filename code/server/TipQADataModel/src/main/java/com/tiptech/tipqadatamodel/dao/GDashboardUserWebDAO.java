// LINT_TAG 7516A1A7B959D51EA92F15DF8DB1F0713144C956DF67545F2B4EE4747EBC068
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import java.util.List;

import com.tiptech.tipqadatamodel.domain.GDashboardUserWeb;
import com.tiptech.tipqadatamodel.dto.DashboardTrendDataDTO;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.Objects;

/**
 *
 * @author prashant
 */
@Repository(value = "GDashboardUserWebDAO")
@Transactional
public class GDashboardUserWebDAO extends BaseDAO {
    
    public boolean deleteRecordFromUserWeb(long itemId) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("DELETE FROM G_DASHBOARD_USER_WEB ");
        sql.append("WHERE ITEM_ID = :itemId ");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("itemId", itemId);
        return query.executeUpdate() > 0;
    }

    public List<GDashboardValueWeb> getgDashboardValueWeb(long itemId, String fieldName) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT ITEM_ID, SNAPSHOT_DATETIME, VALUE, G_DASHBOARD_VALUE_WEB_PK, FIELDNAME from G_DASHBOARD_VALUE_WEB ");
        sql.append(" WHERE ITEM_ID = :itemId ");
        if (fieldName != null) {
            sql.append(" AND FIELD_NAME = :fieldName ");
        }        
        sql.append(" ORDER BY SNAPSHOT_DATETIME ASC ");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("itemId", itemId);
        if (fieldName != null) {
            query.setParameter("fieldName", fieldName);
        } 
        List<GDashboardValueWeb> response = new ArrayList<>();
        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            GDashboardValueWeb dashboardValueWeb = new GDashboardValueWeb();
            dashboardValueWeb.setItemId(((BigDecimal) item[0]).longValue());
            dashboardValueWeb.setSnapshotDatetime((Date) item[1]);
            dashboardValueWeb.setValue((item[2] != null) ? ((BigDecimal) item[2]).longValue() : null);
            dashboardValueWeb.setgDashboardValueWebPk(((BigDecimal) item[3]).longValue());
            dashboardValueWeb.setFieldName((item[4] != null) ? ((String) item[4]) : null);
            response.add(dashboardValueWeb);
        }
        return response;
    }



    public List<DashboardTrendDataDTO> getDashBoardTrendValueListForUser(String loginId, Long itemId) {
        List<DashboardTrendDataDTO> result = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G_DASHBOARD_USER_WEB.G_DASHBOARD_USER_WEB_PK, \n" +
                "   G_DASHBOARD_USER_WEB.ITEM_ID, \n" +
                "   G_DASHBOARD_USER_WEB.LOGINID, \n" +
                "   G_DASHBOARD_USER_WEB.DISPLAY_ORDER, \n" +
                "   G_DASHBOARD_CONFIG_WEB.DESCRIPTION, \n" +
                "   G_DASHBOARD_CONFIG_WEB.ALERT_HIGH, \n" +
                "   G_DASHBOARD_CONFIG_WEB.ALERT_LOW, \n" +
                "   G_DASHBOARD_CONFIG_WEB.ALARM_HIGH, \n" +
                "   G_DASHBOARD_CONFIG_WEB.ALARM_LOW, \n" +
                "   G_DASHBOARD_CONFIG_WEB.TREND_HIGH, \n" +
                "   G_DASHBOARD_CONFIG_WEB.TREND_LOW, \n" +
                "   G_DASHBOARD_CONFIG_WEB.DRILLDOWN_TABLE, \n" +
                "   G_DASHBOARD_CONFIG_WEB.IS_DEFINED, \n" +
                "   G_DASHBOARD_VALUE_WEB.SLOPE, \n" +
                "   G_DASHBOARD_VALUE_WEB.VALUE, \n" +
                "   G_DASHBOARD_VALUE_WEB.G_DASHBOARD_VALUE_WEB_PK, \n" +
                "   G_DASHBOARD_USER_WEB.EMAIL_ON_ALERT_HIGH, \n" +
                "   G_DASHBOARD_USER_WEB.EMAIL_ON_ALERT_LOW, \n" +
                "   G_DASHBOARD_USER_WEB.EMAIL_SENT \n" +
                " FROM G_DASHBOARD_USER_WEB G_DASHBOARD_USER_WEB\n" +
                "   INNER JOIN G_DASHBOARD_CONFIG_WEB G_DASHBOARD_CONFIG_WEB\n" +
                "       ON G_DASHBOARD_USER_WEB.ITEM_ID = G_DASHBOARD_CONFIG_WEB.ITEM_ID \n" +
                "           AND G_DASHBOARD_CONFIG_WEB.R_STATUS = 'A'" +
                "   LEFT JOIN (SELECT GDVW.ITEM_ID, GDVW.SLOPE, GDVW.VALUE, GDVW.G_DASHBOARD_VALUE_WEB_PK  \n" +
                "              FROM G_DASHBOARD_VALUE_WEB GDVW \n" +
                "               INNER JOIN (SELECT ITEM_ID, " +
                "                                 MAX(SNAPSHOT_DATETIME) MAX_DATE, " +
                "                                 MAX(G_DASHBOARD_VALUE_WEB_PK) MAX_PK \n" +
                "                           FROM G_DASHBOARD_VALUE_WEB \n" +
                "                               GROUP BY ITEM_ID)  GDVW_2 \n" +
                "                   ON GDVW.ITEM_ID = GDVW_2.ITEM_ID \n" +
                "                   AND GDVW.SNAPSHOT_DATETIME = GDVW_2.MAX_DATE \n" +
                "                   AND GDVW.G_DASHBOARD_VALUE_WEB_PK = GDVW_2.MAX_PK) G_DASHBOARD_VALUE_WEB \n" +
                "       ON G_DASHBOARD_USER_WEB.ITEM_ID = G_DASHBOARD_VALUE_WEB.ITEM_ID \n" +
                " WHERE G_DASHBOARD_USER_WEB.LOGINID = :loginId \n");
        if(!Objects.isNull(itemId)){
            sql.append(" AND G_DASHBOARD_USER_WEB.ITEM_ID = :itemId");
        }
        sql.append(addOrderByDisplayOrderClause());
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        if(!Objects.isNull(itemId)){
            query.setParameter("itemId", itemId);
        }
        List<Object[]> queryResult = query.list();
        for (Object item[] : queryResult) {
            result.add(new DashboardTrendDataDTO(item));
        }
        return result;
    }

    public void deleteDashboardUserWebForUser(long gDashboardUserWebPk, String loginId) throws Exception {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gDBUserWebPk", gDashboardUserWebPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        List<GDashboardUserWeb> gDashboardUserWebList = queryList(GDashboardUserWeb.class, conditions, session);

        for (GDashboardUserWeb gDashboardUserWeb : gDashboardUserWebList) {
            session.delete(gDashboardUserWeb);
        }
    }

    public List<GDashboardUserWeb> getGDashboardValueWebForUser(String loginId ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "displayOrder"));
        List<GDashboardUserWeb> gDashboardUserWebList = queryList(GDashboardUserWeb.class, conditions, orders, session);
        return gDashboardUserWebList;
    }

    public List<GDashboardUserWeb> getGDashboardUserWebByItemId(Long itemId ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "itemId", itemId));
        List<GDashboardUserWeb> gDashboardUserWebList = queryList(GDashboardUserWeb.class, conditions, session);
        return gDashboardUserWebList;
    }

    public String addOrderByDisplayOrderClause(){
        return " ORDER BY G_DASHBOARD_USER_WEB.DISPLAY_ORDER";
    }

    public List<GDashboardUserWeb> getGDashboardUserWebForUserByItemId(String loginId, Long itemId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "itemId", itemId));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        List<GDashboardUserWeb> gDashboardUserWebList = queryList(GDashboardUserWeb.class, conditions, session);
        return gDashboardUserWebList;
    }

}
