// LINT_TAG 1F191BD4C80610C1C27106545B832040BB58634C961FAAEFBF9733D7DD797E37
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.List;
import java.util.Objects;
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

@Repository(value = "StgWorkOrderOperationStepsDAO")
@Transactional
public class StgWorkOrderOperationStepsDAO {
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;
    
    public Boolean saveWorkOrderOperationSteps(StgWorkOrderOperationSteps stgWorkOrderOperationSteps, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        try {
            if (stgWorkOrderOperationSteps.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgWorkOrderOperationSteps);
                }
                else{
                    session.update(stgWorkOrderOperationSteps);
                }

                tx.commit();
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order: " + stgWorkOrderOperationSteps.getWorkOrderOperationStepsId(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            stgWorkOrderOperationSteps.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved work order: " + stgWorkOrderOperationSteps.getWorkOrderOperationStepsId() + "; Exception: " + e.getMessage(), logs);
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
    
    public GWorkOrderOperationSteps getGWoOperationSteps(String workOrder, Long stepOrder, String hostOrganization, Long stepOrderSub, Long hostItemid, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        //DetachedCriteria maxSn = DetachedCriteria.forClass(GWorkOrderOperationSteps.class);
        //maxSn.setProjection(Projections.max("stepSn"));
        
        Criteria cr = session.createCriteria(GWorkOrderOperationSteps.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("stepOrder", stepOrder));
        cr.add(Restrictions.eq("stepOrderSub", stepOrderSub));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.add(Restrictions.eq("hostItemid", hostItemid));
        //cr.add(Property.forName("stepSn").eq(maxSn));
        
        cr.addOrder(Order.desc("stepSn"));
        cr.setMaxResults(1);
        
        GWorkOrderOperationSteps response = (GWorkOrderOperationSteps) cr.uniqueResult();
        if (Objects.isNull(response)) {
            response = new GWorkOrderOperationSteps();
            response.setBusinessUnit(businessUnit);
            response.setRStatus("A");
            response.setWorkOrder(workOrder);
            response.setStepOrder(stepOrder);
            response.setStepOrderSub(stepOrderSub);
            response.setHostOrganization(hostOrganization);
            response.setHostItemid(hostItemid);
        }
        return response;
    }
    
    public List<StgWorkOrderOperationSteps> getStgWoOperationSteps(long routeHeaderId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(StgWorkOrderOperationSteps.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        cr.add(Restrictions.eq("workOrderRouteHeaderId", routeHeaderId));
        
        List<StgWorkOrderOperationSteps> response = (List<StgWorkOrderOperationSteps>) cr.list();
        return response;
    }
}
