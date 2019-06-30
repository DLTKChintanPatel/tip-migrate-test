// LINT_TAG 1F4CDC45894C7331F7FCC9A7EA123E67092DCEB981FF9EB1502BF08345153531
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;

/**
 * @author touhid
 */
public class AgentStatusDAO {
    private final Logger logger = LogManager.getLogger(AgentStatusDAO.class);

    private final SessionFactory sessionFactory;

    @Autowired
    public AgentStatusDAO(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    public GAgentStatus getStatusByPK(long k) {
        CriteriaBuilder b = sessionFactory.getCriteriaBuilder();
        CriteriaQuery<GAgentStatus> c = b.createQuery(GAgentStatus.class);
        Root<GAgentStatus> r = c.from(GAgentStatus.class);

        Query<GAgentStatus> q = sessionFactory.getCurrentSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("agentStatusPk"), k)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return q.uniqueResult();
    }

    public void update(GAgentStatus status) {
        Session s = sessionFactory.openSession();
        s.update(status);
        s.close();
    }
}
