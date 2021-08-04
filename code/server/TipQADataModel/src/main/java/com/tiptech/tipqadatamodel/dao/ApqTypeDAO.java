// LINT_TAG 56E3F52A6C61E77F35F2EA88BE9EBA750D83879FFF66E086FEDBF478421BC2B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.ApqTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Repository(value = "ApqTypeDAO")
@Transactional
public class ApqTypeDAO extends BaseDAO {

    public List<ApqType> getApqTypeList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqType.class, conditions);
    }

    public List<ApqTypeHist> getApqTypeHistList(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(type)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "typeRev"));
        return queryList(ApqTypeHist.class, conditions, orders);
    }

    public ApqType getApqType(String type, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(ApqType.class, conditions);
    }

    public ApqType getApqType(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(ApqType.class, conditions);
    }

    public ApqTypeHist getApqTypeHist(String type, long typeRev, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getApqTypeHist(session, type, typeRev, businessUnitList);
    }
    
    public ApqTypeHist getApqTypeHist(Session session, String type, long typeRev, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(session, ApqTypeHist.class, conditions);
    }

    public void saveOrUpdateApqType(ApqType apqType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if (isNew) {
            session.save(apqType);
        } else {
            session.update(apqType);
        }
        ApqTypeHist apqTypeHist = new ApqTypeHist();
        BeanUtils.copyProperties(apqType, apqTypeHist);
        session.save(apqTypeHist);
    }

    public ApqApprovals getApqApprovalsByPk(long apqApprovalsPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqApprovalsPk", apqApprovalsPk));
        return querySingle(ApqApprovals.class, conditions);
    }

    public List<ApqTypeApprGroupRelDTO> getApqTypeApprGroupRelList(String type, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT APQ_APPROVALS.APQ_TYPE, ");
        sql.append(" APQ_APPROVALS.GROUP_ID, ");
        sql.append(" G_APPR_GROUPS.GROUP_NAME, ");
        sql.append(" APQ_APPROVALS.ASMNT_ORDER, ");
        sql.append(" APQ_APPROVALS.BUSINESS_UNIT, ");
        sql.append(" APQ_APPROVALS.ORIG_BUSINESS_UNIT, ");
        sql.append(" APQ_APPROVALS.LOCATE_CODE, ");
        sql.append(" APQ_APPROVALS.DATE_MODIFIED, ");
        sql.append(" APQ_APPROVALS.WHO_MODIFIED, ");
        sql.append(" APQ_APPROVALS.APQ_APPROVALS_PK ");
        sql.append(" FROM APQ_APPROVALS APQ_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON APQ_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP ");
        sql.append(" WHERE APQ_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND APQ_APPROVALS.APQ_TYPE = :type ");
        sql.append(" ORDER BY APQ_APPROVALS.ASMNT_ORDER \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("type", type);

        List<Object[]> queryList = query.list();
        List<ApqTypeApprGroupRelDTO> response = new ArrayList<>();
        if (queryList != null && !queryList.isEmpty()) {
            response = queryList.stream().map(entry -> new ApqTypeApprGroupRelDTO(entry)).collect(Collectors.toList());
        }
        return response;
    }

    public ApqApprovals getApqTypeApprGroupRel(String type, String groupId, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqType", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "groupId", groupId));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(ApqApprovals.class, conditions);
    }

    public ApqTypeApprGroupRelDTO getApqTypeApprGroupRelWithDetail(String type, String groupId, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT APQ_APPROVALS.APQ_TYPE, ");
        sql.append(" APQ_APPROVALS.GROUP_ID, ");
        sql.append(" G_APPR_GROUPS.GROUP_NAME, ");
        sql.append(" APQ_APPROVALS.ASMNT_ORDER, ");
        sql.append(" APQ_APPROVALS.BUSINESS_UNIT, ");
        sql.append(" APQ_APPROVALS.ORIG_BUSINESS_UNIT, ");
        sql.append(" APQ_APPROVALS.LOCATE_CODE, ");
        sql.append(" APQ_APPROVALS.DATE_MODIFIED, ");
        sql.append(" APQ_APPROVALS.WHO_MODIFIED, ");
        sql.append(" APQ_APPROVALS.APQ_APPROVALS_PK ");
        sql.append(" FROM APQ_APPROVALS APQ_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON APQ_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP ");
        sql.append(" WHERE APQ_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND APQ_APPROVALS.APQ_TYPE = :type ");
        sql.append(" AND APQ_APPROVALS.GROUP_ID = :groupId ");
        sql.append(" ORDER BY APQ_APPROVALS.ASMNT_ORDER \n");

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
        return queryResponse == null ? null : new ApqTypeApprGroupRelDTO(queryResponse);
    }

    public List<ApqTypeRptTypeRel> getApqTypeReportTypeRelList(String apqType, List<String> businessUnitList) {
        return getApqTypeReportTypeRelList(Collections.singletonList(apqType), businessUnitList);
    }

    public List<ApqTypeRptTypeRel> getApqTypeReportTypeRelList(List<String> apqTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "apqType", apqTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqTypeRptTypeRel.class, conditions);
    }

    public List<ApqTypeRptTypeRel> getApqReportTypeList(String apqType, String apqRptType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqType", apqType));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqRptType", apqRptType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqTypeRptTypeRel.class, conditions);
    }

    public ApqTypeRptTypeRel getApqReportType(String apqType, String apqRptType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqType", apqType));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqRptType", apqRptType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(ApqTypeRptTypeRel.class, conditions);
    }

    public ApqTypeRptTypeRel getApqReportTypeByPk(long apqTypeRptTypeRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqTypeRptTypeRelPk", apqTypeRptTypeRelPk));
        return querySingle(ApqTypeRptTypeRel.class, conditions);
    }

    public List<ApqTypeTaskPlanTempRelDTO> getApqTypeTaskPlanTempRelList(String apqType, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT APQ_TYPE_TASK_PLAN_TMPLT.APQ_TYPE, ");
        sql.append(" APQ_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME, ");
        sql.append(" G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC, ");
        sql.append(" APQ_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT, ");
        sql.append(" APQ_TYPE_TASK_PLAN_TMPLT.APQ_TYPE_TASK_PLAN_TMPLT_PK ");
        sql.append(" FROM APQ_TYPE_TASK_PLAN_TMPLT APQ_TYPE_TASK_PLAN_TMPLT LEFT JOIN G_TASK_PLAN_TEMPLATE_UPPER G_TASK_PLAN_TEMPLATE_UPPER ON APQ_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME ");
        sql.append(" WHERE APQ_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND APQ_TYPE_TASK_PLAN_TMPLT.APQ_TYPE = (:apqType) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("apqType", apqType);
        
        List<Object[]> queryList = query.list();
        List<ApqTypeTaskPlanTempRelDTO> response = new ArrayList<>();
        if (queryList != null && !queryList.isEmpty()) {
            response = queryList.stream().map(entry -> new ApqTypeTaskPlanTempRelDTO(entry)).collect(Collectors.toList());
        }
        return response;
    }

    public ApqTypeTaskPlanTempRelDTO getApqTypeTaskPlanTempRelWithDetail(String apqType, String templateName, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT APQ_TYPE_TASK_PLAN_TMPLT.APQ_TYPE, ");
        sql.append(" APQ_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME, ");
        sql.append(" G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC, ");
        sql.append(" APQ_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT, ");
        sql.append(" APQ_TYPE_TASK_PLAN_TMPLT.APQ_TYPE_TASK_PLAN_TMPLT_PK ");
        sql.append(" FROM APQ_TYPE_TASK_PLAN_TMPLT APQ_TYPE_TASK_PLAN_TMPLT LEFT JOIN G_TASK_PLAN_TEMPLATE_UPPER ON APQ_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME ");
        sql.append(" WHERE APQ_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND APQ_TYPE_TASK_PLAN_TMPLT.APQ_TYPE = (:apqType) ");
        sql.append(" AND APQ_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = (:templateName) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("apqType", apqType);
        query.setParameter("templateName", templateName);

        Object[] queryResponse = (Object[])query.uniqueResult();
        return queryResponse == null ? null : new ApqTypeTaskPlanTempRelDTO(queryResponse);
    }

    public ApqTaskPlanTmplt getApqTypeTaskPlanTempRel(String apqType, String templateName, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqType", apqType));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(ApqTaskPlanTmplt.class, conditions);
    }

    public ApqTaskPlanTmplt getTaskPlanTmpltByPk(long apqTypeTaskPlanTmpltPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqTypeTaskPlanTmpltPk", apqTypeTaskPlanTmpltPk));
        return querySingle(ApqTaskPlanTmplt.class, conditions);
    }

    public List<ApqType> getApqTypeList(List<String> apqTypes, String businessUnit) {
        return getApqTypeList(apqTypes, Collections.singletonList(businessUnit));
    }

    public List<ApqType> getApqTypeList(List<String> apqTypes, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.IN, "type", apqTypes));
        return queryList(ApqType.class, conditions);
    }

    public List<String> getAllApqTypeHist(List<String> buList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT TYPE \n");
        sql.append("FROM APQ_TYPE_HIST \n");
        sql.append("WHERE BUSINESS_UNIT IN (:buList) \n");
        sql.append("ORDER BY TYPE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);

        List<String> response = query.list();
        return response;
    }

    public ApqTypeHist getApqTypeHistMaxTypeRev(String type, List<String> businessUnitList) {
        List<ApqTypeHist> apqTypeHistList = getApqTypeHistList(type, businessUnitList);
        if (!Objects.isNull(apqTypeHistList) && !apqTypeHistList.isEmpty()) {
            return apqTypeHistList.get(0);
        }
        return null;
    }

    public List<ApqTaskPlanTmplt> getApqTaskPlanTmpltList(List<String> apqTypes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "apqType", apqTypes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqTaskPlanTmplt.class, conditions);
    }

    public List<ApqApprovals> getApqApprovalsList(List<String> apqTypes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "apqType", apqTypes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqApprovals.class, conditions);
    }

    public List<ApqTypeHist> getApqTypeHistWithMaxRev(List<String> apqTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
        sql.append(" FROM \n");
        sql.append(" 	APQ_TYPE_HIST a \n");
        sql.append(" WHERE \n");
        sql.append(" 	a.TYPE IN :apqTypes \n");
        sql.append(" 	AND a.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append(" 	AND a.TYPE_REV = ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		MAX(b.TYPE_REV) \n");
        sql.append(" 	FROM \n");
        sql.append(" 		APQ_TYPE_HIST b \n");
        sql.append(" 	WHERE \n");
        sql.append(" 		a.TYPE = b.TYPE \n");
        sql.append(" 		AND b.BUSINESS_UNIT = a.BUSINESS_UNIT) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(ApqTypeHist.class);
        query.setParameterList("apqTypes", apqTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        List<ApqTypeHist> list = query.list();
        return list;
    }

    public void deleteApprovalGroupRelations(String apqType, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE \n");
        sql.append(" FROM \n");
        sql.append(" 	APQ_APPROVALS \n");
        sql.append(" WHERE \n");
        sql.append(" 	APQ_TYPE = :apqType \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apqType", apqType);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }

    public void deleteTaskPlanTemplateRelations(String apqType, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE \n");
        sql.append(" FROM \n");
        sql.append(" 	APQ_TYPE_TASK_PLAN_TMPLT \n");
        sql.append(" WHERE \n");
        sql.append(" 	APQ_TYPE = :apqType \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apqType", apqType);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }

    public void deleteProcessReportRelations(String apqType, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE \n");
        sql.append(" FROM \n");
        sql.append(" 	APQ_TYPE_RPT_TYPE_REL \n");
        sql.append(" WHERE \n");
        sql.append(" 	APQ_TYPE = :apqType \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apqType", apqType);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }
}
