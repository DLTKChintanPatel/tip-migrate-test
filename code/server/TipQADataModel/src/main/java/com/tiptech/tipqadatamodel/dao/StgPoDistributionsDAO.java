// LINT_TAG 47D90377162DEF228DAC986B89CDE416D1BAEE5A02AE3A387CD4656B108B709C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Arrays;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "StgPoDistributionsDAO")
@Transactional
public class StgPoDistributionsDAO extends BaseDAO{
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Po Distribution : " + poDistributions.getPoNumber() + "; Id: " + poDistributions.getPoDistributionId(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail : " + poDistributions, logs);
            }
            response = true;
        } catch (Exception e) {
            poDistributions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,"Saved Po Distribution : " + poDistributions.getPoNumber() + "; Id: " + poDistributions.getPoDistributionId() + "; Exception: " + e.getMessage(), logs );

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
        return getPoDistribution(receiverNum, businessUnit, Boolean.TRUE);
    }

    public List<StgPoDistributions> getPoDistribution (String receiverNum, String businessUnit, Boolean includeRStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(Boolean.TRUE.equals(includeRStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgPoDistributions.class, conditions, session);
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
