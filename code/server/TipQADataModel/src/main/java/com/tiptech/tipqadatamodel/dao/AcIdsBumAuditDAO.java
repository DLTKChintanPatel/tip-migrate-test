// LINT_TAG 67D166935A38A8BE42CC2B0B6B67E3FF238714C84F186F629A78AFD504916D3C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "acIdsBumAuditDAO")
public class AcIdsBumAuditDAO {
    final static Logger logger = LogManager.getLogger(StgPersonnelBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    public Boolean saveOrUpdateAcIdsBum(AcIdsBumAudit acIdsBumAudit, Boolean newRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newRecord) {
                session.save(acIdsBumAudit);
            } else {
                session.update(acIdsBumAudit);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "saveOrUpdateAcIdsBum: Exception " + e.getMessage(), logs);
            logger.error(e);
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
}
