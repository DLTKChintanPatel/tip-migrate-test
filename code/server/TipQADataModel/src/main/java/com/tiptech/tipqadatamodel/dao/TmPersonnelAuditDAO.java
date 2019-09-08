// LINT_TAG EE2D6EA8C6458563B58A38939DFDC70A3108B32B3EE59576FD4F76E8FD40954B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TmPersonnelAudit;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.List;
import com.tiptech.tipqadatamodel.util.AgentLog;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "tmPersonnelAuditDAO")
public class TmPersonnelAuditDAO {
    final static Logger logger = LogManager.getLogger(TmPersonnelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    public Boolean saveOrUpdatePersonnel(TmPersonnelAudit tmPersonnelAudit, Boolean isNewRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            session.saveOrUpdate(tmPersonnelAudit);
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "saveOrUpdate TmPersonnelAudit record: Exception " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return response;
    }
}
