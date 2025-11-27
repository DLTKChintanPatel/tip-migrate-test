// LINT_TAG 627D8288629E0B8FBED263C2A261525617FB234FB5D097E93FD983DBFE39C1E

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.FindFormGWorkOrderOperationStepsDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationResponseDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "GWorkOrderOperationStepsDAO")
@Transactional
public class GWorkOrderOperationStepsDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public String getMaxStepSnSqlToGetLatestSteps(String workOrderAlias, String routeRevAlias, String businessUnitCondition, String changeEventAlias) {
        StringBuilder sb = new StringBuilder();
        sb.append(" SELECT MAX(STEP_SN)\n")
                .append("FROM G_WORK_ORDER_OPERATION_STEPS B "+getNolockString()+" WHERE \n");
        if (!isNullorEmpty(workOrderAlias)) {
            sb.append("B.WORK_ORDER = ").append(workOrderAlias).append("\n");
            sb.append("AND ");
        }
        sb.append("B.BUSINESS_UNIT ").append(businessUnitCondition).append("\n");
        if (!isNullorEmpty(routeRevAlias)) {
            sb.append("AND B.AUDIT_TRAIL_REVISION <= ").append(routeRevAlias).append("\n");
        }
        if (!isNullorEmpty(changeEventAlias)) {
            sb.append("AND B.CHANGE_EVENT_NUM <= ").append(changeEventAlias).append("\n");
        }
        sb.append("GROUP BY B.GROUP_ID ");
        return sb.toString();
    }
    
    public List<FindFormGWorkOrderOperationStepsDTO> getWorkOrderOperationStepsList(String workOrder, String operationCode, 
            String operationDesc, List<String> businessUnitList, String appliesToIp, String appliesToSn, Long changeEventNum, boolean isFromWorkOrderHoldStep){
        StringBuilder sql = new StringBuilder(3000);
        sql.append(" SELECT G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, ");
        sql.append(" G_OPERATION.OPERATION_DESC, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT, ");
        sql.append(" MAX( G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION ) AS AUDIT_TRAIL_REVISION, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.STEP_QTY ");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS " + getNolockString());
        sql.append(" LEFT JOIN G_WORK_ORDERS ");
        sql.append(" ON G_WORK_ORDERS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN G_OPERATION ");
        sql.append(" ON G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = G_OPERATION.OPERATION_CODE ");
        sql.append(" AND G_OPERATION.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" LEFT JOIN G_OPERATION_EXT ON (G_OPERATION.G_OPERATION_PK = G_OPERATION_EXT.G_OPERATION_PK) AND (G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION = G_OPERATION_EXT.REVISION)\n");
        sql.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList)");
        sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN ( ")
                .append(getMaxStepSnSqlToGetLatestSteps(isNullorEmpty(workOrder) ? null: ":workOrder",
                        null,
                        "IN (:businessUnitList)",
                        changeEventNum == null ? null: ":changeEventNum"))
                .append(" ) ");
        sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A' ");
        if(!isNullorEmpty(operationCode)){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE LIKE (:operationCode) ");
        }
        if(!isNullorEmpty(operationDesc)){
            sql.append(" AND G_OPERATION.OPERATION_DESC LIKE (:operationDesc) ");
        }

        if (!isNullorEmpty(appliesToIp) && "T".equals(appliesToIp)) {
            sql.append(" AND G_OPERATION.R_STATUS = 'A' ");
            sql.append(" AND G_WORK_ORDERS.R_STATUS = 'A' ");
            sql.append(" AND G_OPERATION.APPLIES_TO_IP = 'T' ");
        }

        if (!isNullorEmpty(appliesToSn) && "T".equals(appliesToSn)) {
            sql.append(" AND G_OPERATION.APPLIES_TO_ROUTING = 'T' ");
        }

        if(!isNullorEmpty(workOrder)){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = (:workOrder) ");
        }
        if(!isFromWorkOrderHoldStep) {
            sql.append(" AND ( ");
            sql.append(" (G_OPERATION.PLAN_NUMBER = G_WORK_ORDERS.PLAN_NUMBER AND G_OPERATION.PLAN_REVISION = G_WORK_ORDERS.PLAN_REVISION )");
            sql.append("  OR (G_WORK_ORDERS.PLAN_NUMBER != 0 AND G_OPERATION_EXT.COMMON_OPERATION = 'T' AND (");
            sql.append("  SELECT COUNT(*) FROM G_OPERATION OP2 ");
            sql.append("    WHERE OP2.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE ");
            sql.append("      AND OP2.PLAN_NUMBER = G_WORK_ORDERS.PLAN_NUMBER ");
            sql.append("      AND OP2.PLAN_REVISION = G_WORK_ORDERS.PLAN_REVISION ");
            sql.append("      AND OP2.BUSINESS_UNIT in (:businessUnitList) ) = 0 ) ");
            sql.append(" ) ");
        }
        sql.append(" GROUP BY G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB,");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT, " +
                "G_OPERATION.OPERATION_DESC, G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, " +
                "G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK, G_WORK_ORDER_OPERATION_STEPS.STEP_QTY");
        sql.append(" ORDER BY G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(operationCode)){
            query.setParameter("operationCode", operationCode);
        }
        if(!isNullorEmpty(operationDesc)){
            query.setParameter("operationDesc", operationDesc);
        }
        query.setParameterList("businessUnitList", businessUnitList);
        if(changeEventNum != null){
            query.setParameter("changeEventNum", changeEventNum);
        }

        List<Object[]> queryResponse = query.list();
        List<FindFormGWorkOrderOperationStepsDTO> response = new ArrayList<>();
        if(queryResponse != null && !queryResponse.isEmpty()){
            for(Object[] element : queryResponse){
                FindFormGWorkOrderOperationStepsDTO record = new FindFormGWorkOrderOperationStepsDTO(element);
                response.add(record);
            }
        }
        return response;
    }
    
    public WorkOrderOperationResponseDTO getWorkOrderOperationStepsRecord(
            String workOrder, String operationCode, 
            long stepOrder, long stepOrderSub, 
            String businessUnit) throws Exception {
        
        StringBuilder sql = new StringBuilder(3000);
        sql.append(" SELECT G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, ");
        sql.append(" MAX( G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION ) AS AUDIT_TRAIL_REVISION, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.STEP_QTY ");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS " + getNolockString());
        sql.append(" LEFT JOIN G_WORK_ORDERS ");
        sql.append(" ON G_WORK_ORDERS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN G_OPERATION ");
        sql.append(" ON G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = G_OPERATION.OPERATION_CODE ");
        sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_OPERATION.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN G_OPERATION_EXT ON (G_OPERATION.G_OPERATION_PK = G_OPERATION_EXT.G_OPERATION_PK) AND (G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION = G_OPERATION_EXT.REVISION)\n");
        sql.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit");
        sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN ( ")
                .append(getMaxStepSnSqlToGetLatestSteps(isNullorEmpty(workOrder) ? null: ":workOrder", null, "= :businessUnit", null))
                .append(" ) ");
        sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A'");
        sql.append(" AND ( ");
        sql.append(" (G_OPERATION.PLAN_NUMBER = G_WORK_ORDERS.PLAN_NUMBER AND G_OPERATION.PLAN_REVISION = G_WORK_ORDERS.PLAN_REVISION )");
        sql.append("  OR (G_WORK_ORDERS.PLAN_NUMBER != 0 AND G_OPERATION_EXT.COMMON_OPERATION = 'T' AND (");
        sql.append("  SELECT COUNT(*) FROM G_OPERATION OP2 ");
        sql.append("    WHERE OP2.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE ");
        sql.append("      AND OP2.PLAN_NUMBER = G_WORK_ORDERS.PLAN_NUMBER ");
        sql.append("      AND OP2.PLAN_REVISION = G_WORK_ORDERS.PLAN_REVISION ");
        sql.append("      AND OP2.BUSINESS_UNIT = :businessUnit ) = 0 ) ");
        sql.append(" ) ");
        if(!isNullorEmpty(workOrder)){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = (:workOrder) ");
        }
        if(!isNullorEmpty(operationCode)){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE LIKE (:operationCode) ");
        }
        if(stepOrder != 0L){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = (:stepOrder) ");
        }
        if(stepOrderSub != 0L){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = (:stepOrderSub) ");
        }
        sql.append(" GROUP BY G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB,");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, " +
                "G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT,  G_WORK_ORDER_OPERATION_STEPS.STEP_QTY");
        sql.append(" ORDER BY G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(operationCode)){
            query.setParameter("operationCode", operationCode);
        }
        if(stepOrder != 0L){
            query.setParameter("stepOrder", stepOrder);
        }
        if(stepOrderSub != 0L){
            query.setParameter("stepOrderSub", stepOrderSub);
        }
        
        query.setParameter("businessUnit", businessUnit);
        
        List<Object[]> queryResponse = query.list();
        
        WorkOrderOperationResponseDTO response = new WorkOrderOperationResponseDTO();
        if(queryResponse != null && queryResponse.size() == 1) {
            Object[] objectArr = queryResponse.get(0);
            response.setStepOrder((objectArr[0] == null) ? null : ((Number) objectArr[0]).longValue());
            response.setStepOrderSub((objectArr[1] == null) ? null : ((Number) objectArr[1]).longValue());
            response.setOperationCode((String)objectArr[2]);
            response.setWorkOrder((String)objectArr[3]);
            response.setStepQty((BigDecimal) objectArr[5]);
        } else {
            response.setMessage("INVALID_ROUTING_MESSAGE");
        }

        return response;
    }

    public void updateWorkOrderRouteRev(String workOrder, String businessUnit, Long auditTrailRevision) {
        //Updates work order route revision
        StringBuilder sql = new StringBuilder(1024);
        sql.append("UPDATE G_WORK_ORDER_OPERATION_STEPS ");
        sql.append("SET AUDIT_TRAIL_REVISION = :auditTrailRevision ");
        sql.append("WHERE WORK_ORDER = :workOrder ");
        sql.append("AND BUSINESS_UNIT = :businessUnit ");
        sql.append("AND R_STATUS = 'A' ");
        sql.append("AND STEP_SN IN ( ");
        sql.append("    SELECT MAX (STEP_SN) ");
        sql.append("    FROM G_WORK_ORDER_OPERATION_STEPS " + getNolockString());
        sql.append("    WHERE WORK_ORDER = :workOrder ");
        sql.append("    AND BUSINESS_UNIT = :businessUnit ");
        sql.append("    AND AUDIT_TRAIL_REVISION <= :auditTrailRevision ");
        sql.append("    GROUP BY GROUP_ID ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("auditTrailRevision", auditTrailRevision);
        query.executeUpdate();

    }

    public void updateTotalRunHoursForWoOpSteps(List<String> woList, String businessUnit) {
        List<String> woListWithQuote = new ArrayList<>();
        for (String workOrder : woList) {
            woListWithQuote.add(StringHelper.stringToSQLString(workOrder));
        }
        StringBuilder sql = getRunHoursUpdateSQL(woListWithQuote);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

    }

    public StringBuilder getRunHoursUpdateSQL(List<String> woListWithQuote) {
        StringBuilder sql = new StringBuilder(1024);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" UPDATE G_WORK_ORDER_OPERATION_STEPS ");
            sql.append(" SET G_WORK_ORDER_OPERATION_STEPS.TOTAL_RUN_HOURS = (G_WORK_ORDERS.ORDER_QTY * G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS)\n");
            sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS " + getNolockString());
            sql.append(" JOIN G_WORK_ORDERS ");
            sql.append(" ON G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER ");
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT ");
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS > 0 \n");
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN ('A', 'W') \n");
            sql.append(" AND " + getInClause("G_WORK_ORDERS.WORK_ORDER", woListWithQuote));
            sql.append(" AND G_WORK_ORDERS.BUSINESS_UNIT = :businessUnit");
        } else {
            sql.append(" UPDATE (SELECT G_WORK_ORDER_OPERATION_STEPS.*, G_WORK_ORDERS.* FROM G_WORK_ORDER_OPERATION_STEPS JOIN G_WORK_ORDERS \n");
            sql.append(" ON G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND \n");
            sql.append(" G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS > 0 \n");
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN ('A', 'W') \n");
            sql.append(" AND " + getInClause("G_WORK_ORDERS.WORK_ORDER", woListWithQuote));
            sql.append(" AND G_WORK_ORDERS.BUSINESS_UNIT = :businessUnit ) ");
            sql.append(" SET TOTAL_RUN_HOURS = (ORDER_QTY * OPERATION_HOURS)");
        }
        return sql;
    }
}
