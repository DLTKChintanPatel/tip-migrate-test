// LINT_TAG F11619E6AFC5CF666475A9F49EDBA454DDFD1B0BADF740EE25D8DB25FC1D3AA2
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;

@Repository(value = "StgReceiverDAO")
@Transactional
public class StgReceiverDAO {
    final static Logger logger = LogManager.getLogger(StgReceiver.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;


    @Transactional
    public Boolean saveReceiver(StgReceiver stgReceiver, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
//            validateReceiver(stgReceiver, logId, agentInfo); @TODO
            if(stgReceiver.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgReceiver);
                }
                else{
                    session.update(stgReceiver);
                }

                tx.commit();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved Receiver: " + stgReceiver.getReceiverNum()));
            }
            response = true;
        } catch (Exception e) {
            stgReceiver.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved Receiver: " + stgReceiver.getReceiverNum() + "; Exception: " + e.getMessage()));
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        } finally {
            session.close();
        }
        return  response;
    }

    public List<StgReceiver> getReceiverList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgReceiver.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgReceiver> response = (List<StgReceiver>) cr.list();
        return response;
    }

    public List<GHostTrans> getGHostTransList(String hostOrderNumber, String businessUnit, String hostOrganization, String moduleType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTrans.class);
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNumber));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("moduleCode",moduleType));
        return (List<GHostTrans>) cr.uniqueResult();
    }

    public List<GHostTransDisp> getGHostTransDispList(String hostOrderNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTransDisp.class);
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        return (List<GHostTransDisp>) cr.uniqueResult();
    }

    public List<GHostTransDeliver> getHostTransDeliverList(String transId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTransDeliver.class);
        cr.add(Restrictions.eq("GHostTransId", transId));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        return (List<GHostTransDeliver>) cr.uniqueResult();
    }

}
