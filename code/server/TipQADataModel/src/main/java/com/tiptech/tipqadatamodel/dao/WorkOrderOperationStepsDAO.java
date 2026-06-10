// LINT_TAG BE525BF05A19A47DE24FA6979F566BC42A7AD7A731C893677B68487E655BD80C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.OpenWOWaitingOperationRoutingRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.RouteCodeTemplateListUpdateDTO;
import com.tiptech.tipqadatamodel.dto.RouteCodeTemplateResponseDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import static java.util.Objects.isNull;


/**
 *
 * @author Dhaivat
 */
@Repository(value = "WorkOrderOperationStepsDAO")
@Transactional
public class WorkOrderOperationStepsDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(WorkOrderOperationStepsDAO.class);

    public List<OpenWOWaitingOperationRoutingRecordResponseDTO> getOpenWOWithWaitingRoutingRecords(String operationCode, List<String> businessUnitList){
        List<OpenWOWaitingOperationRoutingRecordResponseDTO>  response = new ArrayList<>();

        StringBuilder sb = new StringBuilder(1024);
        sb.append("  SELECT DISTINCT G_WORK_ORDERS.WORK_ORDER,\n" +
                    "                  G_WORK_ORDERS.PART_NUMBER,\n" +
                    "                  G_WORK_ORDERS.AUDIT_TRAIL_REVISION,\n" +
                    "                  G_WORK_ORDERS.WORK_ORDER_REVISION,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_INSPECTION,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_MANUFACTURING,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_OSP,\n" +
                    "                  G_WORK_ORDER_OPERATION_STEPS.REWORK_STEP,\n");
                if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                    sb.append("                  CAST ('F' AS VARCHAR2 (1)) AS SELECTED,\n" +
                              "                  CAST ('F' AS VARCHAR2 (1)) AS UPDATED, \n");
                }else{
                    sb.append("                  CAST ('F' AS NVARCHAR (1)) AS SELECTED,\n" +
                              "                  CAST ('F' AS NVARCHAR (1)) AS UPDATED, \n");
                }
                    sb.append("                  G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION \n");
                    sb.append("    FROM G_WORK_ORDERS\n" +
                    "         LEFT JOIN G_WORK_ORDER_OPERATION_STEPS\n" +
                    "             ON     (G_WORK_ORDERS.WORK_ORDER =\n" +
                    "                         G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER)\n" +
                    "                AND (G_WORK_ORDERS.BUSINESS_UNIT =\n" +
                    "                         G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT)\n" +
                    "         INNER JOIN (  SELECT MAX (STEP_SN) STEP_SN, BUSINESS_UNIT\n" +
                    "                         FROM G_WORK_ORDER_OPERATION_STEPS GWOS "+getNolockString() +
                    "                           WHERE GWOS.OPERATION_CODE = :operationCode \n" +
                    "                           GROUP BY GROUP_ID, BUSINESS_UNIT) MAX_OP ON \n" +
                    "                    (MAX_OP.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT) \n" +
                    "                        AND MAX_OP.STEP_SN = G_WORK_ORDER_OPERATION_STEPS.STEP_SN \n" +
                            "   WHERE     (G_WORK_ORDERS.WORK_ORDER_STATUS IN ('WIP', 'REL'))\n" +
                    "         AND G_WORK_ORDERS.R_STATUS = 'A'\n" +
                    "         AND (G_WORK_ORDERS.BUSINESS_UNIT IN (:businessUnitList))\n" +
                    "         AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT)\n" +
                    "         AND (G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN ('W','A'))\n" +
                    "         AND G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A'\n" +
                    "         AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = :operationCode\n" +
                    "         AND G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION <= G_WORK_ORDERS.AUDIT_TRAIL_REVISION\n" +
                    "ORDER BY G_WORK_ORDERS.WORK_ORDER");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameterList("businessUnitList", businessUnitList);

        List<Object[]> queryResult = query.list();

        for(Object[] element: queryResult){
            OpenWOWaitingOperationRoutingRecordResponseDTO record = new OpenWOWaitingOperationRoutingRecordResponseDTO(element);
            response.add(record);
        }
        return response;
    }

    public List<RouteCodeTemplateResponseDTO> getRoutingCodeTemplateRecordsList(String operationCode, List<String> businessUnitList){
        List<RouteCodeTemplateResponseDTO>  response = new ArrayList<>();

        StringBuilder sb = new StringBuilder(1024);
        sb.append("  SELECT DISTINCT ");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sb.append(" CAST ('T' AS VARCHAR2 (1)) AS SELECTED,\n" +
                      " CAST ('F' AS VARCHAR2 (1)) AS UPDATED,\n");
        }else{
            sb.append(" CAST ('T' AS NVARCHAR (1)) AS SELECTED,\n" +
                      " CAST ('F' AS NVARCHAR (1)) AS UPDATED,\n");
        };
        sb.append(  "                  G_ROUTE_CODE.ROUTE_CODE,\n" +
                    "                  G_ROUTE_CODE.ROUTE_DESC,\n" +
                    "                  G_ROUTE_CODE.AUDIT_TRAIL_REVISION,\n" +
                    "                  G_ROUTE_CODE.ROUTE_NUMBER,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.OPERATION_CODE,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.OP_CONTROL_INSPECTION,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.OP_CONTROL_MANUFACTURING,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.OP_CONTROL_OSP,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.STEP_ORDER,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.STEP_ORDER_DESC,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.STEP_ORDER_SUB,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.REWORK_STEP,\n" +
                    "                  G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT, \n" +
                    "                  G_ROUTE_OPERATION_STEPS.OPCODE_REVISION, \n" +
                    "                  G_ROUTE_OPERATION_STEPS.HOST_ORGANIZATION, \n" +
                    "                  G_ROUTE_CODE.PLAN_NUMBER,\n" +
                    "                  G_ROUTE_CODE.PLAN_REVISION,\n" +
                    "                  G_ROUTE_CODE.ROUTING_REVISION,\n" +
                    "                  G_ROUTE_CODE.ALTERNATE\n" +
                    "    FROM G_ROUTE_CODE \n" +
                    GRouteCodeDAO.getSQLToJoinRouteOperationStepsAndRouteCode(null, null, true, null) +
                    "   WHERE G_ROUTE_OPERATION_STEPS.OPERATION_CODE = :operationCode \n" +
                    "         AND (G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList))\n" +
                    "         AND G_ROUTE_CODE.R_STATUS = 'A'\n" +
                    "ORDER BY G_ROUTE_CODE.ROUTE_CODE");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> queryResult = query.list();
        HashMap<Long, RouteCodeTemplateResponseDTO> mp = new HashMap<>();

        for(Object[] element: queryResult) {
            RouteCodeTemplateResponseDTO record = new RouteCodeTemplateResponseDTO(element);
            if(record.getPlanNumber() > 0) {
                long plan = record.getPlanNumber();
                if(!mp.containsKey(plan)) {
                    mp.put(plan, record);
                } else if(mp.get(plan).getPlanRevision() < record.getPlanRevision()) {
                    mp.put(plan,record);
                }
            } else {
                response.add(record);
            }
        }
        response.addAll(mp.values());

        return response;
    }

    // TFS-2434522 / TFS-2506384: Changed parameter name from mrpRouteRev to routingRevision to match GRouteOperationSteps entity
    public List<GRouteOperationSteps> getGRouteOperationStepsRecord(String routeCode, long routeNumber, long auditTrailRevision, String businessUnit,
                    String hostOrganization, Long planNumber, Long planRevision, String routingRevision, String alternate, long routingSequenceId){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "auditTrailRevision", auditTrailRevision));  // TFS-2434522: Renamed from "routeRev" to match GRouteOperationSteps entity property

