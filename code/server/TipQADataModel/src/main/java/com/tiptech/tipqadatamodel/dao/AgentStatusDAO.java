// LINT_TAG B64671BBB5FD5C8B03677D7C020AD34E683A0DCE3689587F3287CB777B526E78
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentStatus;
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

/**
 * @author touhid
 */
@Repository(value = "AgentStatusDAO")
@Transactional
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
        Session s = sessionFactory.getCurrentSession();
        s.update(status);
    }
}
