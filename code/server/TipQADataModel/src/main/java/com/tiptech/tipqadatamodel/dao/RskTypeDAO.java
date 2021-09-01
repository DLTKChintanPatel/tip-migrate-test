// LINT_TAG ABEE5CBECFF54D466967B7FE7A43D7F74293B229F1B4DAE7689D8355D4FEE0C1
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.caRelationDTO;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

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
        if (!isNullorEmpty(type)) {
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

    public List<RskTypeRptTypeRel> getRskTypeProcessReportRelList(String rskType, String reportSetupType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "reportSetupType", reportSetupType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskTypeRptTypeRel.class, conditions);
    }

    public RskTypeRptTypeRel getRskTypeRptTypeRel(String rskType, String reportSetupType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>(3);
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "reportSetupType", reportSetupType));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(RskTypeRptTypeRel.class, conditions);
    }

    public void saveUpdateRskTypeRelProcessReportType(RskTypeRptTypeRel rskTypeProcessReportRelRecord) {
        saveOrUpdate(rskTypeProcessReportRelRecord);
    }

    public void deleteRskTypeRelProcessReportType(RskTypeRptTypeRel  rskTypeRptTypeRel) {
        deleteObject(rskTypeRptTypeRel);
    }

    public List<RskTypeCaTypeRel> getRskTypeCaTypeRelList(String rskType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskTypeCaTypeRel.class, conditions);
    }

    public RskTypeCaTypeRel getRskCaTypeByPk(long rskTypeCaTypeRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskTypeCaTypeRelPk", rskTypeCaTypeRelPk));
        return querySingle(RskTypeCaTypeRel.class, conditions);
    }

    public RskTypeCaTypeRel getRskCaType(String rskType, String caType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(RskTypeCaTypeRel.class, conditions);
    }

    public RskType getRskType(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(RskType.class, conditions);
    }

    public RskTypeHist getRskTypeHist(String type, Long typeRev, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getRskTypeHist(session, type, typeRev, businessUnitList);
    }

    public RskTypeHist getRskTypeHist(Session session, String type, Long typeRev, List<String> businessUnitList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RskTypeHist> criteria = builder.createQuery(RskTypeHist.class);
        Root<RskTypeHist> root = criteria.from(RskTypeHist.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(3);
        if(StringUtils.isNotEmpty(type) ) {
            predicates.add(builder.equal(root.get("type"), type));
        }
        if(!isNull(typeRev)) {
            predicates.add(builder.equal(root.get("typeRev"), typeRev));
        }
        if (businessUnitList != null && !businessUnitList.isEmpty()) {
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        }
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.desc(root.get("typeRev")));
        List<RskTypeHist> recordList = session.createQuery(criteria).getResultList();

        if (!isNull(recordList) && !recordList.isEmpty()) {
            return recordList.get(0);
        } else {
            return null;
        }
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
        Session session = sessionFactory.getCurrentSession();
        return getRskTypeApprGroupRelList(session, type, businessUnitList);
    }

    public List<RskTypeApprGroupRelDTO> getRskTypeApprGroupRelList(Session session, String type, List<String> businessUnitList) {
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

    public List<RskTypeCaTypeRel> getRskTypeRelCaTypeList(String rskType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskTypeCaTypeRel.class, conditions);
    }

    public List<RskTypeRptTypeRel> getRskTypeRelProcessReportList(String rskType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskTypeRptTypeRel.class, conditions);
    }

    public List<RskTypeRptTypeRel> getRskReportTypeList(List<String> businessUnitList, List<String> caTypes ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(RskTypeRptTypeRel.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if (caTypes != null && !caTypes.isEmpty()) {
            ca.add(Restrictions.in("caType", caTypes));
        }
        List<RskTypeRptTypeRel> caTypeRptTypeRel =  ca.list();
        if (caTypeRptTypeRel == null) {
            caTypeRptTypeRel = new ArrayList<>();
        }
        return caTypeRptTypeRel;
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

    public RskTypePotAreaOfImpact getRskTypePotAreaOfImpactRel(String rskType, String potentialAreasOfImpactName, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "potentialAreasOfImpactName", potentialAreasOfImpactName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(RskTypePotAreaOfImpact.class, conditions);
    }

    public RskTypePotAreaOfImpact rskTypePotAreaOfImpactByPk(long rskTypePotAreaOfImpactPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskTypePotAreaOfImpactPk", rskTypePotAreaOfImpactPk));
        return querySingle(RskTypePotAreaOfImpact.class, conditions);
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

    public List<RskType> getRskTypeList(List<String> rskTypes, String businessUnit) {
        if (!rskTypes.isEmpty()) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.IN, "type", rskTypes));
            return queryList(RskType.class, conditions);
        } else {
            return new ArrayList<>();
        }
    }


