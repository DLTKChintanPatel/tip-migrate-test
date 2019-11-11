// LINT_TAG DA849799857D3D71A460685CF6E4F3E3EB3F6C822B490C496A7C02285B1DA931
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

    public Boolean saveOrUpdateAcIdsAudit(AcIdsAudit acIdsAudit, boolean newRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) {
        Boolean response = true;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            if (newRecord) {
                session.save(acIdsAudit);
            } else {
                session.update(acIdsAudit);
            }
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "saveOrUpdateAcIds record: Exception " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return response;
    }
}
