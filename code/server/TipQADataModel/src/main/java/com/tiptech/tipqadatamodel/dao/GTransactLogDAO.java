/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.dto.GTransactLogRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5600
 */
@Repository(value = "GTransactLogDAO")
@Transactional
public class GTransactLogDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GTransactLog> getOutGTransactLog(List<String> businessUnits, GTransactLogRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        System.out.println("session is created " + session);

        Criteria cr = session.createCriteria(GTransactLog.class);

        if (req.getTransactId() != 0) {
            cr.add(Restrictions.like("transactId", req.getTransactId()));
        }

        if (req.getTransactDate() != null) {
            cr.add(Restrictions.like("transactDate", req.getTransactDate()));

        }

        if (!StringHelper.isNullorEmpty(req.getLoginId())) {
            if (req.getLoginId().contains("%") || req.getLoginId().contains("_")) {
                cr.add(Restrictions.like("loginId", req.getLoginId()));
            } else {
                cr.add(Restrictions.eq("loginId", req.getLoginId()));
            }
        }

//            if (!StringHelper.isNullorEmpty(req.getRequest()))) {
//            if (req.getRequest().contains("%") || req.getRequest().contains("_")) {
//                cr.add(Restrictions.like("request", req.getRequest()));
//            } else {
//                cr.add(Restrictions.eq("request", req.getRequest()));
//            }
//        }
//            if (req.getRequest() !=null) {
//                cr.add(Restrictions.like("request", req.getRequest()));
//            }
//            
//            if (req.getResponse() !=null) {
//                cr.add(Restrictions.like("response", req.getResponse()));
//            }
//            
        if (!StringHelper.isNullorEmpty(req.getOperation())) {
            if (req.getOperation().contains("%") || req.getOperation().contains("_")) {
                cr.add(Restrictions.like("operation", req.getOperation()));
            } else {
                cr.add(Restrictions.eq("operation", req.getOperation()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getUserType())) {
            if (req.getUserType().contains("%") || req.getUserType().contains("_")) {
                cr.add(Restrictions.like("userType", req.getUserType()));
            } else {
                cr.add(Restrictions.eq("userType", req.getUserType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getSourceKey())) {
            if (req.getSourceKey().contains("%") || req.getSourceKey().contains("_")) {
                cr.add(Restrictions.like("sourceKey", req.getSourceKey()));
            } else {
                cr.add(Restrictions.eq("sourceKey", req.getSourceKey()));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));

        List<GTransactLog> list = cr.list();

        return list;

    }

    public List<GTransactLog> getGTransactLog(List<String> businessUnits, GTransactLogRequestDTO req) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GTransactLog.class);

//        if (req.getTransactDate() != null) {
//            cr.add(Restrictions.like("transactDate", req.getTransactDate()));
//        }
        StringBuilder sql = new StringBuilder(200);
        String fromDate = req.getFromDate();
        String toDate = req.getToDate();
        // String query = "Select * from G_TRANSACT_LOG where TRANSACT_DATE between"+fromDate+" AND "+ toDate;
        sql.append("Select * from G_TRANSACT_LOG\n");
        sql.append("where TRANSACT_DATE between '");
        sql.append(fromDate);
        sql.append("' AND '");
        sql.append(toDate);
        sql.append("'");

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTransactLog.class);
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (!StringHelper.isNullorEmpty(req.getLoginId())) {
            if (req.getLoginId().contains("%") || req.getLoginId().contains("_")) {
                cr.add(Restrictions.like("loginId", req.getLoginId()));
            } else {
                cr.add(Restrictions.eq("loginId", req.getLoginId()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getUserType())) {
            if (req.getUserType().contains("%") || req.getUserType().contains("_")) {
                cr.add(Restrictions.like("userType", req.getUserType()));
            } else {
                cr.add(Restrictions.eq("userType", req.getUserType()));
            }
        }

        List<Object[]> queryResult = query.list();
        List<GTransactLog> response = new ArrayList();
        for (Object[] element : queryResult) {
            GTransactLog record = new GTransactLog(element);
            response.add(record);
        }

        return response;
    }

    //cr.add(Restrictions.eq("deptNum", DeptNum));
    //cr.add(Restrictions.eq("loginId", LoginId));
//        cr.add(Restrictions.in("businessUnit", businessUnits));
//        List<GTransactLog> response = new ArrayList<>();
////        GTransactLog response = (GTransactLog) cr.uniqueResult();
//        response = query.list();
//        return response;
//    }
}
