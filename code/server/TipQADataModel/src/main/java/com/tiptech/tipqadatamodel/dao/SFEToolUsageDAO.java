// LINT_TAG D9050127ADA76847F63DFD8D8AD80E784F60C4C8E611AE8A7CF08641C711ECE4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.SFEToolUsage;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageRequestDTO;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.apache.commons.beanutils.BeanUtils;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author Anand
 */
@Repository(value = "SFEToolUsageDAO")
@Transactional
public class SFEToolUsageDAO extends BaseDAO{
    
    public List<SFEToolUsageDTO> getSFEAssetUsageTool(SFEToolUsageRequestDTO req) throws Exception{
        if (req == null){
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);
        
        Session session = sessionFactory.getCurrentSession();
        //session.beginTransaction();
        NativeQuery query;
        List<SFEToolUsageDTO> response = new ArrayList();
        
        String gtBusinessUnit = !isNullorEmpty(req.getUserBusinessUnit()) ? req.getUserBusinessUnit() : req.getBusinessUnit();
        sql.append("SELECT STU.TOOL_NUM, GT.TOOL_NUM_DESC, GT.TOOL_FAMILY, STU.OPERATION_CODE, STU.STEP_ORDER, STU.STEP_ORDER_SUB, STU.WORK_ORDER, STU.PART_NUMBER, STU.BUSINESS_UNIT \n");
        sql.append("FROM SFE_TOOL_USAGE STU \n");
        sql.append("LEFT OUTER JOIN GT_MASTER GT \n");
        sql.append("  ON STU.TOOL_NUM = GT.TOOL_NUM \n");
        sql.append("  AND GT.BUSINESS_UNIT = :gtBusinessUnit \n");
        sql.append("WHERE STU.BUSINESS_UNIT = :businessUnit \n");
        if ( !isNullorEmpty(req.getOperationCode())) {
            sql.append("AND STU.OPERATION_CODE = :operation \n");
        }
        if ( req.getStepOrder() != null) {
            sql.append("AND STU.STEP_ORDER = :stepOrder \n");
        }
        if ( req.getStepOrderSub() != null) {
            sql.append("AND STU.STEP_ORDER_SUB = :stepOrderSub \n");
        }
        if ( !isNullorEmpty(req.getWorkOrder())) {
            sql.append("AND STU.WORK_ORDER = :workOrder \n");
        }
        if ( !isNullorEmpty(req.getPartNumber())) {
            sql.append("AND STU.PART_NUMBER = :partNumber \n");
        }
        sql.append("ORDER BY STU.TOOL_NUM" );

        query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameter("gtBusinessUnit", gtBusinessUnit);
        if ( !isNullorEmpty(req.getOperationCode())) {
            query.setParameter("operation", req.getOperationCode());
        }
        if ( req.getStepOrder() != null) {
            query.setParameter("stepOrder", req.getStepOrder());
        }
        if ( req.getStepOrderSub() != null) {
            query.setParameter("stepOrderSub", req.getStepOrderSub());
        }
        if ( !isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());
        }
        if ( !isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            SFEToolUsageDTO dto = new SFEToolUsageDTO();
            dto.setToolNum((String)queryResponse[0]);
            dto.setToolNumDesc((String)queryResponse[1]);
            dto.setToolFamily((String)queryResponse[2]);
            dto.setOperation((String)queryResponse[3]);
            Long stepOrder = queryResponse[4] == null ? null : ((Number) queryResponse[4]).longValue();
            dto.setStepOrder(stepOrder);
            Long stepOrderSub = queryResponse[5] == null ? null : ((Number) queryResponse[5]).longValue();
            dto.setStepOrderSub(stepOrderSub);
            dto.setWorkOrder((String)queryResponse[6]);
            dto.setPartNumber((String)queryResponse[7]);
            dto.setBusinessUnit((String)queryResponse[8]);
            response.add(dto);
        }

