// LINT_TAG 52A9EDC6448414016A2B92A77A8F977A17FAA7E7502CB268976668E8535AD1B4
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeTaskPlanTempRelDTO;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "RskTypeDAO")
@Transactional
public class RskTypeDAO extends BaseDAO {

    public List<RskType> getRskTypeList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskType.class, conditions);
    }

    public List<RskTypeHist> getRskTypeHistList(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(type)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "typeRev"));
        return queryList(RskTypeHist.class, conditions, orders);
    }

    public RskType getRskType(String type, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(RskType.class, conditions);
    }

    public RskType getRskType(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(RskType.class, conditions);
    }

    public RskTypeHist getRskTypeHist(String type, long typeRev, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getRskTypeHist(session, type, typeRev, businessUnitList);
    }
    
    public RskTypeHist getRskTypeHist(Session session, String type, long typeRev, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(session, RskTypeHist.class, conditions);
    }

    public void saveOrUpdateRskType(RskType rskType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if (isNew) {
            session.save(rskType);
        } else {
            session.update(rskType);
        }
        RskTypeHist rskTypeHist = new RskTypeHist();
        BeanUtils.copyProperties(rskType, rskTypeHist);
        session.save(rskTypeHist);
    }

    public RskApprovals getRskApprovalsByPk(long rskApprovalsPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "RskApprovalsPk", rskApprovalsPk));
        return querySingle(RskApprovals.class, conditions);
    }

    public List<RskTypeApprGroupRelDTO> getRskTypeApprGroupRelList(String type, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT RSK_APPROVALS.RSK_TYPE, ");
        sql.append(" RSK_APPROVALS.GROUP_ID, ");
        sql.append(" G_APPR_GROUPS.GROUP_NAME, ");
        sql.append(" RSK_APPROVALS.ASMNT_ORDER, ");
        sql.append(" RSK_APPROVALS.BUSINESS_UNIT, ");
        sql.append(" RSK_APPROVALS.ORIG_BUSINESS_UNIT, ");
        sql.append(" RSK_APPROVALS.LOCATE_CODE, ");
        sql.append(" RSK_APPROVALS.DATE_MODIFIED, ");
        sql.append(" RSK_APPROVALS.WHO_MODIFIED, ");
        sql.append(" RSK_APPROVALS.RSK_APPROVALS_PK ");
        sql.append(" FROM RSK_APPROVALS RSK_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON RSK_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP ");
        sql.append(" WHERE RSK_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND RSK_APPROVALS.RSK_TYPE = :type ");
        sql.append(" ORDER BY RSK_APPROVALS.ASMNT_ORDER \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("type", type);

        List<Object[]> queryList = query.list();
        List<RskTypeApprGroupRelDTO> response = new ArrayList<>();
        if (queryList != null && !queryList.isEmpty()) {
            response = queryList.stream().map(entry -> new RskTypeApprGroupRelDTO(entry)).collect(Collectors.toList());
        }
        return response;
    }

    public RskApprovals getRskTypeApprGroupRel(String type, String groupId, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "groupId", groupId));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(RskApprovals.class, conditions);
    }

    public RskTypeApprGroupRelDTO getRskTypeApprGroupRelWithDetail(String type, String groupId, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT RSK_APPROVALS.RSK_TYPE, ");
        sql.append(" RSK_APPROVALS.GROUP_ID, ");
        sql.append(" G_APPR_GROUPS.GROUP_NAME, ");
        sql.append(" RSK_APPROVALS.ASMNT_ORDER, ");
        sql.append(" RSK_APPROVALS.BUSINESS_UNIT, ");
        sql.append(" RSK_APPROVALS.ORIG_BUSINESS_UNIT, ");
        sql.append(" RSK_APPROVALS.LOCATE_CODE, ");
        sql.append(" RSK_APPROVALS.DATE_MODIFIED, ");
        sql.append(" RSK_APPROVALS.WHO_MODIFIED, ");
        sql.append(" RSK_APPROVALS.RSK_APPROVALS_PK ");
        sql.append(" FROM RSK_APPROVALS RSK_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON RSK_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP ");
        sql.append(" WHERE RSK_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND RSK_APPROVALS.RSK_TYPE = :type ");
        sql.append(" AND RSK_APPROVALS.GROUP_ID = :groupId ");
        sql.append(" ORDER BY RSK_APPROVALS.ASMNT_ORDER \n");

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
        return queryResponse == null ? null : new RskTypeApprGroupRelDTO(queryResponse);
    }

    public List<RskTypeRptTypeRel> getRskTypeReportTypeRelList(String rskType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskTypeRptTypeRel.class, conditions);
    }

    public List<RskTypeRptTypeRel> getRskReportTypeList(String rskType, String rskRptType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "rskRptType", rskRptType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskTypeRptTypeRel.class, conditions);
    }

    public RskTypeRptTypeRel getRskReportType(String rskType, String rskRptType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "rskRptType", rskRptType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(RskTypeRptTypeRel.class, conditions);
    }

    public RskTypeRptTypeRel getRskReportTypeByPk(long rskTypeRptTypeRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskTypeRptTypeRelPk", rskTypeRptTypeRelPk));
        return querySingle(RskTypeRptTypeRel.class, conditions);
    }

    public List<RskTypeTaskPlanTempRelDTO> getRskTypeTaskPlanTempRelList(String rskType, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT RSK_TYPE_TASK_PLAN_TMPLT.RSK_TYPE, ");
        sql.append(" RSK_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME, ");
        sql.append(" G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC, ");
        sql.append(" RSK_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT, ");
        sql.append(" RSK_TYPE_TASK_PLAN_TMPLT.RSK_TYPE_TASK_PLAN_TMPLT_PK ");
        sql.append(" FROM RSK_TYPE_TASK_PLAN_TMPLT RSK_TYPE_TASK_PLAN_TMPLT LEFT JOIN G_TASK_PLAN_TEMPLATE_UPPER G_TASK_PLAN_TEMPLATE_UPPER ON RSK_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME ");
        sql.append(" WHERE RSK_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND RSK_TYPE_TASK_PLAN_TMPLT.RSK_TYPE = (:rskType) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("rskType", rskType);

        List<Object[]> queryResponse = query.list();
        List<Object[]> queryList = query.list();
        List<RskTypeTaskPlanTempRelDTO> response = new ArrayList<>();
        if (queryList != null && !queryList.isEmpty()) {
            response = queryList.stream().map(entry -> new RskTypeTaskPlanTempRelDTO(entry)).collect(Collectors.toList());
        }
        return response;
    }

    public RskTypeTaskPlanTempRelDTO getRskTypeTaskPlanTempRelWithDetail(String rskType, String templateName, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT RSK_TYPE_TASK_PLAN_TMPLT.RSK_TYPE, ");
        sql.append(" RSK_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME, ");
        sql.append(" G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC, ");
        sql.append(" RSK_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT, ");
        sql.append(" RSK_TYPE_TASK_PLAN_TMPLT.RSK_TYPE_TASK_PLAN_TMPLT_PK ");
        sql.append(" FROM RSK_TYPE_TASK_PLAN_TMPLT RSK_TYPE_TASK_PLAN_TMPLT LEFT JOIN G_TASK_PLAN_TEMPLATE_UPPER ON RSK_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME ");
        sql.append(" WHERE RSK_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND RSK_TYPE_TASK_PLAN_TMPLT.RSK_TYPE = (:rskType) ");
        sql.append(" AND RSK_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = (:templateName) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("rskType", rskType);
        query.setParameter("templateName", templateName);

        Object[] queryResponse = (Object[])query.uniqueResult();
        return queryResponse == null ? null : new RskTypeTaskPlanTempRelDTO(queryResponse);
    }

    public RskTaskPlanTmplt getRskTypeTaskPlanTempRel(String rskType, String templateName, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(RskTaskPlanTmplt.class, conditions);
    }

    public RskTaskPlanTmplt getTaskPlanTmpltByPk(long rskTypeTaskPlanTmpltPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskTypeTaskPlanTmpltPk", rskTypeTaskPlanTmpltPk));
        return querySingle(RskTaskPlanTmplt.class, conditions);
    }

    public List<RskType> getRskTypeList(String type, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria rsk = session.createCriteria(RskType.class);
        rsk.add(Restrictions.in("businessUnit", businessUnitList));
        rsk.addOrder(Order.asc("typeOrder"));
        if(!isNullorEmpty(type)) {
            rsk.add(Restrictions.like("type", type));
        }
        List<RskType> rskTypes = (List<RskType>)rsk.list();
        List<RskType> response = new ArrayList<>();
        if(rskTypes != null && !rskTypes.isEmpty()) {
            response.addAll(rskTypes);
        }
        return response;
    }

    public List<RskType> getRskTypeListUsingRisk(String type, List<String> businessUnitList, String riskAssesment) {
        Session session = sessionFactory.getCurrentSession();
        Criteria rsk = session.createCriteria(CaType.class);
        rsk.add(Restrictions.in("businessUnit", businessUnitList));
        if(!isNullorEmpty(type)) {
            rsk.add(Restrictions.like("type", type));
        }
        rsk.add(Restrictions.eq("useRiskAssessment", riskAssesment));
        List<RskType> rskTypes = (List<RskType>)rsk.list();
        List<RskType> response = new ArrayList<>();
        if(rskTypes != null && !rskTypes.isEmpty()) {
            response.addAll(rskTypes);
        }
        return response;
    }

    public List<String> getAllRskTypeHist(List<String> buList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT TYPE \n");
        sql.append("FROM RSK_TYPE_HIST \n");
        sql.append("WHERE BUSINESS_UNIT IN (:buList) \n");
        sql.append("ORDER BY TYPE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);

        List<String> response = query.list();
        return response;
    }
}
