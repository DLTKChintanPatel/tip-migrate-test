// LINT_TAG 4FA82081486478000231193BE4B52E5D8E4AF1A1FA5A9344ACFA82ADEDC653E9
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
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;

@Repository(value = "StgWorkOrderOperationStepsDAO")
@Transactional
public class StgWorkOrderOperationStepsDAO extends BaseDAO {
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order Operation Steps: " + stgWorkOrderOperationSteps.getStepOrder() + "/" + stgWorkOrderOperationSteps.getOperationCode(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgWorkOrderOperationSteps, logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgWorkOrderOperationSteps.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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

    public GWorkOrderOperationSteps getGWoOperationSteps(String workOrder, Long stepOrder, Long stepOrderSub,
                                                         Long auditTrailRevision, String hostOrganization, Long hostItemid,
                                                         String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(1024);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" SELECT * \n");
        } else {
            sql.append(" SELECT TOP 1 * \n");
        }
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS gwoos "+getNolockString());
        sql.append(" WHERE gwoos.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" AND gwoos.R_STATUS = 'A' \n");
        sql.append(" AND gwoos.WORK_ORDER = :workOrder \n");
        sql.append(" AND gwoos.STEP_ORDER = :stepOrder \n");
        sql.append(" AND gwoos.STEP_ORDER_SUB = :stepOrderSub \n");
        sql.append(" AND gwoos.HOST_ITEMID = :hostItemId \n");
        sql.append(" AND gwoos.STEP_SN in (SELECT MAX(STEP_SN) \n");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS gwoos2 "+getNolockString());
        sql.append(" WHERE gwoos2.WORK_ORDER = gwoos.WORK_ORDER \n");
        sql.append(" AND gwoos2.STEP_ORDER = gwoos.STEP_ORDER \n");
        sql.append(" AND gwoos2.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB \n");
        sql.append(" AND gwoos2.BUSINESS_UNIT = gwoos.BUSINESS_UNIT \n");
        if(auditTrailRevision != null) {
            sql.append(" AND gwoos2.AUDIT_TRAIL_REVISION <= :auditTrailRevision \n");
        }
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" AND ROWNUM = 1");
        }
        sql.append(" GROUP BY GROUP_ID) \n");
        sql.append(" ORDER BY STEP_SN DESC \n");


        NativeQuery query = session.createNativeQuery(sql.toString(), GWorkOrderOperationSteps.class);
        query.setParameter("workOrder", workOrder);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);
        query.setParameter("hostItemId", hostItemid);
        query.setParameter("businessUnit", businessUnit);
        if(auditTrailRevision != null) {
            query.setParameter("auditTrailRevision", auditTrailRevision);
        }

        GWorkOrderOperationSteps response = (GWorkOrderOperationSteps) query.uniqueResult();
        if (Objects.isNull(response)) {
            response = new GWorkOrderOperationSteps();
            response.setBusinessUnit(businessUnit);
            response.setRStatus("A");
            response.setWorkOrder(workOrder);
            response.setStepOrder(stepOrder);
            response.setStepOrderSub(stepOrderSub);
            response.setHostOrganization(hostOrganization);
            response.setHostItemid(hostItemid);
            response.setAuditTrailRevision(auditTrailRevision);
        }

        return response;
    }

    public List<StgWorkOrderOperationSteps> getStgWoOperationSteps(long routeHeaderId, String businessUnit) {
        return getStgWoOperationSteps(routeHeaderId, businessUnit, Boolean.TRUE);
    }

    public List<StgWorkOrderOperationSteps> getStgWoOperationSteps(long routeHeaderId, String businessUnit, Boolean includeRStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(Boolean.TRUE.equals(includeRStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        }
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrderRouteHeaderId", routeHeaderId));
        return queryList(StgWorkOrderOperationSteps.class, conditions, session);
    }

    private void validateWoOperationStep(StgWorkOrderOperationSteps stgWorkOrderOperationSteps, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgWorkOrderOperationSteps, logId, agentInfo, currentTime, logs);
        stgWorkOrderOperationSteps.validateAllStringColumns(validationDto);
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
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
