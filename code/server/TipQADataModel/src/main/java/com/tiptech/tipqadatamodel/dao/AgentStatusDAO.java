// LINT_TAG F11EFFAFFD092ECC23036B3DAD5781F24D78D360B614F31AC0032EF1CF2C8922
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentServers;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;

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
        NativeQuery query = session.createNativeQuery(sb.toString());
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

    public boolean isAgentServerUsed(String agentServer) {
        StringBuilder sb = new StringBuilder(200);
        sb.append(" SELECT G_AGENT_SERVERS.* FROM G_AGENT_SERVERS ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(GAgentServers.class);
        List<GAgentServers> statusList = query.list();

        if(statusList.isEmpty()) {
            //If there is no record in G_AGENT_SERVERS
            return true;
        } else {
            sb = new StringBuilder(200);
            sb.append(" SELECT G_AGENT_SERVERS.* \n" +
                    "FROM G_AGENT_SERVERS\n" +
                    "WHERE UPPER(AGENT_SERVER) = :agentServer AND AGENT_SERVERS_PK =\n" +
                    "  (SELECT AGENT_SERVERS_PK\n" +
                    "  FROM G_AGENT_STATUS\n" +
                    "  WHERE AGENT_STATUS_PK =\n" +
                    "    (SELECT MAX(AGENT_STATUS_PK) FROM G_AGENT_STATUS)) ");
            NativeQuery query2 = session.createNativeQuery(sb.toString());
            query2.setParameter("agentServer", agentServer.toUpperCase());
            query2.addEntity(GAgentServers.class);
            statusList = query2.list();
            return !statusList.isEmpty();
        }
    }

    public void update(GAgentStatus status) {
        Session s = sessionFactory.getCurrentSession();
        s.update(status);
    }
}
