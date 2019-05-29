// LINT_TAG AB7B206ED18BD3A3667372FEC7492870E00361D8B28BA307A90FBA41A7F50B02
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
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
        SQLQuery query = session.createSQLQuery(sb.toString());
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

    public List<TCMWORelation> getRelationsList(String parent, boolean active, List<String> businessUnits) {
        if (businessUnits.isEmpty()) {
            throw new IllegalArgumentException("Business Unit can't be empty");
        }

        CriteriaBuilder b = getCriteriaBuilder();
        CriteriaQuery<TCMWORelation> c = b.createQuery(TCMWORelation.class);
        Root<TCMWORelation> r = c.from(TCMWORelation.class);

        Query<TCMWORelation> q = getSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("parentName"), parent),
                        b.equal(r.get("active"), active ? "A":"I"),
                        r.get("businessUnit").in(businessUnits)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return q.getResultList();
    }

    public TCMWORelation getRelation(String parent, String child, boolean active, List<String> businessUnits) {
        if (businessUnits.isEmpty()) {
            throw new IllegalArgumentException("Business Unit can't be empty");
        }

        CriteriaBuilder b = getCriteriaBuilder();
        CriteriaQuery<TCMWORelation> c = b.createQuery(TCMWORelation.class);
        Root<TCMWORelation> r = c.from(TCMWORelation.class);

        Query<TCMWORelation> q = getSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("parentName"), parent),
                        b.equal(r.get("childName"), child),
                        b.equal(r.get("active"), active ? "A": "I"),
                        r.get("businessUnit").in(businessUnits)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return getSingleOrNull(q);
    }
    
    public TCMWORelation getRelationByChildName(String child) {
        CriteriaBuilder builder = getCriteriaBuilder();
        CriteriaQuery <TCMWORelation> crQuery = builder.createQuery(TCMWORelation.class);
        Root <TCMWORelation> root = crQuery.from(TCMWORelation.class);
        
        Query<TCMWORelation> query = getSession().createQuery(
                crQuery.select(root).where(
                        builder.equal(root.get("childName"), child)
                )
        );
        
        logger.debug("sending query to store");
        logger.debug(query.getQueryString());

        return getSingleOrNull(query);
        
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
    
    <T> T getSingleOrNull(Query<T> query) {
        try {
            return query.getSingleResult();
        } catch (Exception e) {
            return null;
        }
    }
}

