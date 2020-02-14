// LINT_TAG 14ED36AEE27F0E80EB6C34B4C5160C30EBA8BB2989A27BDB6B657F78A0C5846C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.List;
import javax.transaction.Transactional;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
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

    @Transactional
    public AcIds getAcIdsByPersonnelId(String personnelId, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        AcIds acIds = new AcIds();
        try {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(AcIds.class);
            cr.add(Restrictions.eq("personnelId", personnelId));
            acIds = (AcIds) cr.uniqueResult();
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "getAcIdsByPersonnelId record: Exception " + e.getMessage(), logs, stackTrace);
            logger.error(e);
            acIds = null;
        } 
        return acIds;
    }

    public Boolean saveOrUpdateAcIds(AcIds acIds, boolean newRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newRecord) {
                session.save(acIds);
            } else {
                session.update(acIds);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "saveOrUpdateAcIds record: Exception " + e.getMessage(), logs, stackTrace);
            logger.error(e);
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        }  finally {
            session.close();
        }
        return response;
    }
}
