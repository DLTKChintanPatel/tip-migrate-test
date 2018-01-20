/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.beust.jcommander.internal.Lists;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author prashant
 */
@Repository("GDashboardChartDAO")
@Transactional
public class GDashboardChartDAO extends BaseDAO{
    
    public void assignChart(GDashboardChart chart) {
        Session session = sessionFactory.getCurrentSession();
        session.save(chart);
        return;
    }
    
    public boolean removeChartFromDashboard(String loginId, Long chartId, boolean removeFromInternal, boolean removeFromSupplier) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE G_DASHBOARD_CHART  ");
        if (removeFromInternal) {
            sql.append("SET INTERNAL_DASHBOARD = '0' ");
        }  
        
        if (removeFromSupplier) {
            sql.append("SET SUPPLIER_DASHBOARD = '0' ");
        }
        
        sql.append(" AND R_STATUS = '0' ");
        sql.append("WHERE CHART_ID = :chartId AND WHO_MODIFIED = :loginId");
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        query.setParameter("chartId", chartId);
        query.setParameter("loginId", loginId);
        
        return query.executeUpdate() > 0;
    }
    
    public List<GDashboardChart> getInternalCharts(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDashboardChart.class);
        
        cr.add(
                Restrictions.and(
                        Restrictions.eq("R_STATUS", "1"), 
                        Restrictions.or(
                                Restrictions.eq("WHO_MODIFIED", loginId), 
                                Restrictions.eq("INTERNAL_DASHBOARD", "1"))));
        return cr.list();
    }
    
    public List<GDashboardChart> getCharts(String loginId, boolean getSupplierCharts, boolean getInternalCharts) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDashboardChart.class);
        cr.addOrder(Order.asc("rStatus"));
        
  /*      if (getInternalCharts) {
            cr.add(Restrictions.eq("INTERNAL_DASHBOARD", "1"));
            cr.add(Restrictions.eq("WHO_MODIFIED", loginId));
        } else if (getSupplierCharts) {
            cr.add(Restrictions.eq("SUPPLIER_DASHBOARD", "1"));
        }
        
        cr.add(Restrictions.eq("R_STATUS", "1"));*/
        return cr.list();
    }
    
	public boolean disableChart(Long chartId) {
		Session session = sessionFactory.getCurrentSession();
		Query query=session.createQuery("Update G_DASHBOARD_CHART set R_STATUS=:R_STATUS where CHART_ID=:CHART_ID");
		query.setParameter("R_STATUS", "N");
		query.setParameter("CHART_ID", chartId);
		return query.executeUpdate()>0;
	}

	public GDashboardChart getChart(Long chartId) {
		Session session = sessionFactory.getCurrentSession();
		Criteria cr=session.createCriteria(GDashboardChart.class);
		cr.add(Restrictions.eq("chartId",chartId));
		return (GDashboardChart) cr.list().get(0);
		
	}

	public boolean saveChart(GDashboardChart dashboardChart) {
		Session session = sessionFactory.getCurrentSession();
		boolean isSaved=false;
		Transaction tx=session.beginTransaction();
		session.persist(dashboardChart);
		isSaved=true;
		tx.commit();
		return isSaved;
	}
    
}
