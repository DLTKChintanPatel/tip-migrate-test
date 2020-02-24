// LINT_TAG 5814A0B881BB24FD0395243556D7B05EAC3B997F12D43A9A4697715D51A5C126
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import javax.transaction.Transactional;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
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
    @Transactional
    public AcIds getAcIds(String personnelId, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs, String loginid, String loginAlias) throws Exception {
        AcIds acIds = new AcIds();
        try{
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append("Select\n" +
                        " *\n" +
                        " FROM\n" +
                        " AC_IDS AC\n" +
                        " WHERE\n" +
                        " R_STATUS IN ('A', 'I')\n" +
                        " AND ( 1=0 \n");
            if(!StringHelper.isNullorEmpty(personnelId)){
                sql.append(" OR AC.PERSONNEL_ID = :personnelId");
            }
            if(!StringHelper.isNullorEmpty(loginid)) {
               sql.append("  OR AC.LOGINID = :loginid");
            }
            if(!StringHelper.isNullorEmpty(loginAlias)){
                sql.append(" OR AC.LOGINID_ALIAS = :loginAlias");
            }
            sql.append(" )");

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            if(!StringHelper.isNullorEmpty(personnelId)){
               sqlQuery.setParameter("personnelId", personnelId);
            }
            if(!StringHelper.isNullorEmpty(loginid)) {
               sqlQuery.setParameter("loginid", loginid);
            }
            if(!StringHelper.isNullorEmpty(loginAlias)){
               sqlQuery.setParameter("loginAlias", loginAlias);
            }

            sqlQuery.addEntity(AcIds.class);
            acIds = (AcIds) sqlQuery.uniqueResult();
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
