// LINT_TAG CB94586036E072BC664DFEDCE0E7F5C6B80FE88B62C799FB8F21A4F5126FB12B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentStatus;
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
import java.math.BigDecimal;
import java.util.List;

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

    public GAgentStatus getStatusByOptionPK(long optionPk) {
        StringBuilder sb = new StringBuilder(200);
        sb.append(" SELECT AGENT_STATUS_PK, AGENT_STATUS "
                 +" FROM G_AGENT_STATUS ");
        sb.append("	WHERE (AGENT_OPTIONS_PK = :optionPk)  ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("optionPk", optionPk);
        List<Object[]> statusList = query.list();

        GAgentStatus agentStatus = new GAgentStatus();

        if (statusList.size() != 0 ) {
            Object[] queryResult = statusList.get(0);
            agentStatus.setAgentStatusPk(((BigDecimal) queryResult[0]).longValue());
            agentStatus.setAgentStatus((String) queryResult[1]);
        }

        return agentStatus;
    }

    public void update(GAgentStatus status) {
        Session s = sessionFactory.getCurrentSession();
        s.update(status);
    }
}
