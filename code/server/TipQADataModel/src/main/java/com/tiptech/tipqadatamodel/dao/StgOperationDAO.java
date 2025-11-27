// LINT_TAG D3F8051AA36F96593BF2B22E3619CBF09DBAE70320ED3B6E393358A314B8C8F9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "StgOperationDAO")
@Transactional
public class StgOperationDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgCustomer.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public List<StgOperation> getOperationList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgOperation> operations = queryList(StgOperation.class, conditions, session);

        // Fix for Bug 2428835: Handle null DEPARTMENT_ID values
        // Set default value of 0 for any operation with null department ID
        // This matches the behavior of other interfaces (Oracle, SAP, Deltek, D365)
        if (operations != null) {
            for (StgOperation operation : operations) {
                // Ensure departmentId is set to 0 if it was null in the database
                if (operation.getDepartmentId() == null) {
                    operation.setDepartmentId(0L);
                }
            }
        }

        return operations;
    }
    public GOperation getGOperationWithMBU(String operationCode, List<String> businessUnitList, String currentBu) {
        Session session = sessionFactory.getCurrentSession();
//        DetachedCriteria maxRev = DetachedCriteria.forClass(GOperation.class)
//                .setProjection(Projections.max("routeRev"));

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        // plan details do not exist in bg process yet
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
//        cr.add(Property.forName("routeRev").eq(maxRev));

        List<GOperation> operationList = queryList(GOperation.class, conditions, session);
        GOperation operation = null;
        if (!isNull(operationList) && !operationList.isEmpty()) {
            operation = operationList.get(0);
            for (GOperation gOp: operationList) {
                if (currentBu.equals(gOp.getBusinessUnit())) {
                    operation = gOp;
                    break;
                }
            }
        }

        if (!isNull(operation)) {
            List<QueryCondition> conditions1= new ArrayList<>();
            conditions1.add(new QueryCondition(ConditionType.EQ, "GOperationPk", operation.getGOperationPk()));
            List<GOperationHist> operationHistList = queryList(GOperationHist.class, conditions1, session);
            GOperationHist operationHist = null;
            if (!operationHistList.isEmpty()) {
                operationHist = operationHistList.get(0);
                for (GOperationHist current : operationHistList) {
                    if (current.getRevision() > operationHist.getRevision()) {
                        operationHist = current;
                    }
                }
            }
            if (!isNull(operationHist)) {
                operation.setGOperationHistPk(operationHist.getGOperationHistPk());
            }
        }

//        if (Objects.isNull(operation)) {
//            operation = new GOperation();
//            operation.setOperationCode(operationCode);
////            operation.setRoutingSequenceId(routingSequenceId);
////            routing.setRouteNumber(routeNumber);
////            operation.setRouteRev(1);  // new route
//            operation.setBusinessUnit(businessUnitList.get(0));
//            operation.setRStatus("A");
//        }
        return operation;
    }
    public GOperation getGOperation(String operationCode, List<String> businessUnits, String currentBu, boolean createIfNotExisting){
        Session session = sessionFactory.getCurrentSession();
//        DetachedCriteria maxRev = DetachedCriteria.forClass(GOperation.class)
//                .setProjection(Projections.max("routeRev"));

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        // plan details do not exist in bg process yet
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
//        cr.add(Property.forName("routeRev").eq(maxRev));
        //conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        //conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        //
        List<GOperation> operationList = queryList(GOperation.class, conditions, session);
        GOperation operation = null;
        if (!isNull(operationList) && !operationList.isEmpty()) {
            operation = operationList.get(0);
            for (GOperation gOp: operationList) {
                if (currentBu.equals(gOp.getBusinessUnit())) {
                    operation = gOp;
                    break;
                }
            }
        }
        if (isNull(operation) && createIfNotExisting) {
            operation = new GOperation();
            operation.setOperationCode(operationCode);
//            operation.setRoutingSequenceId(routingSequenceId);
//            routing.setRouteNumber(routeNumber);
//            operation.setRouteRev(1);  // new route
            operation.setBusinessUnit(currentBu);
            operation.setRStatus("A");
        }
        return operation;
    }

    public Boolean saveOperation(StgOperation stgOperation, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateOperation(stgOperation, logId, agentInfo);
            if (stgOperation.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgOperation);
                }
                else{
                    session.update(stgOperation);
                }

                tx.commit();

                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Operation: " + stgOperation.getOperationId());
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: " + stgOperation);

            }
            response = true;
        }
        catch (Exception e) {
            stgOperation.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Operation: " + stgOperation.getOperationId() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            logger.error("StgOperationDAO.saveOperation Exception", e);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public boolean isOperationAlreadyExist (String operationCode, String operationDesc, String mrpType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteria = builder.createQuery(Long.class);
        Root<GOperation> root = criteria.from(GOperation.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("operationCode"), operationCode));
        predicates.add(builder.equal(root.get("operationDesc"), operationDesc));
        predicates.add(builder.equal(root.get("hostMrpType"), mrpType));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(builder.count(root)).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Long operationCount = session.createQuery(criteria).uniqueResult();
        return operationCount > 0;
    }

    public void validateOperation(StgOperation stgOperation, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        stgOperation.setBusinessUnit(stgOperation.validate("BUSINESS_UNIT", stgOperation.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgOperation.setrStatus(stgOperation.validate("R_STATUS", stgOperation.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgOperation.setTransType(stgOperation.validate("TRANS_TYPE", stgOperation.getTransType(), 1, true, logId, agentInfo, agentLog));
        stgOperation.setOperationCode(stgOperation.validate("OPERATION_CODE", stgOperation.getOperationCode(), 15, true, logId, agentInfo, agentLog));
        stgOperation.setOperationDesc(stgOperation.validate("OPERATION_DESC", stgOperation.getOperationDesc(), 240, false, logId, agentInfo, agentLog));
        stgOperation.setDepartmentCode(stgOperation.validate("DEPARTMENT_CODE", stgOperation.getDepartmentCode(), 10, false, logId, agentInfo, agentLog));
        stgOperation.setHostMrpType(stgOperation.validate("HOST_MRP_TYPE", stgOperation.getHostMrpType(), 20, true, logId, agentInfo, agentLog));
    }

    public GOperation getGOperation(String operationCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        List<GOperation> operationList = queryList(GOperation.class, conditions, session);
        GOperation operation = ListUtils.isListNullOrEmpty(operationList) ? null : operationList.get(0);
        return operation;
    }
}
