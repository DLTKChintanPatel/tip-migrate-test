// LINT_TAG C3B10DD0AC8975BD4366A57540D6FA0BBCB3B286919D7BEC38DAFFD983E324
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.domain.CmTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.CmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.CmTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.CaRelationDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Repository(value = "CmTypeDAO")
@Transactional
public class CmTypeDAO extends BaseDAO {

    public CmType getCmType(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmType.class, conditions);
    }

    public List<CmType> getCmTypeList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CmType.class, conditions);
    }

    public List<CmTypeHist> getCmTypeHistList(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(type)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "typeRev"));
        return queryList(CmTypeHist.class, conditions, orders);
    }

    public CmTypeHist getCmTypeHistByRevision(String type, long revision, List<String> businessUnitList) {
        return getCmTypeHistByRevision(sessionFactory.getCurrentSession(), type, revision, businessUnitList);
    }
    public CmTypeHist getCmTypeHistByRevision(Session session, String type, long revision, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", revision));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(session, CmTypeHist.class, conditions);
    }

    public CmTypeHist getCmTypeHistByMaxTypeRev(String type, List<String> businessUnitList) {
        List<CmTypeHist> cmTypeHistList = getCmTypeHistList(type, businessUnitList);
        if (!isNull(cmTypeHistList) && !cmTypeHistList.isEmpty()) {
            return cmTypeHistList.get(0);
        }
        return null;
    }

    public void saveOrUpdateCmType(CmType cmType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if (isNew) {
            session.save(cmType);
        } else {
            session.update(cmType);
        }
        CmTypeHist cmTypeHist = new CmTypeHist();
        BeanUtils.copyProperties(cmType, cmTypeHist);
        session.save(cmTypeHist);
    }

    public List<CmType> getCmTypeList(List<String> cmTypes, String businessUnit) {
        return getCmTypeList(cmTypes, Collections.singletonList(businessUnit));
    }

    public List<CmType> getCmTypeList(List<String> cmTypes, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.IN, "type", cmTypes));
        return queryList(CmType.class, conditions);
    }

    public CmApprovals getCmApprovalsByPk(long cmApprovalsPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmApprovalsPk", cmApprovalsPk));
        return querySingle(CmApprovals.class, conditions);
    }

    public List<CmTypeApprGroupRelDTO> getCmTypeApprGroupRelList(String type, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CmTypeApprGroupRelDTO> criteria = builder.createQuery(CmTypeApprGroupRelDTO.class);
        Root<CmApprovals> cmApprovalsRoot = criteria.from(CmApprovals.class);
        Root<GApprGroups> gApprGroupsRoot = criteria.from(GApprGroups.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(cmApprovalsRoot.get("cmType"), type));
        predicates.add(builder.in(cmApprovalsRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(cmApprovalsRoot.get("groupId"), gApprGroupsRoot.get("approvalGroup")));
        predicates.add(builder.equal(cmApprovalsRoot.get("origBusinessUnit"), gApprGroupsRoot.get("businessUnit")));

        criteria.multiselect(cmApprovalsRoot, gApprGroupsRoot.get("groupName")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(cmApprovalsRoot.get("asmntOrder")));

        return session.createQuery(criteria).getResultList();
    }

    public CmApprovals getCmTypeApprGroupRel(String type, String groupId, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "groupId", groupId));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmApprovals.class, conditions);
    }

    public CmApprovals getCmTypeApprGroupRelWithoutCurrent(String type, String groupId, Long cmApprovalsPk, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "groupId", groupId));
        conditions.add(new QueryCondition(ConditionType.NE, "cmApprovalsPk", cmApprovalsPk));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmApprovals.class, conditions);
    }

    public CmTypeApprGroupRelDTO getCmTypeApprGroupRelWithDetail(String type, String groupId, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CmTypeApprGroupRelDTO> criteria = builder.createQuery(CmTypeApprGroupRelDTO.class);
        Root<CmApprovals> cmApprovalsRoot = criteria.from(CmApprovals.class);
        Root<GApprGroups> gApprGroupsRoot = criteria.from(GApprGroups.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(cmApprovalsRoot.get("cmType"), type));
        predicates.add(builder.in(cmApprovalsRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(cmApprovalsRoot.get("groupId"), groupId));
        predicates.add(builder.equal(cmApprovalsRoot.get("groupId"), gApprGroupsRoot.get("approvalGroup")));
        predicates.add(builder.equal(cmApprovalsRoot.get("origBusinessUnit"), gApprGroupsRoot.get("businessUnit")));

        criteria.multiselect(cmApprovalsRoot, gApprGroupsRoot.get("groupName")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(cmApprovalsRoot.get("asmntOrder")));

        List<CmTypeApprGroupRelDTO> queryList  = session.createQuery(criteria).getResultList();
        CmTypeApprGroupRelDTO response = new CmTypeApprGroupRelDTO();

        if(!queryList.isEmpty()) {
            response = queryList.stream().filter(x -> x.getBusinessUnit().equals(businessUnitList.get(0))).findFirst().orElse(null);
            if(isNull(response)) {
                response = queryList.get(0);
            }
        }

        return response;
    }

    public List<CmTypeTaskPlanTempRelDTO> getCmTypeTaskPlanTempRelList(String cmType, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CM_TYPE_TASK_PLAN_TMPLT.CM_TYPE, ");
        sql.append(" CM_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME, ");
        sql.append(" G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC, ");
        sql.append(" CM_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT, ");
        sql.append(" CM_TYPE_TASK_PLAN_TMPLT.CM_TYPE_TASK_PLAN_TMPLT_PK, ");
        sql.append(" CM_TYPE_TASK_PLAN_TMPLT.ORIG_BUSINESS_UNIT ");
        sql.append(" FROM CM_TYPE_TASK_PLAN_TMPLT CM_TYPE_TASK_PLAN_TMPLT" +
                   " LEFT JOIN G_TASK_PLAN_TEMPLATE_UPPER G_TASK_PLAN_TEMPLATE_UPPER" +
                   " ON CM_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME" +
                   " AND CM_TYPE_TASK_PLAN_TMPLT.ORIG_BUSINESS_UNIT = G_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT");
        sql.append(" WHERE CM_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND CM_TYPE_TASK_PLAN_TMPLT.CM_TYPE = (:cmType) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("cmType", cmType);

        List<Object[]> queryList = query.list();
        List<CmTypeTaskPlanTempRelDTO> response = new ArrayList<>();
        if (queryList != null && !queryList.isEmpty()) {
            response = queryList.stream().map(entry -> new CmTypeTaskPlanTempRelDTO(entry)).collect(Collectors.toList());
        }
        return response;
    }

    public CmTypeTaskPlanTempRelDTO getCmTypeTaskPlanTempRelWithDetail(String cmType, String templateName, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CM_TYPE_TASK_PLAN_TMPLT.CM_TYPE, ");
        sql.append(" CM_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME, ");
        sql.append(" G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC, ");
        sql.append(" CM_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT, ");
        sql.append(" CM_TYPE_TASK_PLAN_TMPLT.CM_TYPE_TASK_PLAN_TMPLT_PK, ");
        sql.append(" CM_TYPE_TASK_PLAN_TMPLT.ORIG_BUSINESS_UNIT ");
        sql.append(" FROM CM_TYPE_TASK_PLAN_TMPLT CM_TYPE_TASK_PLAN_TMPLT" +
                   " LEFT JOIN G_TASK_PLAN_TEMPLATE_UPPER G_TASK_PLAN_TEMPLATE_UPPER" +
                   " ON CM_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = G_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME" +
                   " AND CM_TYPE_TASK_PLAN_TMPLT.ORIG_BUSINESS_UNIT = G_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT");
        sql.append(" WHERE CM_TYPE_TASK_PLAN_TMPLT.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND CM_TYPE_TASK_PLAN_TMPLT.CM_TYPE = (:cmType) ");
        sql.append(" AND CM_TYPE_TASK_PLAN_TMPLT.TEMPLATE_NAME = (:templateName) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("cmType", cmType);
        query.setParameter("templateName", templateName);

        Object[] queryResponse = (Object[])query.uniqueResult();
        return queryResponse == null ? null : new CmTypeTaskPlanTempRelDTO(queryResponse);
    }

    public CmTaskPlanTmplt getCmTypeTaskPlanTempRel(String cmType, String templateName, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", cmType));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmTaskPlanTmplt.class, conditions);
    }

    public CmTaskPlanTmplt getCmTypeTaskPlanTempRelWithoutCurrent(String cmType, String templateName, long cmTypeTaskPlanTmpltPk, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", cmType));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        conditions.add(new QueryCondition(ConditionType.NE, "cmTypeTaskPlanTmpltPk", cmTypeTaskPlanTmpltPk));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmTaskPlanTmplt.class, conditions);
    }

    public CmTaskPlanTmplt getCmTaskPlanTmpltByPk(long cmTypeTaskPlanTmpltPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmTypeTaskPlanTmpltPk", cmTypeTaskPlanTmpltPk));
        return querySingle(CmTaskPlanTmplt.class, conditions);
    }

    public List<CmTypeRptTypeRel> getCmTypeReportTypeRelList(String cmType, List<String> businessUnitList) {
        return getCmTypeReportTypeRelList(Collections.singletonList(cmType), businessUnitList);
    }

    public List<CmTypeRptTypeRel> getCmTypeReportTypeRelList(List<String> cmTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "cmType", cmTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CmTypeRptTypeRel.class, conditions);
    }

    public CmTypeRptTypeRel getCmReportType(String cmType, String cmRptType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", cmType));
        conditions.add(new QueryCondition(ConditionType.EQ, "cmRptType", cmRptType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmTypeRptTypeRel.class, conditions);
    }

    public CmTypeRptTypeRel getCmReportTypeByPk(long cmTypeRptTypeRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmTypeRptTypeRelPk", cmTypeRptTypeRelPk));
        return querySingle(CmTypeRptTypeRel.class, conditions);
    }

    public CmTypeRptTypeRel getCmReportTypeWithoutCurrent(String cmType, String cmRptType, long cmTypeRptTypeRelPk, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", cmType));
        conditions.add(new QueryCondition(ConditionType.EQ, "cmRptType", cmRptType));
        conditions.add(new QueryCondition(ConditionType.NE, "cmTypeRptTypeRelPk", cmTypeRptTypeRelPk));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmTypeRptTypeRel.class, conditions);
    }

    public List<CmTypeCaTypeRel> getCmTypeCaTypeRelList(String cmType, List<String> businessUnitList) {
        return getCmTypeCaTypeRelList(Collections.singletonList(cmType), businessUnitList);
    }

    public List<CmTypeCaTypeRel> getCmTypeCaTypeRelList(List<String> cmTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "cmType", cmTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CmTypeCaTypeRel.class, conditions);
    }

    public CmTypeCaTypeRel getCmTypeCaType(String cmType, String caType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", cmType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmTypeCaTypeRel.class, conditions);
    }

    public CmTypeCaTypeRel getCmTypeCaTypeByPk(long cmTypeCaTypeRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmTypeCaTypeRelPk", cmTypeCaTypeRelPk));
        return querySingle(CmTypeCaTypeRel.class, conditions);
    }

    public CmTypeCaTypeRel getCmTypeCaTypeWithoutCurrent(String cmType, String caType, long cmTypeCaTypeRelPk, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", cmType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
        conditions.add(new QueryCondition(ConditionType.NE, "cmTypeCaTypeRelPk", cmTypeCaTypeRelPk));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CmTypeCaTypeRel.class, conditions);
    }

    public List<CaRelationDTO> getCmTypeCaRelation(List<String> businessUnitList, String cmType) throws Exception{
        List<CaRelationDTO> response = new ArrayList<>();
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
                " AND ca.TYPE IN ( SELECT CA_TYPE FROM CM_TYPE_CA_TYPE_REL WHERE CM_TYPE = :cmType AND BUSINESS_UNIT in :businessUnitList) \n" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("cmType", cmType);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            CaRelationDTO temp = new CaRelationDTO();
            temp.setType((String) item[0]);
            temp.setTypeDesc((String) item[1]);
            temp.setBusinessUnit((String) item[2]);
            response.add(temp);
        }
        return response;
    }

    public List<String> getAllCmTypeHist(List<String> buList, List<String> viewAllowedCMTypes) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT TYPE \n");
        sql.append("FROM CM_TYPE_HIST \n");
        sql.append("WHERE BUSINESS_UNIT IN (:buList) \n");
        if(!isNull(viewAllowedCMTypes)) {
            sql.append(" AND TYPE IN (:viewAllowedCMTypes) ");
        }
        sql.append("ORDER BY TYPE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);
        if(!isNull(viewAllowedCMTypes)) {
            query.setParameterList("viewAllowedCMTypes", viewAllowedCMTypes);
        }

        List<String> response = query.list();
        return response;
    }

    public List<CmType> getCmTypes(List<String> businessUnitList, List<String> viewAllowedCmTypeList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNull(viewAllowedCmTypeList)) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", viewAllowedCmTypeList));
        }
        return queryList(CmType.class, conditions);
    }

    public <T> List<T> getCmTypeRelDataByCmTypes(List<String> cmTypes, List<String> businessUnitList, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "cmType", cmTypes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }

    public List<CmApprovals> getCmApprovalGroups(String cmType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", cmType));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        List<CmApprovals> cmApprovals = queryList(CmApprovals.class, conditions, orderConditions, session);
        return cmApprovals;
    }
}
