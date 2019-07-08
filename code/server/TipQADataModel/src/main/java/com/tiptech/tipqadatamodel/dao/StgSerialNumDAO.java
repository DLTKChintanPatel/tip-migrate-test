// LINT_TAG 5F7F46591484A9055B7F1A1E93CA1A061403A104BF44E5F8FCBF59D9E2AE75DD
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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

@Repository(value = "StgSerialNumDAO")
@Transactional
public class StgSerialNumDAO {
    final static Logger logger = LogManager.getLogger(StgSerialNum.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Transactional
    public Boolean saveSerialNum(StgSerialNum serialNum, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
//            validateSerialNum(serialNum,logId,agentInfo); @TODO
            if (serialNum.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(serialNum);
                } else {
                    session.update(serialNum);
                }

                tx.commit();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Serial Num: " + serialNum.getSerialNumber());
            }
            response = true;
        } catch (Exception e) {
            serialNum.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Serial Num: " + serialNum.getReceiverNum() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

}
