// LINT_TAG 1443D788B02DB436D2B55C1E6B6EA4B0FFD4C8D997DD8F5EF88B9023AE9A769F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import java.util.List;

@Repository
@Transactional
public class GWorkOrderDAO {
    private static final Logger logger = LogManager.getLogger(TCMWORelationDAO.class);

    @Autowired
    private SessionFactory factory;

    @Autowired
    public AgentLog agentLog;



    public Session getSession() {
        return factory.getCurrentSession();
    }

    public CriteriaBuilder getCriteriaBuilder() {
        return factory.getCriteriaBuilder();
    }

    public GWorkOrders getByWorkOrder(String workOrder, boolean active, List<String> businessUnits) throws IllegalArgumentException {
        if (businessUnits.isEmpty()) {
            throw new IllegalArgumentException("Business Unit can't be empty");
        }

        CriteriaBuilder b = getCriteriaBuilder();
        CriteriaQuery<GWorkOrders> c = b.createQuery(GWorkOrders.class);
        Root<GWorkOrders> r = c.from(GWorkOrders.class);

        Query<GWorkOrders> q = getSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("workOrder"), workOrder),
                        b.equal(r.get("RStatus"), active ? "A" : "I"),
                        r.get("businessUnit").in(businessUnits)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return getSingleOrNull(q);
    }

    public GWorkOrders getWorkOrder(String workOrder, String businessUnit) throws IllegalArgumentException {
        if (businessUnit.isEmpty()) {
            throw new IllegalArgumentException("Business Unit can't be empty");
        }

        CriteriaBuilder b = getCriteriaBuilder();
        CriteriaQuery<GWorkOrders> c = b.createQuery(GWorkOrders.class);
        Root<GWorkOrders> r = c.from(GWorkOrders.class);

        Query<GWorkOrders> q = getSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("workOrder"), workOrder),
                        b.equal(r.get("businessUnit"), businessUnit)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return getSingleOrNull(q);
    }



    <T> T getSingleOrNull(Query<T> query) {
        try {
            return query.getSingleResult();
        } catch (Exception e) {
            return null;
        }
    }

    public boolean updaetGWorkOrder(GWorkOrders gWorkOrders, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        boolean response = false;
        Session session = factory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.update(gWorkOrders);
            tx.commit();
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw  e;
        } finally {
            session.close();
        }
        return response;
    }
}
