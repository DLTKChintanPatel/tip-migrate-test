package com.tiptech.tipqadatamodel.dao;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import java.util.List;

@Repository
@Transactional
@SuppressWarnings("SpringJavaInjectionPointsAutowiringInspection")
public class TCMWORelationDAO {
    private static final Logger logger = LogManager.getLogger(TCMWORelationDAO.class);
    private final SessionFactory factory;

    @Autowired
    public TCMWORelationDAO(SessionFactory factory) {
        this.factory = factory;
    }

    public Session getSession() {
        Session s = factory.getCurrentSession();
        if (!s.isConnected()) {
            return factory.openSession();
        }

        return s;
    }

    public CriteriaBuilder getCriteriaBuilder() {
        return factory.getCriteriaBuilder();
    }

    public GWorkOrdersWithPartDescription getGWorkOrderWithPartDetails(String workOrder, List<String> businessUnits) {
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
        sb.append(" AND G_WORK_ORDERS.R_STATUS = 'A'");
        sb.append(" AND (G_WORK_ORDERS.BUSINESS_UNIT IN (:businessUnitList))\n");

        Session session = factory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameterList("businessUnitList", businessUnits);

        Object[] queryResult = (Object[]) query.getSingleResult();
        return new GWorkOrdersWithPartDescription(queryResult);
    }
}

