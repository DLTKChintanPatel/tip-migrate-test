// LINT_TAG 4468A44DC143BAA458C714E3E72E89A14FCA8905EBFA7BBDA4666754B457323B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.domain.GDashboardUserWeb;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QTypeFields;
import com.tiptech.tipqadatamodel.dto.DashboardFieldDTO;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Hibernate;
import org.hibernate.engine.jdbc.ClobProxy;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.hibernate.Session;
import org.hibernate.transform.Transformers;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Objects;

/**
 *
 * @author prashant
 */
@Repository("GDashboardChartDAO")
@Transactional
public class GDashboardChartDAO extends BaseDAO {

    final static Logger LOGGER = LogManager.getLogger(GDashboardChartDAO.class);

    @Autowired
    UtilDAO utilDAO;


    public void assignChart(GDashboardChart chart) {
        Session session = sessionFactory.getCurrentSession();
        session.update(chart);
        return;
    }

    public boolean removeChartFromDashboard(String loginId, Long chartId, boolean removeForSupplier, boolean removeForInternal) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE GDashboardChart gc SET ");
        if (removeForSupplier) {
            sql.append("gc.supplierDashboard = 'N' ");
        }

        if (removeForInternal) {
            if (removeForSupplier) {
                sql.append(" , ");
            }
            sql.append(" gc.internalDashboard = 'N' ");
        }

        sql.append(", dateModified = :dateModified");
        sql.append(" WHERE gDashboardChartPK = :chartId ");
        Query query = session.createQuery(sql.toString());
        query.setParameter("chartId", chartId);
//        query.setParameter("loginId", loginId);
        query.setParameter("dateModified",utilDAO.getCurrentUTCDate());
        try {
            return query.executeUpdate() > 0;
        } catch (Exception e) {
            LOGGER.error("Exception updating dashboard chart table", e);
        }
        return false;
    }

    public List<GDashboardChart> getInternalCharts(String loginid) {
        Session session = sessionFactory.getCurrentSession();
        List<GDashboardChart> response = new ArrayList();;
        if (loginid != null) {
            String sql = "SELECT gc FROM GDashboardChart gc "
                    + "where gc.gDashboardChartPK in (select uc.itemId from GDashboardUserWeb uc "
                    + "where uc.loginid = :loginid) "
                    + "AND gc.rStatus = 'A'";
            Query query = session.createQuery(sql);
            query.setParameter("loginid", loginid);
            List<GDashboardChart> queryResult = query.list();
            if (queryResult != null && queryResult.size() > 0) {
                response.addAll(queryResult);
            }
        }
        return response;
    }

    public List<GDashboardChart> getSupplierCharts() {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierDashboard", "T"));
        return queryList(GDashboardChart.class, conditions, session);
    }

    public List<GDashboardChart> getCharts(boolean activeOnly){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if (activeOnly) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        }
        return queryList(GDashboardChart.class, conditions, session);
    }

    public boolean disableChart(Long chartId) {
        Session session = sessionFactory.getCurrentSession();
        GDashboardChart chart = getChart(chartId);
        chart.setrStatus("N");
        session.update(chart);
        return true;
//        Query query = session.createQuery("UPDATE GDashboardChart SET rStstus=:R_STATUS where gDashboardChartPK=:CHART_ID");
//        query.setParameter("R_STATUS", "N");
//        query.setParameter("CHART_ID", chartId);
//        return query.executeUpdate() > 0;
    }

    public GDashboardChart getChart(Long chartId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gDashboardChartPK", chartId));

        return querySingle(session, GDashboardChart.class, conditions);
    }

    public boolean saveChart(DashboardQueryDTO request, String loginId) {
        Session session = sessionFactory.getCurrentSession();
        GDashboardChart dashboardChart;
        if (request.getChartId() == null) {
            dashboardChart = new GDashboardChart();
        } else {
            dashboardChart = getChart(request.getChartId());
        }

        dashboardChart.setrStatus("A");
        dashboardChart.setChartName(request.getChartName());
        dashboardChart.setDateModified(utilDAO.getCurrentUTCDate());
        dashboardChart.setWhoModified(loginId);
        dashboardChart.setQueryId(!Objects.isNull(request.getQueryId()) ? request.getQueryId() : 0 );
        dashboardChart.setInternalDashboard("T");
        dashboardChart.setSupplierDashboard("F");
        dashboardChart.setPointsToPlot(request.getChartPointsToPlot());
        dashboardChart.setxLabel(request.getxAxisLabel());
        dashboardChart.setyLabel(request.getyAxisLabel());

        HashMap<String, Object> dataMap = new HashMap();
        dataMap.put("chartType", request.getChartType());
        dataMap.put("yAxisField", request.getyAxisColumn());
        try {
            dashboardChart.setChart(
                    ClobProxy.generateProxy(new ObjectMapper().writeValueAsString(dataMap)));
        } catch (Exception e) {
            LOGGER.error("Eror creating chart clob", e);
        }
        return (Long)session.save(dashboardChart) > 0;
    }

    public List<String> getQueryTypes() {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteria = builder.createQuery(String.class);
        Root<QTypeFields> root = criteria.from(QTypeFields.class);
        criteria.select(root.get("qType")).groupBy(root.get("qType"));
        return session.createQuery(criteria).getResultList();
    }

    public List<QOperation> getFieldOperators() {
        Session session = sessionFactory.getCurrentSession();
        return queryList(QOperation.class, new ArrayList<>(), session);
    }

    public Long addChartMapping(GDashboardUserWeb userChart) {
        return (Long)sessionFactory.getCurrentSession().save(userChart);
    }

    public boolean removeFromUserChart(String loginid, Long chartId) {
        Session session = sessionFactory.getCurrentSession();
        Query query = session.createQuery("DELETE FROM GDashboardUserWeb uc WHERE uc.loginid=:loginid AND itemId =:chartId");
        query.setParameter("loginid", loginid);
        query.setParameter("chartId", chartId);
        return query.executeUpdate() > 0;
    }
}
