// LINT_TAG AE2111DF283CAEBB76FBC83BB7A8ED9557FED230563F0B4BD242C8E1153860FA
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository(value = "tmPersonnelBumDAO")
public class TmPersonnelBumDAO {
    final static Logger logger = LogManager.getLogger(StgPersonnelBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public Boolean saveOrUpdateTmPersonnelBum(TmPersonnelBum tmPersonnelBum, Boolean newRecord, long logId,
                                              AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws  Exception {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newRecord) {
                session.save(tmPersonnelBum);
            } else {
                session.update(tmPersonnelBum);
            }
             tx.commit();
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved TmPersonnelBum record Dept num : " + tmPersonnelBum.getDeptNum() + " Exception " + e.getMessage(), logs);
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

    public TmPersonnelBum getTmPersonnelBumByPersonnelId(AgentInfoDTO agentInfo,Long Pisn, String businessUnit, long logId, List<AgentLogDTO> logs) throws Exception {
        TmPersonnelBum tmPersonnelBum = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(TmPersonnelBum.class);
            cr.add(Restrictions.eq("pisn", Pisn));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            tmPersonnelBum = (TmPersonnelBum) cr.uniqueResult();
            
            if (tmPersonnelBum == null) {
                tmPersonnelBum = new TmPersonnelBum();
                tmPersonnelBum.setBusinessUnit(businessUnit);
                tmPersonnelBum.setRevision(1);
            }
            
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, " Exception " + e.getMessage(), logs);
            logger.error(e);
            throw e;
        } 
        return tmPersonnelBum;
    }
    
    public StgPersonnelBum getStgPersonnelBumByPersonnelId(AgentInfoDTO agentInfo, String personnelId, String businessUnit, long logId, List<AgentLogDTO> logs) {
        StgPersonnelBum stgPersonnelBum = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(StgPersonnelBum.class);
            cr.add(Restrictions.eq("personnelId", personnelId));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("rStatus", "A"));
            stgPersonnelBum = (StgPersonnelBum) cr.uniqueResult();
                       
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, " Exception " + e.getMessage(), logs, stackTrace);
        }
        return stgPersonnelBum;
    }
}
