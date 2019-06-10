// LINT_TAG DCFF6573ED76D0A1D2EE7FD473EA6123E782D59CDFE766E65741F2E21D15FD1C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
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
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;


public class StgWorkOrderDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public StgWorkOrder getWorkOrder(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(StgWorkOrder.class);
        Projection proj = Projections.max("stgWorkOrderSn");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit)); 
        maxRevisionQuery.setProjection(proj); 
 
        Criteria cr = session.createCriteria(StgWorkOrder.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("stgWorkOrderSn", maxRevisionQuery));
        StgWorkOrder workOrder = (StgWorkOrder) cr.uniqueResult();   
        if (Objects.isNull(workOrder)) {
            workOrder = new StgWorkOrder();
        }
        return workOrder;
    }
    
    public GWorkOrders getWorkOrder(String businessUnit, String workOrder){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWorkOrders.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GWorkOrders workOrderResult = (GWorkOrders) cr.uniqueResult();   
        if (Objects.isNull(workOrderResult)) {
            workOrderResult = new GWorkOrders();
            workOrderResult.setWorkOrder(workOrder);
            workOrderResult.setBusinessUnit(businessUnit);
            
            //defaults for new record
            workOrderResult.setRStatus("A");
        }
        return workOrderResult;
    }
    
    public List<StgWorkOrder> getWorkOrders(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWorkOrder.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        List<StgWorkOrder> response = (List<StgWorkOrder>) cr.list();
        return response;
    }
    
    public Boolean saveWorkOrder(StgWorkOrder workOrder, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        
        Session session = sessionFactory.openSession();
        try {
            if (workOrder.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(workOrder);
                }
                else{
                    session.update(workOrder);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, 
                        "Saved work order: " + workOrder.getWorkOrder());
            }
            response = true;
        } 
        catch (Exception e) {
            workOrder.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved Work order: " + workOrder.getWorkOrder()+ "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return response;
    }
}
