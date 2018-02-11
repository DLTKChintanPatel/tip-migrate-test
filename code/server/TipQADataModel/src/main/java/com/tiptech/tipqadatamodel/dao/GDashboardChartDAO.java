/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.beust.jcommander.internal.Lists;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QTypeFields;
import com.tiptech.tipqadatamodel.domain.GDashboardUserWeb;
import com.tiptech.tipqadatamodel.dto.DashboardFieldDTO;
import com.tiptech.tipqadatamodel.dto.DashboardQueryDTO;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Hibernate;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.transform.Transformers;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
        query.setParameter("dateModified",utilDAO.getDBCurrentDate());
        try {
            return query.executeUpdate() > 0;
        } catch (Exception e) {
            LOGGER.error("Exception updating dashboard chart table", e);
        }
        return false;
    }

    public List<GDashboardChart> getInternalCharts(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        List<GDashboardChart> response = new ArrayList();;
//        Criteria cr = session.createCriteria(GDashboardChart.class);
//        cr.add(
//                Restrictions.and(
//                        Restrictions.eq("rStatus", "A"),
//                        Restrictions.eq("internalDashboard", "T")));
//        List<GDashboardChart> response = cr.list();

        if (loginId != null) {
            String sql = "SELECT gc FROM GDashboardChart gc "
                    + "where gc.gDashboardChartPK in (select uc.itemId from GDashboardUserWeb uc "
                    + "where uc.loginId = :loginId) "
                    + "AND gc.rStatus = 'A'";
            Query query = session.createQuery(sql);
            query.setParameter("loginId", loginId);
            List<?> queryResult = query.list();
            if (queryResult != null && queryResult.size() > 0) {
                response.addAll(queryResult);
            }
        }
        return response;
    }

    public List<GDashboardChart> getSupplierCharts() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDashboardChart.class);

        cr.add(
                Restrictions.and(
                        Restrictions.eq("rStatus", "A"),
                        Restrictions.eq("supplierDashboard", "T")));
        return cr.list();
    }

    public List<GDashboardChart> getCharts(boolean activeOnly){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDashboardChart.class);
        if (activeOnly) {
            cr.add(Restrictions.eq("rStatus", "A"));
        }
        return  cr.list();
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
        Criteria cr = session.createCriteria(GDashboardChart.class);
        cr.add(Restrictions.eq("gDashboardChartPK", chartId));

        return (GDashboardChart)cr.uniqueResult();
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
        dashboardChart.setDateModified(utilDAO.getDBCurrentDate());
        dashboardChart.setWhoModified(loginId);
        dashboardChart.setQueryId(!Objects.isNull(request.getQueryId()) ? request.getQueryId() : 0 );
        dashboardChart.setInternalDashboard("T");
        dashboardChart.setSupplierDashboard("F");

        HashMap<String, Object> dataMap = new HashMap();
        dataMap.put("chartType", request.getChartType());
        dataMap.put("yAxisField", request.getyAxisColumn());
        try {
            dashboardChart.setChart(
                    Hibernate.getLobCreator(session)
                            .createClob(new ObjectMapper().writeValueAsString(dataMap)));
        } catch (Exception e) {
            LOGGER.error("Eror creating chart clob", e);
        }
        return (Long)session.save(dashboardChart) > 0;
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

    public Long addChartMapping(GDashboardUserWeb userChart) {
        return (Long)sessionFactory.getCurrentSession().save(userChart);
    }

    public boolean removeFromUserChart(String loginId, Long chartId) {
        Session session = sessionFactory.getCurrentSession();
        Query query = session.createQuery("DELETE FROM GDashboardUserWeb uc WHERE uc.loginId=:loginId AND itemID =:chartId");
        query.setParameter("loginId", loginId);
        query.setParameter("chartId", chartId);
        return query.executeUpdate() > 0;
    }
}
