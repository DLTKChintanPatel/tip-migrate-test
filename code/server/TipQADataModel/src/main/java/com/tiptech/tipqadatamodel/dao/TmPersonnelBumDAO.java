// LINT_TAG 774EEA615F711408DA628351F62042C1F2E3D3EDD1EB3F3D2131E5A5B1E5B747
package com.tiptech.tipqadatamodel.dao;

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
        try {
            Session session = sessionFactory.openSession();
            if (newRecord) {
                session.save(tmPersonnelBum);
            } else {
                session.update(tmPersonnelBum);
            }
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved TmPersonnelBum record Dept num : " + tmPersonnelBum.getDeptNum() + " Exception " + e.getMessage(), logs);
        }
        return response;
    }

    public TmPersonnelBum getTmPersonnelBumByPersonnelId(String personnelId, String businessUnit) {
        TmPersonnelBum tmPersonnelBum = null;
        try {
            Session session = sessionFactory.openSession();
            Criteria cr = session.createCriteria(TmPersonnelBum.class);
            cr.add(Restrictions.eq("personnelId", personnelId));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            tmPersonnelBum = (TmPersonnelBum) cr.uniqueResult();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return tmPersonnelBum;
    }
}
