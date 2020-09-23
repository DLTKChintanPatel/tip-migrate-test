package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "ApqTypeDAO")
@Transactional
public class ApqTypeDAO extends BaseDAO {

    public List<ApqType> getApqTypeList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqType.class, conditions);
    }

    public List<ApqTypeHist> getApqTypeHistList(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(type)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "typeRev"));
        return queryList(ApqTypeHist.class, conditions, orders);
    }

    public ApqType getApqType(String type, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(ApqType.class, conditions);
    }

    public ApqType getApqType(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(ApqType.class, conditions);
    }
    
    public ApqTypeHist getApqTypeHist(Session session, String type, long typeRev, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(session, ApqTypeHist.class, conditions);
    }

    public void saveOrUpdateApqType(ApqType apqType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if (isNew) {
            session.save(apqType);
        } else {
            session.update(apqType);
        }
        ApqTypeHist apqTypeHist = new ApqTypeHist();
        BeanUtils.copyProperties(apqType, apqTypeHist);
        session.save(apqTypeHist);
    }
}
