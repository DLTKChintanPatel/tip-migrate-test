// LINT_TAG AC6B2D8F449E0268C405C1D70E3A653386FDD8CC5DEC73DDD5F9AC2DA0487587
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeApprovals;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.FmeTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.dto.caRelationDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Repository(value = "FmeTypeDAO")
@Transactional
public class FmeTypeDAO extends BaseDAO {

    public List<FmeType> getFmeTypeList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(FmeType.class, conditions);
    }

    public List<FmeTypeHist> getFmeTypeHistList(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(type)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "typeRev"));
        return queryList(FmeTypeHist.class, conditions, orders);
    }

    public List<FmeRecord> getNonVdNonClsFmeRecordsForFmeType(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<String> fmeStatuses = new ArrayList<>();
        fmeStatuses.add("CLS");
        fmeStatuses.add("VD");
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", type));
        conditions.add(new QueryCondition(ConditionType.NOT_IN, "fmeStatus", fmeStatuses));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(FmeRecord.class, conditions);
    }

    public FmeType getFmeType(String type, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(FmeType.class, conditions);
    }

    public FmeType getFmeType(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(FmeType.class, conditions);
    }

    public FmeTypeHist getFmeTypeHist(String type, long typeRev, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getFmeTypeHist(session, type, typeRev, businessUnitList);
    }
    
    public FmeTypeHist getFmeTypeHist(Session session, String type, long typeRev, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(session, FmeTypeHist.class, conditions);
    }

    public void saveOrUpdateFmeType(FmeType fmeType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if (isNew) {
            session.save(fmeType);
        } else {
            session.update(fmeType);
        }
        FmeTypeHist fmeTypeHist = new FmeTypeHist();
        BeanUtils.copyProperties(fmeType, fmeTypeHist);
        session.save(fmeTypeHist);
    }

    public FmeApprovals getFmeApprovalsByPk(long fmeApprovalsPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeApprovalsPk", fmeApprovalsPk));
        return querySingle(FmeApprovals.class, conditions);
    }

    public List<FmeTypeApprGroupRelDTO> getFmeTypeApprGroupRelList(String type, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getFmeTypeApprGroupRelList(session, type, businessUnitList);
    }

    public List<FmeTypeApprGroupRelDTO> getFmeTypeApprGroupRelList(Session session, String type, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT FME_APPROVALS.FME_TYPE, ");
        sql.append(" FME_APPROVALS.GROUP_ID, ");
        sql.append(" G_APPR_GROUPS.GROUP_NAME, ");
        sql.append(" FME_APPROVALS.ASMNT_ORDER, ");
        sql.append(" FME_APPROVALS.BUSINESS_UNIT, ");
        sql.append(" FME_APPROVALS.ORIG_BUSINESS_UNIT, ");
        sql.append(" FME_APPROVALS.LOCATE_CODE, ");
        sql.append(" FME_APPROVALS.DATE_MODIFIED, ");
        sql.append(" FME_APPROVALS.WHO_MODIFIED, ");
        sql.append(" FME_APPROVALS.FME_APPROVALS_PK ");
        sql.append(" FROM FME_APPROVALS FME_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON FME_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP ");
        sql.append(" WHERE FME_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND FME_APPROVALS.FME_TYPE = :type ");
        sql.append(" ORDER BY FME_APPROVALS.ASMNT_ORDER \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("type", type);

        List<Object[]> queryList = query.list();
        List<FmeTypeApprGroupRelDTO> response = new ArrayList<>();
        if (queryList != null && !queryList.isEmpty()) {
            response = queryList.stream().map(entry -> new FmeTypeApprGroupRelDTO(entry)).collect(Collectors.toList());
        }
        return response;
    }

    public FmeApprovals getFmeTypeApprGroupRel(String type, String groupId, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "groupId", groupId));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(FmeApprovals.class, conditions);
    }

    public FmeTypeApprGroupRelDTO getFmeTypeApprGroupRelWithDetail(String type, String groupId, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT FME_APPROVALS.FME_TYPE, ");
        sql.append(" FME_APPROVALS.GROUP_ID, ");
        sql.append(" G_APPR_GROUPS.GROUP_NAME, ");
        sql.append(" FME_APPROVALS.ASMNT_ORDER, ");
        sql.append(" FME_APPROVALS.BUSINESS_UNIT, ");
        sql.append(" FME_APPROVALS.ORIG_BUSINESS_UNIT, ");
        sql.append(" FME_APPROVALS.LOCATE_CODE, ");
        sql.append(" FME_APPROVALS.DATE_MODIFIED, ");
        sql.append(" FME_APPROVALS.WHO_MODIFIED, ");
        sql.append(" FME_APPROVALS.FME_APPROVALS_PK ");
        sql.append(" FROM FME_APPROVALS FME_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON FME_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP ");
        sql.append(" WHERE FME_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND FME_APPROVALS.FME_TYPE = :type ");
        sql.append(" AND FME_APPROVALS.GROUP_ID = :groupId ");
        sql.append(" ORDER BY FME_APPROVALS.ASMNT_ORDER \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("type", type);
        query.setParameter("groupId", groupId);

        List<Object[]> queryList = query.list();
        Object[] queryResponse = null;
        if (queryList.size() > 1) {
            queryResponse = queryList.stream().filter(x -> x[4].equals(businessUnitList.get(0))).findFirst().orElse(null);
            if (queryResponse == null) {
                queryResponse = queryList.get(0);
            }
        } else if(!queryList.isEmpty()) {
            queryResponse = queryList.get(0);
        }
        return queryResponse == null ? null : new FmeTypeApprGroupRelDTO(queryResponse);
    }

    public List<FmeTypeRptTypeRel> getFmeTypeReportTypeRelList(String fmeType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", fmeType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(FmeTypeRptTypeRel.class, conditions);
    }

    public List<FmeTypeRptTypeRel> getFmeReportTypeList(String fmeType, String fmeRptType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", fmeType));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeRptType", fmeRptType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(FmeTypeRptTypeRel.class, conditions);
    }

    public FmeTypeRptTypeRel getFmeReportType(String fmeType, String fmeRptType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", fmeType));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeRptType", fmeRptType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(FmeTypeRptTypeRel.class, conditions);
    }

    public FmeTypeRptTypeRel getFmeReportTypeByPk(long fmeTypeRptTypeRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeTypeRptTypeRelPk", fmeTypeRptTypeRelPk));
        return querySingle(FmeTypeRptTypeRel.class, conditions);
    }

    public List<FmeTypeCaTypeRel> getFmeTypeCaTypeRelList(String fmeType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", fmeType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(FmeTypeCaTypeRel.class, conditions);
    }

    public List<FmeTypeCaTypeRel> getFmeCaTypeList(String fmeType, String caType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", fmeType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(FmeTypeCaTypeRel.class, conditions);
    }

    public FmeTypeCaTypeRel getFmeCaType(String fmeType, String caType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", fmeType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(FmeTypeCaTypeRel.class, conditions);
    }

    public FmeTypeCaTypeRel getFmeCaTypeByPk(long fmeTypeCaTypeRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeTypeCaTypeRelPk", fmeTypeCaTypeRelPk));
        return querySingle(FmeTypeCaTypeRel.class, conditions);
    }

//    public List<FmeTypeTaskPlanTempRelDTO> getFmeTypeTaskPlanTempRelList(String fmeType, List<String> businessUnitList) {
//        StringBuilder sql = new StringBuilder(512);
//        sql.append("SELECT FME_TYPE_TASK_PLAN_TMPLT.FME_TYPE, ");
//        sql.append(" FME_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME, ");
//        sql.append(" FME_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC, ");
//        sql.append(" FME_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT, ");
//        sql.append(" FME_TYPE_TASK_PLAN_TMPLT.FME_TYPE_TASK_PLAN_TMPLT_PK ");
//        sql.append(" FROM FME_TYPE_TASK_PLAN_TMPLT FME_TYPE_TASK_PLAN_TMPLT LEFT JOIN FME_TASK_PLAN_TEMPLATE_UPPER FME_TASK_PLAN_TEMPLATE_UPPER ON FME_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = FME_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME ");
//        sql.append(" WHERE FME_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT IN (:businessUnitList) ");
//        sql.append(" AND G_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnitList) ");
//        sql.append(" AND FME_TYPE_TASK_PLAN_TMPLT.FME_TYPE = (:fmeType) ");
//
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sql.toString());
//        query.setParameterList("businessUnitList", businessUnitList);
//        query.setParameter("fmeType", fmeType);
//
//        List<Object[]> queryList = query.list();
//        List<FmeTypeTaskPlanTempRelDTO> response = new ArrayList<>();
//        if (queryList != null && !queryList.isEmpty()) {
//            response = queryList.stream().map(entry -> new FmeTypeTaskPlanTempRelDTO(entry)).collect(Collectors.toList());
//        }
//        return response;
//    }
//
//    public FmeTypeTaskPlanTempRelDTO getFmeTypeTaskPlanTempRelWithDetail(String fmeType, String templateName, List<String> businessUnitList) {
//        StringBuilder sql = new StringBuilder(512);
//        sql.append("SELECT FME_TYPE_TASK_PLAN_TMPLT.FME_TYPE, ");
//        sql.append(" FME_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME, ");
//        sql.append(" FME_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC, ");
//        sql.append(" FME_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT, ");
//        sql.append(" FME_TYPE_TASK_PLAN_TMPLT.FME_TYPE_TASK_PLAN_TMPLT_PK ");
//        sql.append(" FROM FME_TYPE_TASK_PLAN_TMPLT FME_TYPE_TASK_PLAN_TMPLT LEFT JOIN FME_TASK_PLAN_TEMPLATE_UPPER ON FME_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = FME_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME ");
//        sql.append(" WHERE FME_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT IN (:businessUnitList) ");
//        sql.append(" AND FME_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnitList) ");
//        sql.append(" AND FME_TYPE_TASK_PLAN_TMPLT.FME_TYPE = (:fmeType) ");
//        sql.append(" AND FME_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = (:templateName) ");
//
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sql.toString());
//        query.setParameterList("businessUnitList", businessUnitList);
//        query.setParameter("fmeType", fmeType);
//        query.setParameter("templateName", templateName);
//
//        Object[] queryResponse = (Object[])query.uniqueResult();
//        return queryResponse == null ? null : new FmeTypeTaskPlanTempRelDTO(queryResponse);
//    }
//
//    public FmeTaskPlanTmplt getFmeTypeTaskPlanTempRel(String fmeType, String templateName, List<String> businessUnitList) {
//        List<QueryCondition> conditions = new ArrayList<>();
//        conditions.add(new QueryCondition(ConditionType.EQ, "fmeType", fmeType));
//        conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
//        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
//        return querySingle(FmeTaskPlanTmplt.class, conditions);
//    }
//
//    public FmeTaskPlanTmplt getTaskPlanTmpltByPk(long fmeTypeTaskPlanTmpltPk) {
//        List<QueryCondition> conditions = new ArrayList<>();
//        conditions.add(new QueryCondition(ConditionType.EQ, "fmeTypeTaskPlanTmpltPk", fmeTypeTaskPlanTmpltPk));
//        return querySingle(FmeTaskPlanTmplt.class, conditions);
//    }

    public List<FmeType> getFmeTypeList(List<String> fmeTypes, String businessUnit) {
        return getFmeTypeList(fmeTypes, Collections.singletonList(businessUnit));
    }

    public List<FmeType> getFmeTypeList(List<String> fmeTypes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNull(fmeTypes) && !fmeTypes.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", fmeTypes));
        }

        return queryList(FmeType.class, conditions);
    }

    public List<String> getAllFmeTypeHist(List<String> buList, List<String> viewAllowedFmeTypeList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT TYPE \n");
        sql.append("FROM FME_TYPE_HIST \n");
        sql.append("WHERE BUSINESS_UNIT IN (:buList) \n");
        if(!isNull(viewAllowedFmeTypeList) && !viewAllowedFmeTypeList.isEmpty()) {
            sql.append("AND TYPE IN (:viewAllowedFmeTypeList) \n");
        }
        sql.append("ORDER BY TYPE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);
        if(!isNull(viewAllowedFmeTypeList) && !viewAllowedFmeTypeList.isEmpty()) {
            query.setParameterList("viewAllowedFmeTypeList", viewAllowedFmeTypeList);
        }

        List<String> response = query.list();
        return response;
    }

    public List<caRelationDTO> getFmeTypeCaRelation(List<String> businessUnitList, String fmeType) throws Exception{
        List<caRelationDTO> response = new ArrayList<>();
        StringBuilder sb = new StringBuilder(2048);
        sb.append(  " SELECT ca.TYPE, ca.TYPE_DESC, ca.BUSINESS_UNIT  \n" +
                " FROM  CA_TYPE_HIST ca \n" +
                " INNER JOIN  \n" +
                "     (SELECT TYPE, MAX(TYPE_REV) as max_rev \n" +
                "     FROM CA_TYPE_HIST \n" +
                "     WHERE BUSINESS_UNIT in :businessUnitList \n"+
                "     GROUP BY TYPE ) cc \n" +
                " ON ca.TYPE = cc.TYPE \n" +
                " AND ca.TYPE_REV = cc.max_rev \n" +
                " WHERE ca.BUSINESS_UNIT in :businessUnitList \n" +
                " AND ca.TYPE IN ( SELECT CA_TYPE FROM FME_TYPE_CA_TYPE_REL WHERE FME_TYPE = :fmeType AND BUSINESS_UNIT in :businessUnitList) \n" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("fmeType", fmeType);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            caRelationDTO temp = new caRelationDTO();
            temp.setType((String) item[0]);
            temp.setTypeDesc((String) item[1]);
            temp.setBusinessUnit((String) item[2]);
            response.add(temp);
        }
        return response;
    }

    public <T> List<T> getFmeRelDataList(List<String> businessUnitList, List<String> fieldValues, String fieldName, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, fieldName, fieldValues));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }

    public Map<String, RecordIdentityInfo> getFmeTypeIdentityInfo(List<String> fmeTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT TYPE_REV, TYPE, BUSINESS_UNIT, FME_TYPE_PK FROM FME_TYPE WHERE TYPE IN :fmeTypes AND BUSINESS_UNIT IN :businessUnitList");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("fmeTypes", fmeTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        query.addScalar("TYPE_REV", StandardBasicTypes.LONG);
        query.addScalar("TYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.addScalar("FME_TYPE_PK", StandardBasicTypes.LONG);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for (Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L : (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            identityInfo.setPk(element[3] == null ? 0L : (Long)element[3]);
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public Map<String, RecordIdentityInfo> getFmeTypeHistIdentityInfo(List<String> fmeTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(TYPE_REV) AS MAXREV, TYPE, BUSINESS_UNIT FROM FME_TYPE_HIST WHERE TYPE IN :fmeTypes AND BUSINESS_UNIT IN :businessUnitList GROUP BY TYPE, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("TYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.setParameterList("fmeTypes", fmeTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for (Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L : (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public <T> void deleteFmeTypeRelations(List<String> businessUnitList, String fmeType, String typeField, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, typeField, fmeType));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
            List<T> relations = queryList(className, conditions, session);
            if (relations != null && !relations.isEmpty()) {
                for (T record: relations) {
                    session.delete(record);
                }
            }
            tx.commit();
        } catch (Exception ex) {
            if (tx != null) {
                tx.rollback();
            }
            ex.printStackTrace();
        } finally {
            session.close();
        }
    }
}
