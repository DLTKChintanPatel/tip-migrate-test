// LINT_TAG 6DDA330B38A615875D67D563BCB8E4AC19AAA5EBB906861376F96D863237D2F9
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dao.BaseDAO.ConditionType;
import com.tiptech.tipqadatamodel.dao.BaseDAO.QueryCondition;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "acIdsBumDAO")
public class AcIdsBumDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(AcIdsBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    @Transactional
    public AcIdsBum getAcIdsBumByLoginId(String loginId, String businessUnit, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        AcIdsBum acIdsBum = null;
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            acIdsBum = querySingle(AcIdsBum.class, conditions);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "getAcIdsBumByLoginId: Exception " + e.getMessage(), logs, stackTrace);
            logger.error(e);
            throw e;
        } 
        return acIdsBum;
    }

    public Boolean saveOrUpdateAcIdsBum(AcIdsBum acIdsBum, Boolean newRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newRecord) {
                session.save(acIdsBum);
            } else {
                session.update(acIdsBum);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "saveOrUpdateAcIdsBum: Exception " + e.getMessage(), logs, stackTrace);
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
