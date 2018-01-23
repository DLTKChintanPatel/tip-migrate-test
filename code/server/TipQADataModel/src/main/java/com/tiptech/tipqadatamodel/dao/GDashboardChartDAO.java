/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.beust.jcommander.internal.Lists;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QTypeFields;
import com.tiptech.tipqadatamodel.dto.DashboardFieldDTO;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.transform.Transformers;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author prashant
 */
@Repository("GDashboardChartDAO")
@Transactional
public class GDashboardChartDAO extends BaseDAO {

    public void assignChart(GDashboardChart chart) {
        Session session = sessionFactory.getCurrentSession();
        session.saveOrUpdate(chart);
        return;
    }

    public boolean removeChartFromDashboard(String loginId, Long chartId, boolean removeFromInternal, boolean removeFromSupplier) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE G_DASHBOARD_CHART  ");
        if (removeFromInternal) {
            sql.append("SET INTERNAL_DASHBOARD = 'N' ");
        }

        if (removeFromSupplier) {
            sql.append("SET SUPPLIER_DASHBOARD = 'N' ");
        }

        sql.append(" AND R_STATUS = 'N' ");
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
                        Restrictions.eq("rStatus", "Y"),
                        Restrictions.or(
                                Restrictions.eq("whoModified", loginId),
                                Restrictions.eq("internalDashboard", "Y"))));
        return cr.list();
    }

    public List<GDashboardChart> getSupplierCharts(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDashboardChart.class);

        cr.add(
                Restrictions.and(
                        Restrictions.eq("rStatus", "Y"),
                        Restrictions.eq("supplierDashboard", "Y")));
        return cr.list();
    }

    public List<GDashboardChart> getCharts(boolean activeOnly){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDashboardChart.class);
        if (activeOnly) {
            cr.add(Restrictions.eq("rStatus", "Y"));
        }        
        return  cr.list();
    }
    
//    public List<GDashboardChart> getCharts(String loginId, boolean getSupplierCharts, boolean getInternalCharts) {
//        if (getSupplierCharts) {
//            return getSupplierCharts(loginId);
//        } else if (getInternalCharts) {
//            return getInternalCharts(loginId);
//        }
//
//        return Lists.newArrayList();
//    }

    public boolean disableChart(Long chartId) {
        Session session = sessionFactory.getCurrentSession();
        Query query = session.createQuery("Update G_DASHBOARD_CHART set R_STATUS=:R_STATUS where CHART_ID=:CHART_ID");
        query.setParameter("R_STATUS", "N");
        query.setParameter("CHART_ID", chartId);
        return query.executeUpdate() > 0;
    }

    public GDashboardChart getChart(Long chartId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDashboardChart.class);
        cr.add(Restrictions.eq("chartId", chartId));
        
        return (cr.list() == null) ? (new GDashboardChart()) : (GDashboardChart) cr.list().get(0);
    }

    public boolean saveChart(GDashboardChart dashboardChart) {
        Session session = sessionFactory.getCurrentSession();
        boolean isSaved = false;
        Transaction tx = session.beginTransaction();
        session.persist(dashboardChart);
        isSaved = true;
        tx.commit();
        return isSaved;
    }

    public List<String> getQueryTypes() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QTypeFields.class)
                .setProjection(Projections.projectionList()
                        .add(Projections.groupProperty("qType")));
        return cr.list();
    }

    public List<DashboardFieldDTO> getFieldsForQueryType(String queryType) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT Q_FIELD.* FROM Q_FIELD JOIN Q_TYPE_FIELDS ON Q_TYPE_FIELDS.Q_FIELD_ID = Q_FIELD.ID");
        sql.append("WHERE Q_TYPE_FIELDS.Q_TYPE =:Q_TYPE");
        SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
        sqlQuery.setParameter("Q_TYPE", queryType);

        sqlQuery.setResultTransformer(Transformers.aliasToBean(QField.class));

        List<QField> listOfDashboardFields = sqlQuery.list();
        Iterator<QField> itr = listOfDashboardFields.iterator();
        DashboardFieldDTO dashBoardDto = null;
        List<DashboardFieldDTO> fieldsForQueryType = new ArrayList<>();
        QField qField = null;
        while (itr.hasNext()) {
            dashBoardDto = new DashboardFieldDTO();
            qField = itr.next();
            dashBoardDto.setId((int) qField.getId());
            dashBoardDto.setDisplayName(qField.getDisplayKey());
            dashBoardDto.setDbField(qField.getDbField());
            dashBoardDto.setOpType(qField.getqOpGroupName());
            fieldsForQueryType.add(dashBoardDto);
        }
        return fieldsForQueryType;

    }

    public List<QOperation> getFieldOperators() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QOperation.class);
        return cr.list();
    }
}
