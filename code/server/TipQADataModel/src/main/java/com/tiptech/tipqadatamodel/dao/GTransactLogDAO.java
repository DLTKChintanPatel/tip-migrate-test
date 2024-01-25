// LINT_TAG 81583B67DA11CD42C7CC3F92CC433B0C6F026787BA015B8035C319644E553765
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.dto.GTransactLogRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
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

    @Autowired
    DateUtils dateUtils;
    
    public List<GTransactLog> getOutGTransactLog(List<String> businessUnits, GTransactLogRequestDTO req) {

        List<QueryCondition> conditions = new ArrayList<>();


        if (req.getTransactId() != 0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "transactId", req.getTransactId()));
        }

        if (req.getTransactDate() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "transactDate", req.getTransactDate()));

        }

        if (!StringHelper.isNullorEmpty(req.getLoginId())) {
            if (req.getLoginId().contains("%") || req.getLoginId().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "loginId", req.getLoginId()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "loginId", req.getLoginId()));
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
                conditions.add(new QueryCondition(ConditionType.LIKE, "operation", req.getOperation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "operation", req.getOperation()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getUserType())) {
            if (req.getUserType().contains("%") || req.getUserType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "userType", req.getUserType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "userType", req.getUserType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getSourceKey())) {
            if (req.getSourceKey().contains("%") || req.getSourceKey().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "sourceKey", req.getSourceKey()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "sourceKey", req.getSourceKey()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        return queryList(GTransactLog.class, conditions);

    }

    public List<GTransactLog> getGTransactLog(String businessUnit, GTransactLogRequestDTO req) throws SQLException {
        String fromDate = req.getFromDate();
        String toDate = req.getToDate();
        SimpleDateFormat localDateFormat = new SimpleDateFormat("yyyy-MM-dd");
        Date fDate = dateUtils.getCurrentSQLDate();
        Date tDate = dateUtils.getCurrentSQLDate();
        Calendar calendar = Calendar.getInstance();
        try {
            if (!StringHelper.isNullorEmpty(fromDate)) {
                fDate = localDateFormat.parse(fromDate);
            }
            if (!StringHelper.isNullorEmpty(toDate)) {
                calendar.setTime(localDateFormat.parse(toDate));
                calendar.add(Calendar.DAY_OF_MONTH, 1);
                tDate = calendar.getTime();
            }
        }
        catch (ParseException e) {
            e.printStackTrace();
        }

        if (tDate.before(fDate)) {
            calendar.setTime(fDate);
            calendar.add(Calendar.DAY_OF_MONTH, 1);
            tDate = calendar.getTime();
        }

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        if (!StringHelper.isNullorEmpty(req.getLoginId())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "loginId", req.getLoginId()));
        }
        if (!StringHelper.isNullorEmpty(req.getUserType())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "userType", req.getUserType()));
        }
        conditions.add(new QueryCondition(ConditionType.BETWEEN, "transactDate", fDate, tDate));
        return queryList(GTransactLog.class, conditions);
    }

}
