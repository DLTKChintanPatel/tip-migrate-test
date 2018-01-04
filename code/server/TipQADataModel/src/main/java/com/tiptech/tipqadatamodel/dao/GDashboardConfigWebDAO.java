/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.beust.jcommander.internal.Lists;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Hibernate;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author prashant
 */
@Repository("GDashboardConfigWebDAO")
@Transactional
public class GDashboardConfigWebDAO extends BaseDAO {
    
    @Deprecated
    public void createUserQuery(DashboardQueryDTO request) {
        //TODO fill values. Incomplete implementation. Remove annotation after completing.
        
        GDashboardConfigWeb userQuery = new GDashboardConfigWeb();
        Session session = sessionFactory.getCurrentSession();
        
        userQuery.setrStatus("Y");
        userQuery.setAlarmHigh(request.getHighAlarm());
        userQuery.setAlarmLow(request.getLowAlarm());
        userQuery.setDateModified(new Date());
        userQuery.setDescription("");
        userQuery.setDrillDownTable("");
        userQuery.setQuery(Hibernate.getLobCreator(session).createClob(request.getSqlQuery()));
        userQuery.setWhoModified(request.getLastModifiedBy());
        userQuery.setScheduleInterval(request.getFrequency());
        
        session.save(userQuery);
        
    }
    
    @Deprecated
    public boolean updateUserQuery(DashboardQueryDTO request) {
        //TODO confirm after implementing createQuery. Might need changes.
        
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE G_DASHBOARD_CONFIG_WEB  ");
        sql.append("SET QUERY = :query ");
        sql.append("WHERE G_DASHBOARD_CONFIG_WEB_PK = :gDashboardConfigWebPk ");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("query", request.getSqlQuery());
        return query.executeUpdate() > 0;
    }
    
    
    public String deactivateDashboardWebQuery(String query) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDashboardConfigWeb.class);
        cr.add(Restrictions.eq("query", query));
        GDashboardConfigWeb gDashboardConfigWeb = (GDashboardConfigWeb) cr.uniqueResult();
        
        gDashboardConfigWeb.setrStatus("l");
        session.update(gDashboardConfigWeb);
        
        return gDashboardConfigWeb.getItemId();
    }
    
    public List<GDashboardConfigWeb> getQueries(String loginId, String businessUnit) {
        
        //SELECT config.* FROM G_DASHBOARD_USER_WEB AS user 
        //LEFT JOIN G_DASHBOARD_CONFIG_WEB AS config ON G_DASHBOARD_USER_WEB.ITEM_ID = G_DASHBOARD_CONFIG_WEB.ITEM_ID 
        // WHERE G_DASHBOARD_USER_WEB.LOGINID = '' AND G_DASHBOARD_USER_WEB.BUSINESS_UNIT = '' ORDER BY DISPLAY_ORDER
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G_DASHBOARD_CONFIG_WEB.*, " +
                    " FROM G_DASHBOARD_USER_WEB " +
                    " JOIN G_DASHBOARD_CONFIG_WEB " +
                    " ON G_DASHBOARD_USER_WEB.ITEM_ID = G_DASHBOARD_CONFIG_WEB.ITEM_ID " +
                    " WHERE G_DASHBOARD_USER_WEB.LOGINID = ':loginId'\n" +
                    " AND G_DASHBOARD_USER_WEB.BUSINESS_UNIT = :businessUnit \n" +
                    " ORDER BY DISPLAY_ORDER");
            
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(GDashboardConfigWeb.class);
        
        query.setParameter("businessUnit", businessUnit);
        return query.list();
    }
}   