        // Bug 2669523: Append rows from GT_MASTER_USAGE (assets recorded via the
        // GT > Record Tool Usage menu) so they're visible in the SFE Asset Usage
        // Entry modal for the same WO + Operation + Step + SubStep + BU. Both
        // screens share the same logical key but historically wrote to different
        // tables (SFE_TOOL_USAGE vs GT_MASTER_USAGE) — Product (James Wright)
        // confirmed 2026-05-21 that cross-screen visibility is required. Reuses
        // the existing getSFEToolUsage() method (already in production for the
        // /sf/shopRecordTools endpoint) so no new SQL is introduced. Dedup by
        // composite key in case the same usage exists in both tables.
        List<SFEToolUsageDTO> gtUsageRows = getSFEToolUsage(req);
        if (gtUsageRows != null && !gtUsageRows.isEmpty()) {
            Set<String> existingKeys = new HashSet<>();
            for (SFEToolUsageDTO existing : response) {
                existingKeys.add(buildAssetUsageDedupKey(existing));
            }
            for (SFEToolUsageDTO gtRow : gtUsageRows) {
                if (!existingKeys.contains(buildAssetUsageDedupKey(gtRow))) {
                    response.add(gtRow);
                }
            }
        }
        return response;
    }

    private static String buildAssetUsageDedupKey(SFEToolUsageDTO dto) {
        StringBuilder sb = new StringBuilder();
        sb.append(dto.getToolNum() == null ? "" : dto.getToolNum()).append('|');
        sb.append(dto.getOperation() == null ? "" : dto.getOperation()).append('|');
        sb.append(dto.getStepOrder() == null ? "" : dto.getStepOrder().toString()).append('|');
        sb.append(dto.getStepOrderSub() == null ? "" : dto.getStepOrderSub().toString()).append('|');
        sb.append(dto.getWorkOrder() == null ? "" : dto.getWorkOrder()).append('|');
        sb.append(dto.getBusinessUnit() == null ? "" : dto.getBusinessUnit());
        return sb.toString();
    }

    public List<SFEToolUsageDTO> getSFEToolUsage(SFEToolUsageRequestDTO req) throws Exception{
        if (req == null){
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);

        Session session = sessionFactory.getCurrentSession();
        //session.beginTransaction();
        NativeQuery query;
        List<SFEToolUsageDTO> response = new ArrayList();

        sql.append("SELECT GTU.TOOL_NUM, GT.TOOL_NUM_DESC, GT.TOOL_FAMILY, GTU.OPERATION, GTU.STEP_ORDER, GTU.STEP_ORDER_SUB, GTU.WORK_ORDER, GTU.PART_NUMBER, GTU.BUSINESS_UNIT \n");
        sql.append("FROM GT_MASTER_USAGE GTU").append(getNolockString());
        sql.append("LEFT OUTER JOIN GT_MASTER GT").append(getNolockString());
        sql.append("  ON GTU.BUSINESS_UNIT = GT.BUSINESS_UNIT \n");
        sql.append("  AND GTU.TOOL_NUM = GT.TOOL_NUM \n");
        sql.append("WHERE GTU.BUSINESS_UNIT = :businessUnit \n");
        if ( !isNullorEmpty(req.getOperationCode())) {
            sql.append("AND GTU.OPERATION = :operation \n");
        }
        if ( req.getStepOrder() != null) {
            sql.append("AND GTU.STEP_ORDER = :stepOrder \n");
        }
        if ( req.getStepOrderSub() != null) {
            sql.append("AND GTU.STEP_ORDER_SUB = :stepOrderSub \n");
        }
        if ( !isNullorEmpty(req.getWorkOrder())) {
            sql.append("AND GTU.WORK_ORDER = :workOrder \n");
        }
        if ( !isNullorEmpty(req.getPartNumber())) {
            sql.append("AND GTU.PART_NUMBER = :partNumber \n");
        }
        sql.append("ORDER BY GTU.TOOL_NUM" );

        query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());
        if ( !isNullorEmpty(req.getOperationCode())) {
            query.setParameter("operation", req.getOperationCode());
        }
        if ( req.getStepOrder() != null) {
            query.setParameter("stepOrder", req.getStepOrder());
        }
        if ( req.getStepOrderSub() != null) {
            query.setParameter("stepOrderSub", req.getStepOrderSub());
        }
        if ( !isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());
        }
        if ( !isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            SFEToolUsageDTO dto = new SFEToolUsageDTO();
            dto.setToolNum((String)queryResponse[0]);
            dto.setToolNumDesc((String)queryResponse[1]);
            dto.setToolFamily((String)queryResponse[2]);
            dto.setOperation((String)queryResponse[3]);
            Long stepOrder = queryResponse[4] == null ? null : ((Number) queryResponse[4]).longValue();
            dto.setStepOrder(stepOrder);
            Long stepOrderSub = queryResponse[5] == null ? null : ((Number) queryResponse[5]).longValue();
            dto.setStepOrderSub(stepOrderSub);
            dto.setWorkOrder((String)queryResponse[6]);
            dto.setPartNumber((String)queryResponse[7]);
            dto.setBusinessUnit((String)queryResponse[8]);
            response.add(dto);
        }
        return response;
    }

    public List<SFEToolUsageDTO> getSFEToolUsagePerWo(String workOrder, String businessUnit) throws Exception{
        StringBuilder sql = new StringBuilder(2048);

        Session session = sessionFactory.getCurrentSession();
        //session.beginTransaction();
        NativeQuery query;
        List<SFEToolUsageDTO> response = new ArrayList();

        sql.append("SELECT DISTINCT GTU.TOOL_NUM, GT.TOOL_NUM_DESC, GT.TOOL_FAMILY, GTU.WORK_ORDER, GTU.PART_NUMBER\n" +
                "FROM GT_MASTER_USAGE GTU\n" +
                "LEFT OUTER JOIN GT_MASTER GT\n" +
                "   ON GTU.BUSINESS_UNIT = GT.BUSINESS_UNIT\n" +
                "   AND GTU.TOOL_NUM = GT.TOOL_NUM\n" +
                "LEFT JOIN G_WORK_ORDER_OPERATION_STEPS\n" +
                "   ON GTU.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n" +
                "   AND GTU.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER \n" +
                "   AND GTU.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER \n" +
                "   AND GTU.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB \n" +
                "   AND G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN (SELECT MAX(STEP_SN)\n" +
                "                                               FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS_1 "+getNolockString() +
                "                                               WHERE G_WORK_ORDER_OPERATION_STEPS_1.WORK_ORDER = :workOrder\n" +
                "                                               AND G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT = :businessUnit\n" +
                "                                               GROUP BY GROUP_ID)\n" +
                "WHERE GTU.BUSINESS_UNIT = :businessUnit\n" +
                "AND GTU.WORK_ORDER = :workOrder\n" +
                "AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER IS NOT NULL\n" +
                "AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER IS NOT NULL\n" +
                "AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB IS NOT NULL \n");

        query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);

        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            SFEToolUsageDTO dto = new SFEToolUsageDTO();
            dto.setToolNum((String)queryResponse[0]);
            dto.setToolNumDesc((String)queryResponse[1]);
            dto.setToolFamily((String)queryResponse[2]);
            dto.setWorkOrder((String)queryResponse[3]);
            dto.setPartNumber((String)queryResponse[4]);
            response.add(dto);
        }
        return response;
    }
        
    public List<GtMasterUsage> getGtMasterUsageData(SFEToolUsageDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
        if (req.getStepOrder() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", req.getStepOrder()));
        }
        if(req.getStepOrderSub() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", req.getStepOrderSub()));
        }
        if (!isNullorEmpty(req.getOperation())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "operation", req.getOperation()));
        }

        List<GtMasterUsage> gtMasterUsages = queryList(GtMasterUsage.class, conditions, session);
        return gtMasterUsages;
    }
    
    public void deleteTool(List<GtMasterUsage> gtMasterUsages) throws Exception {
        if (gtMasterUsages != null) {         
            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            try {
                tx.setTimeout(1000);
                if (gtMasterUsages.size() > 0) {
                    for(int i=0; i<gtMasterUsages.size(); i++) {
                        session.delete(gtMasterUsages.get(i));
                    }
                }                
                tx.commit();
            } catch (IllegalArgumentException iae) {
                tx.rollback();
                session.close();
                Exception exception = new Exception(iae);
                throw exception;
            }finally{
                session.close();
            }
        }        
    }

    public void saveSFEToolUsage(SFEToolUsage sfeToolUsage, boolean isNew) throws Exception {
        ZNextId zNextId = null;
        if (isNew) {
            zNextId = getNext("SFE_TOOL_USAGE", sfeToolUsage.getBusinessUnit(), "GT_USAGE_SN");
            sfeToolUsage.setGtUsageSn(zNextId.getNextId());
        }

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNew) {
                session.persist(sfeToolUsage);
            } else {
                session.merge(sfeToolUsage);
            }
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public List<SFEToolUsage> getSFEToolUsageData(SFEToolUsageDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
        if (req.getStepOrder() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", req.getStepOrder()));
        }
        if(req.getStepOrderSub() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", req.getStepOrderSub()));
        }
        if (!isNullorEmpty(req.getOperation())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", req.getOperation()));
        }
        if (!isNullorEmpty(req.getWorkOrder())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
        }

        return queryList(SFEToolUsage.class, conditions, session);
    }
    
}
