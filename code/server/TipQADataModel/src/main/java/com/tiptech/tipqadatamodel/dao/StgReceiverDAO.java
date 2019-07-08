// LINT_TAG D5AC89CFB219A10341D60F27A30F5081C8FF49B5F3326186FCF0655447BEBA10
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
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
    public Boolean saveReceiver(StgReceiver stgReceiver, Boolean isNewRecord,  long logId, AgentInfoDTO agentInfo) throws IOException, SQLException{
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
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Receiver: " + stgReceiver.getReceiverNum());
            }
            response = true;
        } catch (Exception e) {
            stgReceiver.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Receiver: " +  stgReceiver.getReceiverNum() + "; Exception: " + e.getMessage());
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

    public List<StgReceiver> getRceiverList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgReceiver.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgReceiver> response = (List<StgReceiver>) cr.list();
        return response;

    }

}
