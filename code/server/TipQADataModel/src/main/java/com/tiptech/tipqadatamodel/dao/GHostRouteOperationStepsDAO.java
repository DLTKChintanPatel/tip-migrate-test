// LINT_TAG GENERATED_BY_CLAUDE_CODE_TFS_2093935_JMW_0007_13
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostRouteOperationSteps;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * DAO for GHostRouteOperationSteps - outbound routing operation step records
 * TFS-2093935-JMW-0007.13
 */
@Repository(value = "gHostRouteOperationStepsDAO")
public class GHostRouteOperationStepsDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    /**
     * TFS-2093935-JMW-0007.13: Save or update GHostRouteOperationSteps record
     */
    public void saveOrUpdate(GHostRouteOperationSteps gHostRouteOperationSteps, boolean isNew) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNew) {
                session.save(gHostRouteOperationSteps);
            } else {
                session.update(gHostRouteOperationSteps);
            }
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    /**
     * TFS-2093935-JMW-0007.15: Find existing outbound record by business key
     * Searches for records with Transtat IN ('A', 'D', 'U')
     */
    public GHostRouteOperationSteps findExistingOutboundRecord(
            String businessUnit,
            String routeCode,
            long routingSequenceId,
            long routeNumber,
            String routingRevision,
            long stepOrder,
            Long stepOrderSub,
            String operationCode) {

        Session session = sessionFactory.openSession();
        try {
            String hql = "FROM GHostRouteOperationSteps WHERE " +
                        "businessUnit = :businessUnit AND " +
                        "routeCode = :routeCode AND " +
                        "routingSequenceId = :routingSequenceId AND " +
                        "routeNumber = :routeNumber AND " +
                        "routingRevision = :routingRevision AND " +
                        "stepOrder = :stepOrder AND " +
                        "stepOrderSub = :stepOrderSub AND " +
                        "operationCode = :operationCode AND " +
                        // TFS-2093935-JMW-0007.19, JMW-0007.20: Include 'E' (Error) and 'C' (Complete) in duplicate search
                        "transtat IN ('A', 'D', 'U', 'E', 'C') " +
                        "ORDER BY gHostRouteOperationStepsPk DESC";

            Query<GHostRouteOperationSteps> query =
                session.createQuery(hql, GHostRouteOperationSteps.class);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("routeCode", routeCode);
            query.setParameter("routingSequenceId", routingSequenceId);
            query.setParameter("routeNumber", routeNumber);
            query.setParameter("routingRevision", routingRevision);
            query.setParameter("stepOrder", stepOrder);
            query.setParameter("stepOrderSub", stepOrderSub);
            query.setParameter("operationCode", operationCode);
            query.setMaxResults(1);

            return query.uniqueResult();
        } finally {
            session.close();
        }
    }

    /**
     * TFS-2093935-JMW-0007.13: Fetch all outbound records for a route (for transtat enrichment on getRoutingData)
     * Returns only the most-recent pending record per step (transtat IN 'A','U','D','E','C')
     */
    public List<GHostRouteOperationSteps> findOutboundRecordsByRoute(
            String businessUnit,
            String routeCode,
            long routingSequenceId,
            long routeNumber,
            String routingRevision) {

        Session session = sessionFactory.openSession();
        try {
            String hql = "FROM GHostRouteOperationSteps WHERE " +
                        "businessUnit = :businessUnit AND " +
                        "routeCode = :routeCode AND " +
                        "routingSequenceId = :routingSequenceId AND " +
                        "routeNumber = :routeNumber AND " +
                        "routingRevision = :routingRevision AND " +
                        "transtat IN ('A', 'D', 'U', 'E', 'C') " +
                        "ORDER BY gHostRouteOperationStepsPk DESC";

            Query<GHostRouteOperationSteps> query =
                session.createQuery(hql, GHostRouteOperationSteps.class);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("routeCode", routeCode);
            query.setParameter("routingSequenceId", routingSequenceId);
            query.setParameter("routeNumber", routeNumber);
            query.setParameter("routingRevision", routingRevision);

            return query.getResultList();
        } finally {
            session.close();
        }
    }

    /**
     * TFS-2093935-JMW-0007.17: Delete GHostRouteOperationSteps record
     */
    public void delete(GHostRouteOperationSteps gHostRouteOperationSteps) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(gHostRouteOperationSteps);
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
}
