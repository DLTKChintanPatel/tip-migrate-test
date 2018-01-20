/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.beust.jcommander.internal.Lists;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Hibernate;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author prashant
 */
@Repository("GDashboardConfigWebDAO")
@Transactional
public class GDashboardConfigWebDAO extends BaseDAO {
    
    @Autowired
    UtilDAO utilDAO;
    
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
        userQuery.setDrilldownTable("");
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
    
    
    public int deactivateDashboardWebQuery(long queryId) {
        //TODO should work on item_id ideally
        
        Session session = sessionFactory.getCurrentSession();
        GDashboardConfigWeb gDashboardConfigWeb = getDashboardQuery(queryId);
        gDashboardConfigWeb.setrStatus("l");

        session.update(gDashboardConfigWeb);
        
        return gDashboardConfigWeb.getItemId();
    }
    
    
    public GDashboardConfigWeb getDashboardQuery(String query) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDashboardConfigWeb.class);
        cr.add(Restrictions.eq("query", query));
        return  (GDashboardConfigWeb) cr.uniqueResult();
    }
    
    public GDashboardConfigWeb getDashboardQuery(long itemId) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDashboardConfigWeb.class);
        cr.add(Restrictions.eq("itemId", itemId));
        return  (GDashboardConfigWeb) cr.uniqueResult();
    }
    
    public List<GDashboardConfigWeb> getQueries() {
        
        //SELECT config.* FROM G_DASHBOARD_USER_WEB AS user 
        //LEFT JOIN G_DASHBOARD_CONFIG_WEB AS config ON G_DASHBOARD_USER_WEB.ITEM_ID = G_DASHBOARD_CONFIG_WEB.ITEM_ID 
        // WHERE G_DASHBOARD_USER_WEB.LOGINID = '' AND G_DASHBOARD_USER_WEB.BUSINESS_UNIT = '' ORDER BY DISPLAY_ORDER
        
//        StringBuilder sql = new StringBuilder(2048);
//        sql.append("SELECT G_DASHBOARD_CONFIG_WEB.*, " +
//                    " FROM G_DASHBOARD_USER_WEB " +
//                    " JOIN G_DASHBOARD_CONFIG_WEB " +
//                    " ON G_DASHBOARD_USER_WEB.ITEM_ID = G_DASHBOARD_CONFIG_WEB.ITEM_ID " +
//                    " WHERE G_DASHBOARD_USER_WEB.LOGINID = ':loginId'\n" +
//                    " AND G_DASHBOARD_USER_WEB.BUSINESS_UNIT = :businessUnit \n" +
//                    " ORDER BY DISPLAY_ORDER");
            
        return sessionFactory.getCurrentSession().createCriteria(GDashboardConfigWeb.class).addOrder(Order.asc("rStatus")).list();
        		
    }
    
    public List<Object[]> executeQuery(String query) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append(query);
        SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
        return sqlQuery.list();
    }
    
    public void saveDashboardValue(long itemId, String fieldName, List<Object[]> records) {
        
        GDashboardValueWeb valueWeb = new GDashboardValueWeb();
        valueWeb.setItemId(itemId);
        valueWeb.setSnapshotDatetime(utilDAO.getDBCurrentDate());
        valueWeb.setValue((long)records.size());
        valueWeb.setDrilldownValue(Hibernate.getLobCreator(sessionFactory.getCurrentSession()).createClob(records.toString()));
        valueWeb.setFieldName(fieldName);
                
        saveOrUpdate(valueWeb);
        return;
    }

	public GDashboardConfigWeb getQuery(long dashboardConfigWebPk) {
		Session session = sessionFactory.getCurrentSession();
		Criteria cr = session.createCriteria(GDashboardConfigWeb.class)
				.add(Restrictions.eq("gDashboardConfigWebPkNumber", dashboardConfigWebPk));
		return (GDashboardConfigWeb)cr.list().get(0);

	}

	public boolean saveQuery(GDashboardConfigWeb gDashboardConfigWeb) {
		Session session = sessionFactory.getCurrentSession();
		boolean success=false;
		Transaction tx = session.beginTransaction();
		session.saveOrUpdate(gDashboardConfigWeb);
		success=true;
		tx.commit();

		return success;
	}

	public boolean updateUserQuery(GDashboardConfigWeb gDashboardConfigWeb, long getgDashboardConfigWebPk) {
		Session session = sessionFactory.getCurrentSession();
		boolean success=false;
		Transaction tx = session.beginTransaction();
		session.saveOrUpdate(gDashboardConfigWeb);
		success=true;
		tx.commit();
		return success;
	}
}   
