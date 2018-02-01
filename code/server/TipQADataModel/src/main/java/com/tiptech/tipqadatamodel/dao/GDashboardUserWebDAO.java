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
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import org.hibernate.criterion.Order;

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
        if (fieldName != null) {
            cr.add(Restrictions.and(Restrictions.eq("itemId", itemId), Restrictions.eq("fieldName", fieldName)));
        } else {
            cr.add(Restrictions.and(Restrictions.eq("itemId", itemId)));
        }
        cr.addOrder(Order.asc("snapshotDatetime"));
        return cr.list();
    }

}
