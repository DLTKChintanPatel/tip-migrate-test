// LINT_TAG 9A05E3646DA7D45C7C372CF101FCADC541FE83758871811567F0B109AFA11428
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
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

@Repository(value = "StgRoutingDAO")
@Transactional
public class StgRoutingDAO {
    final static Logger logger = LogManager.getLogger(StgCustomer.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;
    
    public List<StgRouting> getRoutingList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgRouting.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgRouting> response = (List<StgRouting>) cr.list();
        return response;
    }
    
    public GRouteCode getGRouting(String routeCode, Long routingSequenceId, long routeNumber,  String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRev = DetachedCriteria.forClass(GRouteCode.class)
                .setProjection(Projections.max("routeRev"));
        
        Criteria cr = session.createCriteria(GRouteCode.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("routeCode", routeCode));
        cr.add(Property.forName("routeRev").eq(maxRev));
        cr.add(Restrictions.eq("routingSequenceId", routingSequenceId)); 
        cr.add(Restrictions.eq("routeNumber", routeNumber)); 
        GRouteCode routing = (GRouteCode) cr.uniqueResult();
        
        if (Objects.isNull(routing)) {
            routing = new GRouteCode();
            routing.setRouteCode(routeCode);
            routing.setRoutingSequenceId(routingSequenceId);
            routing.setRouteNumber(routeNumber);
            routing.setRouteRev(1);  // new route
            routing.setBusinessUnit(businessUnit);
            routing.setRStatus("A");
        }
        return routing;
    }

    public Boolean saveRouting(StgRouting stgRouting, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateRouting(stgRouting, logId, agentInfo);
            if (stgRouting.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgRouting);
                }
                else{
                    session.update(stgRouting);
                }

