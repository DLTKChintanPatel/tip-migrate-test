package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;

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

    public GWorkOrders getByChild(String uniqueName) {
        CriteriaBuilder b = getCriteriaBuilder();
        CriteriaQuery<GWorkOrders> c = b.createQuery(GWorkOrders.class);
        Root<GWorkOrders> r = c.from(GWorkOrders.class);

        Query<GWorkOrders> q = getSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("workOrder"), uniqueName)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return q.getSingleResult();
    }
}