//    public List<RskType> getRskTypeList(String type, List<String> businessUnitList) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria rsk = session.createCriteria(RskType.class);
//        rsk.add(Restrictions.in("businessUnit", businessUnitList));
//        rsk.addOrder(Order.asc("typeOrder"));
//        if(!isNullorEmpty(type)) {
//            rsk.add(Restrictions.like("type", type));
//        }
//        List<RskType> rskTypes = (List<RskType>)rsk.list();
//        List<RskType> response = new ArrayList<>();
//        if(rskTypes != null && !rskTypes.isEmpty()) {
//            response.addAll(rskTypes);
//        }
//        return response;
//    }

    public List<RskType> getRskTypeListUsingRisk(String type, List<String> businessUnitList, String riskAssesment) {
        Session session = sessionFactory.getCurrentSession();
        Criteria rsk = session.createCriteria(RskType.class);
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

    public void updateSaveRskTypeRecord(RskType rskType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if(isNew) {
            session.save(rskType);
        } else {
            session.update(rskType);
        }
    }

    public List<RskRecord> getNonVdNonClsRskRecordsForRskType(String type, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<String> rskStatuses = new ArrayList<>();
        rskStatuses.add("CLS");
        rskStatuses.add("VD");
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", type));
        conditions.add(new QueryCondition(ConditionType.NOT_IN, "rskStatus", rskStatuses));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskRecord.class, conditions);
    }

    public RskType getRskType(List<String> businessUnitList, String type ){
        Session session = sessionFactory.getCurrentSession();
        Criteria rsk = session.createCriteria(RskType.class);
        rsk.add(Restrictions.in("businessUnit", businessUnitList));
        rsk.add(Restrictions.eq("type", type));
        rsk.addOrder(Order.desc("typeRev"));
        List<RskType> rskTypes = (List<RskType>)rsk.list();
        if(rskTypes != null && !rskTypes.isEmpty()) {
            return rskTypes.get(0);
        } else {
            return null;
        }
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

    public List<RskTypePotAreaOfImpactRelDTO> getRskTypePotAreaOfImpactRelList(String rskType, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT RSK_TYPE_POT_AREA_OF_IMPACT.RSK_TYPE, ");
        sql.append(" RSK_TYPE_POT_AREA_OF_IMPACT.POTENTIAL_AREAS_OF_IMPACT_NAME, ");
        sql.append(" RSK_TYPE_POT_AREA_OF_IMPACT.BUSINESS_UNIT, ");
        sql.append(" RSK_TYPE_POT_AREA_OF_IMPACT.RSK_TYPE_POT_AREA_OF_IMPACT_PK ");
        sql.append(" FROM RSK_TYPE_POT_AREA_OF_IMPACT ");
        sql.append(" WHERE RSK_TYPE_POT_AREA_OF_IMPACT.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND RSK_TYPE_POT_AREA_OF_IMPACT.RSK_TYPE = (:rskType) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("rskType", rskType);

        List<Object[]> queryList = query.list();
        List<RskTypePotAreaOfImpactRelDTO> response = new ArrayList<>();
        if (queryList != null && !queryList.isEmpty()) {
            response = queryList.stream().map(entry -> new RskTypePotAreaOfImpactRelDTO(entry)).collect(Collectors.toList());
        }
        return response;
    }

    public RskProcessReport getRskProcessReport(String rskRptType, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getRskProcessReport(session, rskRptType, buList);
    }

    public RskProcessReport getRskProcessReport(Session session, String rskRptType, List<String> buList) {

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RskProcessReport> criteria = builder.createQuery(RskProcessReport.class);
        Root<RskProcessReport> root = criteria.from(RskProcessReport.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        if (!isNullorEmpty(rskRptType)) {
            predicates.add(builder.like(root.get("rskRptType"), rskRptType));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        /** Build Predicate List Ends */

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("rskRptTypeOrder")));
        RskProcessReport rskProcessReport = session.createQuery(criteria).uniqueResult();

        return rskProcessReport;
    }

    public List<caRelationDTO> getRskTypeCaRelation(List<String> businessUnitList, String rskType) throws Exception{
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
                " AND ca.TYPE IN ( SELECT CA_TYPE FROM RSK_TYPE_CA_TYPE_REL WHERE RSK_TYPE = :rskType AND BUSINESS_UNIT in :businessUnitList) \n" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("rskType", rskType);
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

}
