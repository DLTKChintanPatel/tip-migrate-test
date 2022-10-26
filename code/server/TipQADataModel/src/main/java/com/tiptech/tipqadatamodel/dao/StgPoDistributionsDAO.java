// LINT_TAG 6F7B815D3B23455350B802400CC1730EEA8B56D1BC37D91908258943FD2371F2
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
            validatePoDistribution(poDistributions,logId,agentInfo);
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Po Distribution : " + poDistributions.getPoNumber() + "; Id: " + poDistributions.getPoDistributionId(), logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail : " + poDistributions, logs);
            }
            response = true;
        } catch (Exception e) {
            poDistributions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,"Saved Po Distribution : " + poDistributions.getPoNumber() + "; Id: " + poDistributions.getPoDistributionId() + "; Exception: " + e.getMessage(), logs );
            
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }finally {
            session.close();
        }
        return response;
    }

    public List<StgPoDistributions> getPoDistribution (String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgPoDistributions.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgPoDistributions> result = cr.list();
        return result;
    }

    private void validatePoDistribution(StgPoDistributions poDistributions, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        poDistributions.setBusinessUnit(poDistributions.validate("BUSINESS_UNIT", poDistributions.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        poDistributions.setReceiverNum(poDistributions.validate("RECEIVER_NUM", poDistributions.getReceiverNum(), 50, true, logId, agentInfo, agentLog));
        poDistributions.setProject(poDistributions.validate("PROJECT", poDistributions.getProject(), 50, false, logId, agentInfo, agentLog));
        poDistributions.setPoNumber(poDistributions.validate("PO_NUMBER", poDistributions.getPoNumber(), 20, false, logId, agentInfo, agentLog));
        poDistributions.setHostOrganization(poDistributions.validate("HOST_ORGANIZATION", poDistributions.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
        poDistributions.setrStatus(poDistributions.validate("R_STATUS", poDistributions.getrStatus(), 1, true, logId, agentInfo, agentLog));
        poDistributions.setTransType(poDistributions.validate("TRANS_TYPE", poDistributions.getTransType(), 1, true, logId, agentInfo, agentLog));
    }

}
