// LINT_TAG 2976DCF0DD9F9B94B4BDD55E73DEA1CF3B52213EAE66EC02DFF2D3FF9E0D046B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgLocationCodes;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository(value = "StgLocationCodesDAO")
@Transactional
public class StgLocationCodesDAO {
    final static Logger logger = LogManager.getLogger(StgLocationCodesDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public Boolean saveLocationCodes(StgLocationCodes locationCodes, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
//            validateLocationCode(locationCodes,logId,agentInfo)  //TODO
            if(locationCodes.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if(isNewRecord) {
                    session.save(locationCodes);
                }
                else {
                    session.update(locationCodes);
                }
                tx.commit();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                        "Saved Location Code: " +  locationCodes.getLocationCode()));
            }
            response = true;
        }
        catch (Exception e) {
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved Location Code: " + locationCodes.getLocationCode() + "; Exception: " + e.getMessage()));

            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        finally {
            session.close();
        }
        return  response;
    }

    List<StgLocationCodes> getLocationCodes(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgLocationCodes.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgLocationCodes> response =(List<StgLocationCodes>) cr.list();
        return  response;
    }

    StgLocationCodes getLocationById(long locationId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgLocationCodes.class);
        cr.add(Restrictions.eq("locationId",locationId));
        return  (StgLocationCodes) cr.uniqueResult();
    }

}
