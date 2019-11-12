// LINT_TAG DC1E0EB18EC70AF8D49FC579037E9BAB452F6756DA8E7F94D398CEBF7E360503
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "AcIdsDAO")
public class AcIdsDAO {
    final static Logger logger = LogManager.getLogger(TmPersonnelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    public AcIds getAcIdsByPersonnelId(String personnelId, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) {
        AcIds acIds = new AcIds();
        Session session = null;
        try {
            session = sessionFactory.openSession();
            Criteria cr = session.createCriteria(AcIds.class);
            cr.add(Restrictions.eq("personnelId", personnelId));
            acIds = (AcIds) cr.uniqueResult();
            session.close();
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "getAcIdsByPersonnelId record: Exception " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return acIds;
    }

    public Boolean saveOrUpdateAcIds(AcIds acIds, boolean newRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) {
        Boolean response = true;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            if (newRecord) {
                session.save(acIds);
            } else {
                session.update(acIds);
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
