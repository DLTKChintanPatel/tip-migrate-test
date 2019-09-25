// LINT_TAG 181B59547886D880EE7EF541F524368CBAA73B589D1E395C227F5DDEDA3B08DE
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(), "Error Updating work order: " + gWorkOrders.getCustomerId() + gWorkOrders.getWorkOrder() + "; Exception: " + e.getMessage()));

            throw  e;
        } finally {
            session.close();
        }
        return response;
    }
}
