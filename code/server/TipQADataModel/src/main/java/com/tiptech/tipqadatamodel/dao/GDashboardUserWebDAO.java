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
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("itemId", itemId);
        return query.executeUpdate() > 0;
    }

    public List<GDashboardValueWeb> getgDashboardValueWeb(long itemId, String fieldName) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT ITEM_ID, SNAPSHOT_DATETIME, VALUE, G_DASHBOARD_VALUE_WEB_PK, FIELDNAME from G_DASHBOARD_VALUE_WEB ");
        sql.append(" WHERE ITEM_ID = :itemId ");
        if (fieldName != null) {
            sql.append(" AND FIELDNAME = :fieldName ");
        }        
        sql.append(" ORDER BY SNAPSHOT_DATETIME ASC ");
        NativeQuery query = session.createNativeQuery(sql.toString());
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
        String sql = """
            WITH MaxDashboardValues AS (
                SELECT ITEM_ID,
                       MAX(SNAPSHOT_DATETIME) AS MAX_DATE,
                       MAX(G_DASHBOARD_VALUE_WEB_PK) AS MAX_PK
                FROM G_DASHBOARD_VALUE_WEB %s
                GROUP BY ITEM_ID
            ),
            FilteredDashboardValues AS (
                SELECT GDVW.ITEM_ID,
                       GDVW.SLOPE,
                       GDVW.VALUE,
                       GDVW.G_DASHBOARD_VALUE_WEB_PK
                FROM G_DASHBOARD_VALUE_WEB GDVW %s
                INNER JOIN MaxDashboardValues GDVW_2
                    ON GDVW.ITEM_ID = GDVW_2.ITEM_ID
                    AND GDVW.SNAPSHOT_DATETIME = GDVW_2.MAX_DATE
                    AND GDVW.G_DASHBOARD_VALUE_WEB_PK = GDVW_2.MAX_PK
            )
            SELECT
                G_DASHBOARD_USER_WEB.G_DASHBOARD_USER_WEB_PK,
                G_DASHBOARD_USER_WEB.ITEM_ID,
                G_DASHBOARD_USER_WEB.LOGINID,
                G_DASHBOARD_USER_WEB.DISPLAY_ORDER,
                G_DASHBOARD_CONFIG_WEB.DESCRIPTION,
                G_DASHBOARD_CONFIG_WEB.ALERT_HIGH,
                G_DASHBOARD_CONFIG_WEB.ALERT_LOW,
                G_DASHBOARD_CONFIG_WEB.ALARM_HIGH,
                G_DASHBOARD_CONFIG_WEB.ALARM_LOW,
                G_DASHBOARD_CONFIG_WEB.TREND_HIGH,
                G_DASHBOARD_CONFIG_WEB.TREND_LOW,
                G_DASHBOARD_CONFIG_WEB.DRILLDOWN_TABLE,
                G_DASHBOARD_CONFIG_WEB.IS_DEFINED,
                FilteredDashboardValues.SLOPE,
                FilteredDashboardValues.VALUE,
                FilteredDashboardValues.G_DASHBOARD_VALUE_WEB_PK,
                G_DASHBOARD_USER_WEB.EMAIL_ON_ALERT_HIGH,
                G_DASHBOARD_USER_WEB.EMAIL_ON_ALERT_LOW,
                G_DASHBOARD_USER_WEB.EMAIL_SENT
            FROM G_DASHBOARD_USER_WEB %s
            INNER JOIN G_DASHBOARD_CONFIG_WEB %s
                ON G_DASHBOARD_USER_WEB.ITEM_ID = G_DASHBOARD_CONFIG_WEB.ITEM_ID
                AND G_DASHBOARD_CONFIG_WEB.R_STATUS = 'A'
            LEFT JOIN FilteredDashboardValues
                ON G_DASHBOARD_USER_WEB.ITEM_ID = FilteredDashboardValues.ITEM_ID
            WHERE G_DASHBOARD_USER_WEB.LOGINID = :loginId
            %s
            ORDER BY G_DASHBOARD_USER_WEB.DISPLAY_ORDER
        """;
        String itemIdCondition = itemId != null ? " AND G_DASHBOARD_USER_WEB.ITEM_ID = :itemId" : "";
        sql = sql.formatted(
                getNolockString(),      // For G_DASHBOARD_VALUE_WEB
                getNolockString(),      // For G_DASHBOARD_VALUE_WEB
                getNolockString(),      // For G_DASHBOARD_USER_WEB
                getNolockString(),      // For G_DASHBOARD_CONFIG_WEB
                itemIdCondition
        );

        Session session = sessionFactory.getCurrentSession();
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

    public List<GDashboardUserWeb> getGDashboardUserWebForUserByItemId(String loginId, Long itemId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "itemId", itemId));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        List<GDashboardUserWeb> gDashboardUserWebList = queryList(GDashboardUserWeb.class, conditions, session);
        return gDashboardUserWebList;
    }

}
