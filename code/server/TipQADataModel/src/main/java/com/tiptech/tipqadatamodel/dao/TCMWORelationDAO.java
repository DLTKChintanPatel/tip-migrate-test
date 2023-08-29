// LINT_TAG 8CAD5662AD7FF1A0FE7F254A1093FD884A34942982EA792298C84FF1FF05D473
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dao.BaseDAO.ConditionType;
import com.tiptech.tipqadatamodel.dao.BaseDAO.QueryCondition;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import java.util.ArrayList;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.criteria.CriteriaBuilder;
import java.util.List;

@Repository(value = "TCMWORelationDAO")
@Transactional
public class TCMWORelationDAO extends BaseDAO {

    @Autowired
    private SessionFactory factory;

    Session getSession() {
        return factory.getCurrentSession();
    }

    CriteriaBuilder getCriteriaBuilder() {
        return factory.getCriteriaBuilder();
    }

    public GWorkOrdersWithPartDescription getGWorkOrderWithPartDetails(String workOrder, boolean active, List<String> businessUnits) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT DISTINCT G_WORK_ORDERS.WORK_ORDER,");
        sb.append(" G_WORK_ORDERS.G_WORK_ORDERS_PK,");
        sb.append(" G_WORK_ORDERS.PART_NUMBER,");
        sb.append(" G_ITEM_MASTER.PART_DESC,");
        sb.append(" G_WORK_ORDERS.ORDER_QTY,");
        sb.append(" G_WORK_ORDERS.SCH_COMPLETE_DATE,");
        sb.append(" G_WORK_ORDERS.JOBDATE");

        sb.append(" FROM G_WORK_ORDERS");
        sb.append(" LEFT JOIN G_ITEM_MASTER");
        sb.append(" ON (G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)");
        sb.append(" AND (G_WORK_ORDERS.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT)");
        sb.append(" WHERE (G_WORK_ORDERS.WORK_ORDER_STATUS IN ('WIP', 'REL'))");
        sb.append(" AND G_WORK_ORDERS.WORK_ORDER = :workOrder");
        sb.append(" AND G_WORK_ORDERS.R_STATUS = :active");
        sb.append(" AND (G_WORK_ORDERS.BUSINESS_UNIT IN (:businessUnitList))\n");

        Session session = factory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("active", active ? "A" : "I");
        query.setParameterList("businessUnitList", businessUnits);

        try {
            Object[] queryResult = (Object[]) query.getSingleResult();
            return new GWorkOrdersWithPartDescription(queryResult);
        } catch (Exception e) {
            return null;
        }
    }

    public List<TCMWORelation> getRelationsList(String parent, String active, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "parentName", parent));
        conditions.add(new QueryCondition(ConditionType.EQ, "active", active));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMWORelation.class, conditions);
    }

    public TCMWORelation getRelation(String parent, String child, String active, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "parentName", parent));
        conditions.add(new QueryCondition(ConditionType.EQ, "active", active));
        conditions.add(new QueryCondition(ConditionType.EQ, "childName", child));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(TCMWORelation.class, conditions);
    }
    
    public TCMWORelation getRelationByChildName(String child) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "childName", child));
        return querySingle(TCMWORelation.class, conditions);
    }

    public TCMWORelation createRelation(TCMWORelation e) {
        getSession().save(e);
        return e;
    }

    public TCMWORelation updateRelation(TCMWORelation e) {
        getSession().update(e);
        return e;
    }

    public TCMWORelation deleteRelation(TCMWORelation e) {
        getSession().delete(e);
        return e;
    }
}

