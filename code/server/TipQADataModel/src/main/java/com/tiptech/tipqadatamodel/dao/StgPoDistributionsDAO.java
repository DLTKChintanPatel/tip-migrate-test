// LINT_TAG BA43D0A9C555F0F5691FB0D29B725EF512CD48F9A7429240B9CC7766BD2D273C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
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

@Repository(value = "StgPoDistributionsDAO")
@Transactional
public class StgPoDistributionsDAO {
    final static Logger logger = LogManager.getLogger(StgPoDistributions.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Transactional
    public Boolean savePoDistributions(StgPoDistributions poDistributions, Boolean isNewRecord, long logId,
                                       AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
//            validatePoDistribution(poDistributions,logId,agentInfo) @TODO
            if (poDistributions.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(poDistributions);
                }
                else{
                    session.update(poDistributions);
                }

                tx.commit();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved Po Distribution : " + poDistributions.getPoNumber() + "; Id: " + poDistributions.getPoDistributionId()));
            }
            response = true;
        } catch (Exception e) {
            poDistributions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved Po Distribution : " + poDistributions.getPoNumber() + "; Id: " + poDistributions.getPoDistributionId() + "; Exception: " + e.getMessage()));
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }finally {
            session.close();
        }
        return  response;
    }

    public StgPoDistributions getPoDistribution (String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgPoDistributions.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        return (StgPoDistributions) cr.uniqueResult();
    }
}
