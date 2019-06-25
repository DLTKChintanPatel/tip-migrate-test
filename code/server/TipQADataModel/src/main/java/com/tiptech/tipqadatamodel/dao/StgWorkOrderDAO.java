// LINT_TAG 8D62EC80931B69BCDB3754CFB7889AD308D201A1DC87ED611455E20E56F0DF84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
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
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgWorkOrderDAO")
@Transactional
public class StgWorkOrderDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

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
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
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
        } finally {
            session.close();
        }
        
        return response;
    }
    
    public GItemMaster getRouteInfo(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("RStatus", "A"));

        GItemMaster gItemMaster = (GItemMaster) cr.uniqueResult();
        return gItemMaster;
    }
    
    public Long getTemplateRouteRev(String routeCodeSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRev = DetachedCriteria.forClass(GRouteCode.class);
        maxRev.setProjection(Projections.max("routeRev"));
        
        Criteria cr = session.createCriteria(GRouteCode.class);
        cr.add(Restrictions.eq("routeCode", routeCodeSn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Property.forName("routeRev").eq(maxRev));
        
        GRouteCode routeCode = (GRouteCode) cr.uniqueResult();
        
        if (Objects.isNull(routeCode)) {
            return null;
        } else {
            return (Long) routeCode.getRouteRev();
        }
    }
    
    public Boolean checkIfExistsWarehouse(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWarehouse.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("reqBaanAutomation", "F"));
        cr.add(Restrictions.eq("autoCompleteReceiver", "F"));
        cr.add(Restrictions.eq("costpointLeftpadRisn", "F"));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        GWarehouse warehouse = (GWarehouse) cr.uniqueResult();
        
        if (warehouse != null) {
            return true;
        } else {
            return false;
        }
    }
}
