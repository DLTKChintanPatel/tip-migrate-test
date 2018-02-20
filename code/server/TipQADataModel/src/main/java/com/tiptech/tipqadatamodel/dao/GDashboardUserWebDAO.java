/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import java.util.List;

import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;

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
        Criteria cr = session.createCriteria(GDashboardValueWeb.class);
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

}
