// LINT_TAG F389915D02C131300EF23676AECF350E80BFCAB74E533EB57D40F045445453AE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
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
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgWorkOrderRouteHeaderDAO")
@Transactional
public class StgWorkOrderRouteHeaderDAO {
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public List<StgWorkOrderRouteHeader> getWorkOrderRouteHeader(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWorkOrderRouteHeader.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgWorkOrderRouteHeader> response = (List<StgWorkOrderRouteHeader>) cr.list();
        return response;
    }
    
    public Boolean saveWorkOrderRouteHeader(StgWorkOrderRouteHeader stgWorkOrderRouteHeader, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        try {
            //validateWoPickList(stgWorkOrderRouteHeader, logId, agentInfo);
            if (stgWorkOrderRouteHeader.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgWorkOrderRouteHeader);
                }
                else{
                    session.update(stgWorkOrderRouteHeader);
                }

                tx.commit();
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order: " + stgWorkOrderRouteHeader.getWorkOrder(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            stgWorkOrderRouteHeader.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Work order: " + stgWorkOrderRouteHeader.getWorkOrder()+ "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    
    public StgWorkOrderRouteHeader getStgRouteHeader(String hostOrganization, String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWorkOrderRouteHeader.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.setMaxResults(1);
        cr.addOrder(Order.desc("workOrderRouteHeaderId"));
        StgWorkOrderRouteHeader response = (StgWorkOrderRouteHeader) cr.uniqueResult();
        return response;
    }
}