//        if(!isNullorEmpty(hostOrganization)){
//            cr.add(Restrictions.eq("hostOrganization", hostOrganization));
//        }
//        else{
//            cr.add(Restrictions.isNull("hostOrganization"));
//        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));

        // TFS-2434522 / TFS-2506384: Changed property name from "mrpRouteRev" to "routingRevision" to match GRouteOperationSteps entity
        if(routingRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", routingRevision));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "routingRevision", null));
        }

        if(alternate != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }

        List<GRouteOperationSteps> record = queryList(GRouteOperationSteps.class, conditions);
        return record;
    }

    public void updateGRouteOperationStepsRecordsPerOperation(RouteCodeTemplateListUpdateDTO request){
        for(RouteCodeTemplateResponseDTO routeCodeTemplate : request.getRouteCodeTemplateList()){
            StringBuilder sb = new StringBuilder(1024);
            sb.append("  UPDATE G_ROUTE_OPERATION_STEPS\n" +
                        "   SET LAUNCH_EXTERNAL_TYPE = :launchExternalType,\n" +
                        "       OP_CONTROL_INSPECTION = :opControlInspection,\n" +
                        "       OP_CONTROL_MANUFACTURING = :opControlManufacturing,\n" +
                        "       OP_CONTROL_OSP = :opControlOsp ,\n" +
                        "       OPCODE_REVISION = :operationCodeRevision,\n" +
                        "       REWORK_STEP = :reworkStep \n" +
                        " WHERE     (ROUTE_CODE = :routeCode)\n" +
                        "       AND (ROUTE_NUMBER = :routeNumber)\n" +
                        "       AND (AUDIT_TRAIL_REVISION = :auditTrailRevision)\n" +
                        "       AND (OPERATION_CODE = :operationCode)\n" +
                        "       AND (STEP_ORDER = :stepOrder)\n" +
                        "       AND (STEP_ORDER_SUB = :stepOrderSub)\n" +
                        "       AND (BUSINESS_UNIT = :businessUnit)");
            if(routeCodeTemplate.getRoutingRevision() == null) {  // TFS-2506375
                sb.append(" AND       ( ROUTING_REVISION IS NULL )  ");
            } else {
                sb.append(" AND       ( ROUTING_REVISION = :routingRevision )  ");
            }
            if(routeCodeTemplate.getAlternate()== null) {
                sb.append(" AND       ( ALTERNATE IS NULL )  ");
            } else {
                sb.append(" AND       ( ALTERNATE = :alternate )  ");
            }

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("operationCode", request.getOperationRecord().getOperationCode());
            query.setParameter("businessUnit", routeCodeTemplate.getBusinessUnit());
            query.setParameter("launchExternalType", request.getOperationRecord().getLaunchExternalType());
            query.setParameter("opControlManufacturing", request.getOperationRecord().getOpControlManufacturing());
            query.setParameter("opControlOsp", request.getOperationRecord().getOpControlOsp());
            query.setParameter("opControlInspection", request.getOperationRecord().getOpControlInspection());
            query.setParameter("operationCodeRevision", request.getOperationRecord().getRevision());
            query.setParameter("reworkStep", request.getOperationRecord().getReworkStep());
            query.setParameter("routeCode", routeCodeTemplate.getRouteCode());
            query.setParameter("routeNumber", routeCodeTemplate.getRouteNumber());
            query.setParameter("auditTrailRevision", routeCodeTemplate.getAuditTrailRevision());
            query.setParameter("operationCode", request.getOperationRecord().getOperationCode());
            query.setParameter("stepOrder", routeCodeTemplate.getStepOrder());
            query.setParameter("stepOrderSub", routeCodeTemplate.getStepOrderSub());
            if(routeCodeTemplate.getRoutingRevision() != null) {  // TFS-2506375
                query.setParameter("routingRevision", routeCodeTemplate.getRoutingRevision());  // TFS-2506375
            }
            if(routeCodeTemplate.getAlternate() != null) {
                query.setParameter("alternate", routeCodeTemplate.getAlternate());
            }

            query.executeUpdate();
        }
    }

    public GWorkOrderOperationSteps getWOOperationStepsRecord(String workOrder, long routeRev, String operationCode, long stepOrder, long stepOrderSub, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getWOOperationStepsRecord(session, workOrder, routeRev, operationCode, stepOrder, stepOrderSub, businessUnit);
    }
    

    public GWorkOrderOperationSteps getWOOperationStepsRecord(Session session, String workOrder, long auditTrailRevision, String operationCode, long stepOrder, long stepOrderSub, String businessUnit){
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        GWorkOrderOperationSteps record = null;
        StringBuilder SQL_QUERY = new StringBuilder(1024);
        SQL_QUERY.append("SELECT MAX (AUDIT_TRAIL_REVISION)\n" +
                                "                  FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString() +
                                "                 WHERE     (WORK_ORDER = :workOrder)\n" +
                                "                       AND (AUDIT_TRAIL_REVISION <= :auditTrailRevision)\n" +
                                "                       AND (OPERATION_CODE = :operationCode)\n" +
                                "                       AND (STEP_ORDER = :stepOrder)\n" +
                                "                       AND (STEP_ORDER_SUB = :stepOrderSub)\n" +
                                "                       AND (BUSINESS_UNIT = :businessUnit)\n" +
                                "                       AND (R_STATUS = 'A')");
        NativeQuery query = session.createNativeQuery(SQL_QUERY.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameter("workOrder", workOrder);
        query.setParameter("auditTrailRevision", auditTrailRevision);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);
        query.setParameter("businessUnit", businessUnit);
        List maxAuditTrailRevision = query.list();
        if (!isNull(maxAuditTrailRevision.get(0))) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.LT, "auditTrailRevision", auditTrailRevision+1));
            conditions.add(new QueryCondition(ConditionType.EQ, "auditTrailRevision", ((Number)maxAuditTrailRevision.get(0)).longValue()));
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
            record = querySingle(session, GWorkOrderOperationSteps.class, conditions);
        }
        return record;
    }

