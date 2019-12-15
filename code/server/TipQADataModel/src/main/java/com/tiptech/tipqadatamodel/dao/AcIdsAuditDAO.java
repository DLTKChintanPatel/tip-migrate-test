// LINT_TAG 41A5FFF4CA08DECA01196579A50C8F5E1931D3A210AE7B62F479C54C07F4FFD2
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsAudit;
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

@Repository(value = "acIdsAuditDAO")
public class AcIdsAuditDAO {
    final static Logger logger = LogManager.getLogger(TmPersonnelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    public Boolean saveOrUpdateAcIdsAudit(AcIdsAudit acIdsAudit, boolean newRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newRecord) {
                session.save(acIdsAudit);
            } else {
                session.update(acIdsAudit);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "saveOrUpdateAcIds record: Exception " + e.getMessage(), logs);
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
