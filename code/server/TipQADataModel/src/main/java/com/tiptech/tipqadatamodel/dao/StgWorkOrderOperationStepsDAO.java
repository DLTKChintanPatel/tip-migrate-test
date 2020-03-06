// LINT_TAG F860C8B9DDCC475D57953CF1A162B543496F0E44D21D2DB17612D89FDB219F7F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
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
import org.hibernate.query.NativeQuery;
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

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GWorkOrderOperationStepsDAO workOrderOperationStepsDAO;
    
    public Boolean saveWorkOrderOperationSteps(StgWorkOrderOperationSteps stgWorkOrderOperationSteps, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        try {
           validateWoOperationStep(stgWorkOrderOperationSteps, logId, agentInfo, logs);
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order Operation Steps: " + stgWorkOrderOperationSteps.getStepOrder() + "/" + stgWorkOrderOperationSteps.getOperationCode(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            stgWorkOrderOperationSteps.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved work order: " + stgWorkOrderOperationSteps.getStepOrder()+ "/" + stgWorkOrderOperationSteps.getOperationCode() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            logger.error("StgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps", e);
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

    private void validateWoOperationStep(StgWorkOrderOperationSteps stgWorkOrderOperationSteps, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgWorkOrderOperationSteps.setBusinessUnit(stgWorkOrderOperationSteps.validate("BUSINESS_UNIT", stgWorkOrderOperationSteps.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setrStatus(stgWorkOrderOperationSteps.validate("R_STATUS", stgWorkOrderOperationSteps.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setTransType(stgWorkOrderOperationSteps.validate("TRANS_TYPE", stgWorkOrderOperationSteps.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setStepOrderDesc(stgWorkOrderOperationSteps.validate("STEP_ORDER_DESC", stgWorkOrderOperationSteps.getStepOrderDesc(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setOperationCode(stgWorkOrderOperationSteps.validate("OPERATION_CODE", stgWorkOrderOperationSteps.getOperationCode(), 15, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setWorkCenter(stgWorkOrderOperationSteps.validate("WORK_CENTER", stgWorkOrderOperationSteps.getWorkCenter(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setOperationStatus(stgWorkOrderOperationSteps.validate("OPERATION_STATUS", stgWorkOrderOperationSteps.getOperationStatus(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setDeptCode(stgWorkOrderOperationSteps.validate("DEPT_CODE", stgWorkOrderOperationSteps.getDeptCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setReworkType(stgWorkOrderOperationSteps.validate("REWORK_TYPE", stgWorkOrderOperationSteps.getReworkType(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setProcessCode(stgWorkOrderOperationSteps.validate("PROCESS_CODE", stgWorkOrderOperationSteps.getProcessCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setToolNum(stgWorkOrderOperationSteps.validate("TOOL_NUM", stgWorkOrderOperationSteps.getToolNum(), 32, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setPriorityOverrideType(stgWorkOrderOperationSteps.validate("PRIORITY_OVERRIDE_TYPE", stgWorkOrderOperationSteps.getPriorityOverrideType(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setSkillLevel(stgWorkOrderOperationSteps.validate("SKILL_LEVEL", stgWorkOrderOperationSteps.getSkillLevel(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setLaunchExternalType(stgWorkOrderOperationSteps.validate("LAUNCH_EXTERNAL_TYPE", stgWorkOrderOperationSteps.getLaunchExternalType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setOperationRemarks(stgWorkOrderOperationSteps.validate("OPERATION_REMARKS", stgWorkOrderOperationSteps.getOperationRemarks(), 255, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setAltOperation(stgWorkOrderOperationSteps.validate("ALT_OPERATION", stgWorkOrderOperationSteps.getAltOperation(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setOperationDesc(stgWorkOrderOperationSteps.validate("OPERATION_DESC", stgWorkOrderOperationSteps.getOperationDesc(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setOpControlInspection(stgWorkOrderOperationSteps.validate("OP_CONTROL_INSPECTION", stgWorkOrderOperationSteps.getOpControlInspection(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setOpControlManufacturing(stgWorkOrderOperationSteps.validate("OP_CONTROL_MANUFACTURING", stgWorkOrderOperationSteps.getOpControlManufacturing(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrderOperationSteps.setOpControlOsp(stgWorkOrderOperationSteps.validate("OP_CONTROL_OSP", stgWorkOrderOperationSteps.getOpControlOsp(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
    }

    public Boolean saveOrUpdateGWOOperationSteps(AgentInfoDTO agentInfo, GWorkOrderOperationSteps gWorkOrderOperationSteps, boolean isNew, long logId, List<AgentLogDTO> logs) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean result = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            result = saveOrUpdateGWOOperationSteps(gWorkOrderOperationSteps, isNew, session);

            tx.commit();
        } catch( Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Failed to save work order operation steps: " + gWorkOrderOperationSteps.getWorkOrder() + "; Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            session.close();
        }
        return result;
    }

    public Boolean saveOrUpdateGWOOperationSteps(GWorkOrderOperationSteps gWorkOrderOperationSteps, boolean isNew, Session session) throws Exception {

        ZNextId zNextIdStepSN = null;
        if(gWorkOrderOperationSteps.getStepSn() == 0 && isNew){
            zNextIdStepSN = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", gWorkOrderOperationSteps.getBusinessUnit(), "STEP_SN");
            gWorkOrderOperationSteps.setStepSn(zNextIdStepSN.getNextId());
        }

        ZNextId zNextIdGroupId = null;
        if(gWorkOrderOperationSteps.getGroupId() == 0 && isNew){
            zNextIdGroupId = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", gWorkOrderOperationSteps.getBusinessUnit(), "GROUP_ID");
            gWorkOrderOperationSteps.setGroupId(zNextIdGroupId.getNextId());
        }

        Boolean isSuccess = false;

        if(isNew){
            session.save(gWorkOrderOperationSteps);
        }
        else{
            session.update(gWorkOrderOperationSteps);
        }

        isSuccess = true;

        return isSuccess;
    }

    public void updateRStatusForRouteHeader(long routeHeaderId, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("UPDATE STG_WORK_ORDER_OPERATION_STEPS ");
        sql.append("SET R_STATUS = :successRStatus ");
        sql.append("WHERE WORK_ORDER_ROUTE_HEADER_ID = :routeHeaderId ");
        sql.append("AND R_STATUS = 'A' ");
        sql.append("AND BUSINESS_UNIT = :businessUnit ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("successRStatus", "C");
        query.setParameter("routeHeaderId", routeHeaderId);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

    }
}
