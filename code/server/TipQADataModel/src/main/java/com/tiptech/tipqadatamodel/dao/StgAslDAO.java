// LINT_TAG 1A67DAA425C46DECD5953C6E658B1BA760DAF994B236846E70D1E4F30F1ECEB5
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;


/**
 * @author touhid
 */
@Repository(value = "StgAslDAO")
public class StgAslDAO implements StgDao<StgAsl, SrPartNumberStatus> {
    private final SessionFactory factory;

    @Autowired
    private AgentLog agentLog;
    @Autowired
    public StgAslDAO(SessionFactory factory) {
        this.factory = factory;
    }

    @Override
    public SrPartNumberStatus getById(long id, String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPartNumberStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srPartNumberStatusPk", id));
        return (SrPartNumberStatus) cr.uniqueResult();
    }

    @Override
    public List<StgAsl> getList(String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAsl.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        return (List<StgAsl>) cr.list();
    }

    @Override
    public void save(SrPartNumberStatus b) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(b);
    }

    @Override
    public void create(StgAsl e) {
        Session session = factory.getCurrentSession();
        session.save(e);
    }

    @Override
    public void update(StgAsl e) {
        Session session = factory.getCurrentSession();
        session.update(e);
    }

    public Boolean saveASL(StgAsl asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;


        Session session = factory.openSession();
        try {
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(asl);
                }
                else{
                    session.update(asl);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved asl: " + asl.getId());
            }
            response = true;
        }
        catch (Exception e) {
            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved asl: " + asl.getId()+ "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

        return response;
    }

    public Boolean saveASLStatus(StgAslStatus asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;


        Session session = factory.openSession();
        try {
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(asl);
                }
                else{
                    session.update(asl);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved asl status: " + asl.getId());
            }
            response = true;
        }
        catch (Exception e) {
            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved asl status: " + asl.getId()+ "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

        return response;
    }
}


