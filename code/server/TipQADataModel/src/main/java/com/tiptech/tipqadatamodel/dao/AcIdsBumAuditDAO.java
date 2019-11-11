// LINT_TAG 201D29EBB99FEFF28179C90CFA3C854E8968FD3A6DFA1AB550A8D0701C6666E9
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

    public Boolean saveOrUpdateAcIdsBum(AcIdsBumAudit acIdsBumAudit, Boolean newRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) {
        Boolean response = false;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            if (newRecord) {
                session.save(acIdsBumAudit);
            } else {
                session.update(acIdsBumAudit);
            }
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "saveOrUpdateAcIdsBum: Exception " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return response;
    }
}
