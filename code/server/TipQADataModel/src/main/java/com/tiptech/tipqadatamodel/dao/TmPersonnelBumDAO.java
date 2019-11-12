// LINT_TAG F4D72D1875DE864F14044FF6799B48918FED6A34764C510FC60F1B250A48AD48
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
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
        Session session = null;
        try {
            session = sessionFactory.openSession();
            if (newRecord) {
                session.save(tmPersonnelBum);
            } else {
                session.update(tmPersonnelBum);
            }
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved TmPersonnelBum record Dept num : " + tmPersonnelBum.getDeptNum() + " Exception " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return response;
    }

    public TmPersonnelBum getTmPersonnelBumByPersonnelId(AgentInfoDTO agentInfo,Long Pisn, String businessUnit, long logId, List<AgentLogDTO> logs) {
        TmPersonnelBum tmPersonnelBum = null;
        Session session = null;
        try {
            session = sessionFactory.openSession();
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
        } finally {
            session.close();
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
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, " Exception " + e.getMessage(), logs);
        }
        return stgPersonnelBum;
    }
}