//    private GWorkOrderOperationSteps getWorkOrderOperationSteps(Session session, String workOrder, String businessUnit, String operationCode, Long stepOrder, Long subStepOrder) {
//        StringBuilder sql = new StringBuilder(2048);
//
//        sql.append("select * ");  //HOST_ORGANIZATION, OP_CONTROL_INSPECTION, OP_CONTROL_MANUFACTURING, OP_CONTROL_OSP
//        sql.append(" from G_WORK_ORDER_OPERATION_STEPS ");
//        sql.append(" where WORK_ORDER = :WORK_ORDER ");
//        sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT ");
//        sql.append(" and OPERATION_CODE = :OPERATION_CODE ");
//        sql.append(" and STEP_ORDER = :STEP_ORDER ");
//        sql.append(" and STEP_ORDER_SUB = :STEP_ORDER_SUB ");
//        sql.append(" and ROUTE_REV = (select ROUTE_REV from G_WORK_ORDERS where WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT) ");
//
//        NativeQuery query = session.createNativeQuery(sql.toString());
//
//        stepOrder = stepOrder == null ? 0 : stepOrder;
//        subStepOrder = subStepOrder == null ? 1 : subStepOrder;
//
//        query.addEntity(GWorkOrderOperationSteps.class);
//        query.setParameter("WORK_ORDER", workOrder);
//        query.setParameter("BUSINESS_UNIT", businessUnit);
//        query.setParameter("OPERATION_CODE", operationCode);
//        query.setParameter("STEP_ORDER", stepOrder);
//        query.setParameter("STEP_ORDER_SUB", subStepOrder);
//        return (GWorkOrderOperationSteps)query.uniqueResult();
//    }

    public Boolean saveOrUpdateWOOperationSteps(GWorkOrderOperationSteps gWorkOrderOperationSteps, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean result = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            result = saveOrUpdateWOOperationSteps(gWorkOrderOperationSteps, isNew, session);

            tx.commit();
        } catch( Exception e) {
            if (tx != null) {
                tx.rollback();
            }
        } finally {
            session.close();
        }
        return result;
    }

    public Boolean saveOrUpdateWOOperationSteps(GWorkOrderOperationSteps gWorkOrderOperationSteps, boolean isNew, Session session) throws Exception {

        ZNextId zNextIdStepSN = null;
        if(gWorkOrderOperationSteps.getStepSn() == 0 && isNew){
            zNextIdStepSN = getNext("G_WORK_ORDER_OPERATION_STEPS", gWorkOrderOperationSteps.getBusinessUnit(), "STEP_SN");
            gWorkOrderOperationSteps.setStepSn(zNextIdStepSN.getNextId());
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

    public GWorkOrderOperationSteps getWorkOrderOperationStepsByPk(long GWorkOrderOperStepsPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GWorkOrderOperStepsPk", GWorkOrderOperStepsPk));
        return querySingle(GWorkOrderOperationSteps.class, conditions);
    }

}