                tx.commit();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved Routing: " + stgRouting.getRouteCodeId()));
            }
            response = true;
        }
        catch (Exception e) {
            stgRouting.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved Routing: " + stgRouting.getRouteCodeId() + "; Exception: " + e.getMessage()));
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
    
    public List<GRouteOperationSteps> getRouteOperationStepsList (String routeCode, long routeNumber, Long stepOrder, long stepOrderSub, long hostItemId,  Long routingSequenceId, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRouteOperationSteps.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("routeCode", routeCode));
        cr.add(Restrictions.eq("routeNumber", routeNumber));
        cr.add(Restrictions.eq("stepOrder", stepOrder));
        cr.add(Restrictions.eq("stepOrderSub", stepOrderSub));
        cr.add(Restrictions.eq("hostItemid", hostItemId));
        cr.add(Restrictions.eq("routingSequenceId", routingSequenceId));
//        cr.add(Restrictions.eq("routeRev", routeRev));
        List<GRouteOperationSteps> RouteStepList = cr.list();   
        return RouteStepList;
    }
    
    public void validateRouting(StgRouting stgRouting, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        stgRouting.setRouteCode(stgRouting.validate("ROUTE_CODE", stgRouting.getRouteCode(), 32, true, logId, agentInfo, agentLog));
        stgRouting.setOperationCode(stgRouting.validate("OPERATION_CODE", stgRouting.getOperationCode(), 15, true, logId, agentInfo, agentLog));
        stgRouting.setBusinessUnit(stgRouting.validate("BUSINESS_UNIT", stgRouting.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgRouting.setrStatus(stgRouting.validate("R_STATUS", stgRouting.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgRouting.setTransType(stgRouting.validate("TRANS_TYPE", stgRouting.getTransType(), 1, true, logId, agentInfo, agentLog));
        stgRouting.setWorkOrder(stgRouting.validate("WORK_ORDER", stgRouting.getWorkOrder(), 50, false, logId, agentInfo, agentLog));
        stgRouting.setMrpRouteRev(stgRouting.validate("MRP_ROUTE_REV", stgRouting.getMrpRouteRev(), 6, false, logId, agentInfo, agentLog));
        stgRouting.setRouteDesc(stgRouting.validate("ROUTE_DESC", stgRouting.getRouteDesc(), 60, false, logId, agentInfo, agentLog));
        stgRouting.setSupersedePrev(stgRouting.validate("SUPERSEDE_PREV", stgRouting.getSupersedePrev(), 1, true, logId, agentInfo, agentLog));
        stgRouting.setOperationDesc(stgRouting.validate("OPERATION_DESC", stgRouting.getOperationDesc(), 60, false, logId, agentInfo, agentLog));
        stgRouting.setOperationRemarks(stgRouting.validate("OPERATION_REMARKS", stgRouting.getOperationRemarks(), 255, false, logId, agentInfo, agentLog));
        stgRouting.setWorkCenter(stgRouting.validate("WORK_CENTER", stgRouting.getWorkCenter(), 30, false, logId, agentInfo, agentLog));
        stgRouting.setOperationStatus(stgRouting.validate("OPERATION_STATUS", stgRouting.getOperationStatus(), 10, false, logId, agentInfo, agentLog));
        stgRouting.setDeptCode(stgRouting.validate("DEPT_CODE", stgRouting.getDeptCode(), 20, false, logId, agentInfo, agentLog));
        stgRouting.setReworkType(stgRouting.validate("REWORK_TYPE", stgRouting.getReworkType(), 1, false, logId, agentInfo, agentLog));
        stgRouting.setProcessCode(stgRouting.validate("PROCESS_CODE", stgRouting.getProcessCode(), 20, false, logId, agentInfo, agentLog));
        stgRouting.setToolNum(stgRouting.validate("TOOL_NUM", stgRouting.getToolNum(), 32, false, logId, agentInfo, agentLog));
        stgRouting.setPriorityOverrideType(stgRouting.validate("PRIORITY_OVERRIDE_TYPE", stgRouting.getPriorityOverrideType(), 1, false, logId, agentInfo, agentLog));
        stgRouting.setSkillLevel(stgRouting.validate("SKILL_LEVEL", stgRouting.getSkillLevel(), 10, false, logId, agentInfo, agentLog));
        stgRouting.setLaunchExternalType(stgRouting.validate("LAUNCH_EXTERNAL_TYPE", stgRouting.getLaunchExternalType(), 1, true, logId, agentInfo, agentLog));
        stgRouting.setWhoModified(stgRouting.validate("WHO_MODIFIED", stgRouting.getWhoModified(), 8, false, logId, agentInfo, agentLog));
        stgRouting.setStepOrderDesc(stgRouting.validate("STEP_ORDER_DESC", stgRouting.getStepOrderDesc(), 60, false, logId, agentInfo, agentLog));
        stgRouting.setAltOperation(stgRouting.validate("ALT_OPERATION", stgRouting.getAltOperation(), 1, true, logId, agentInfo, agentLog));
        stgRouting.setOpControlInspection(stgRouting.validate("OP_CONTROL_INSPECTION", stgRouting.getOpControlInspection(), 1, false, logId, agentInfo, agentLog));
        stgRouting.setOpControlManufacturing(stgRouting.validate("OP_CONTROL_MANUFACTURING", stgRouting.getOpControlManufacturing(), 1, false, logId, agentInfo, agentLog));
        stgRouting.setOpControlOsp(stgRouting.validate("OP_CONTROL_OSP", stgRouting.getOpControlOsp(), 1, false, logId, agentInfo, agentLog));
        stgRouting.setTypeRecord(stgRouting.validate("TYPE_RECORD", stgRouting.getTypeRecord(), 10, false, logId, agentInfo, agentLog));
        stgRouting.setRouteReleased(stgRouting.validate("ROUTE_RELEASED", stgRouting.getRouteReleased(), 1, true, logId, agentInfo, agentLog));
        stgRouting.setRouteType(stgRouting.validate("ROUTE_TYPE", stgRouting.getRouteType(), 1, true, logId, agentInfo, agentLog));
        stgRouting.setAlternate(stgRouting.validate("ALTERNATE", stgRouting.getAlternate(), 10, false, logId, agentInfo, agentLog));
        stgRouting.setHostMrpType(stgRouting.validate("HOST_MRP_TYPE", stgRouting.getHostMrpType(), 20, true, logId, agentInfo, agentLog));
        stgRouting.setHostOrganization(stgRouting.validate("HOST_ORGANIZATION", stgRouting.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
    }

    
}
