// LINT_TAG GENERATED_BY_CLAUDE_CODE_TFS_2093935_JMW_0007_13
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostRouteCode;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

/**
 * DAO for GHostRouteCode - outbound routing header records
 * TFS-2093935-JMW-0007.13
 */
@Repository(value = "gHostRouteCodeDAO")
public class GHostRouteCodeDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    /**
     * TFS-2093935-JMW-0007.13: Save or update GHostRouteCode record
     */
    public void saveOrUpdate(GHostRouteCode gHostRouteCode, boolean isNew) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNew) {
                session.save(gHostRouteCode);
            } else {
                session.update(gHostRouteCode);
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
     * Find existing outbound routing header by business key
     * Searches for records with Transtat IN ('A', 'D', 'U', 'E', 'C')
     * Used to prevent duplicate inserts when Apply is clicked multiple times
     * @return Existing GHostRouteCode or null if not found
     */
    public GHostRouteCode findExistingOutboundHeader(
            String businessUnit,
            String routeCode,
            Long routingSequenceId,
            Long routeNumber,
            String routingRevision) {

        Session session = sessionFactory.openSession();
        try {
            String hql = "FROM GHostRouteCode WHERE " +
                        "businessUnit = :businessUnit AND " +
                        "routeCode = :routeCode AND " +
                        "routingSequenceId = :routingSequenceId AND " +
                        "routeNumber = :routeNumber AND " +
                        "routingRevision = :routingRevision AND " +
                        "transtat IN ('A', 'D', 'U', 'E', 'C') " +
                        "ORDER BY gHostRouteCodePk DESC";

            Query<GHostRouteCode> query =
                session.createQuery(hql, GHostRouteCode.class);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("routeCode", routeCode);
            query.setParameter("routingSequenceId", routingSequenceId);
            query.setParameter("routeNumber", routeNumber);
            query.setParameter("routingRevision", routingRevision);
            query.setMaxResults(1);

            return query.uniqueResult();
        } catch (Exception e) {
            return null;
        } finally {
            session.close();
        }
    }
}
