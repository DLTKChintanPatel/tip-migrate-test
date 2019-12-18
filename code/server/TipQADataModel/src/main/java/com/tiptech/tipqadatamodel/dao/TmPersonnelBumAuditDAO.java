// LINT_TAG B0A96305E78B13E09BCDDFD3BCBB5AC8BA34A5EDB6273745DE3C80C5B2F216A9
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TmPersonnelBumAudit;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository(value = "tmPersonnelBumAuditDAO")
public class TmPersonnelBumAuditDAO {
    final static Logger logger = LogManager.getLogger(StgPersonnelBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public Boolean saveOrUpdateTmPersonnelBumAudit(TmPersonnelBumAudit tmPersonnelBumAudit, Boolean newRecord, long logId,
                                              AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws  Exception {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            
            if (newRecord) {
                session.save(tmPersonnelBumAudit);
            } else {
                session.update(tmPersonnelBumAudit);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved TmPersonnelBumAudit record Dept num : " + tmPersonnelBumAudit.getDeptNum() + " Exception " + e.getMessage(), logs);
            logger.error(e);
            if(tx!= null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
}
