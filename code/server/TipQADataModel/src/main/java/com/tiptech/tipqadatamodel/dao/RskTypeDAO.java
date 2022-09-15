// LINT_TAG 27D53E97710B5F10DFB4FD041E4266B5ED69E53347EDDA5E0220D3F4BCFCE5C4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.dto.RskCaRelationDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactRelDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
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

    public RskTypeCaTypeRel getRskCaType(String rskType, String caType, String riskImpact, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
        conditions.add(new QueryCondition(ConditionType.EQ, "riskImpact", riskImpact));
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
        conditions.add(new QueryCondition(ConditionType.EQ, "rskApprovalsPk", rskApprovalsPk));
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
        sql.append(" FROM RSK_APPROVALS RSK_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON RSK_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" WHERE RSK_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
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
        sql.append(" FROM RSK_APPROVALS RSK_APPROVALS ");
        sql.append(" LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON RSK_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" WHERE RSK_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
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

    public List<RskTypeRptTypeRel> getRskReportTypeList(List<String> businessUnitList, List<String> reportSetupTypes ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(RskTypeRptTypeRel.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if (reportSetupTypes != null && !reportSetupTypes.isEmpty()) {
            ca.add(Restrictions.in("reportSetupType", reportSetupTypes));
        }
        List<RskTypeRptTypeRel> rskTypeRptTypeRel =  ca.list();
        if (rskTypeRptTypeRel == null) {
            rskTypeRptTypeRel = new ArrayList<>();
        }
        return rskTypeRptTypeRel;
    }

    public RskTypeRptTypeRel getRskReportType(String rskType, String reportSetupType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskType", rskType));
        conditions.add(new QueryCondition(ConditionType.EQ, "reportSetupType", reportSetupType));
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

    public List<RskType> getRskTypeList(List<String> rskTypes, List<String> businessUnits) {
        if (!rskTypes.isEmpty()) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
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
    public List<String> getAllRskTypeHist(List<String> buList, List<String> allowedRskTypeList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT TYPE \n");
        sql.append("FROM RSK_TYPE_HIST \n");
        sql.append("WHERE BUSINESS_UNIT IN (:buList) \n");
        if(!isNull(allowedRskTypeList) && !allowedRskTypeList.isEmpty()) {
            sql.append("AND TYPE IN (:allowedRskTypeList) \n");
        }
        sql.append("ORDER BY TYPE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);
        if(!isNull(allowedRskTypeList) && !allowedRskTypeList.isEmpty()) {
            query.setParameterList("allowedRskTypeList", allowedRskTypeList);
        }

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

    public List<RskCaRelationDTO> getRskTypeCaRelation(List<String> businessUnitList, String rskType) throws Exception{
        List<RskCaRelationDTO> response = new ArrayList<>();
        StringBuilder sb = new StringBuilder(2048);
        sb.append(  " SELECT ca.TYPE, ca.TYPE_DESC, ca.BUSINESS_UNIT, rskca.RISK_IMPACT  \n" +
                " FROM  CA_TYPE_HIST ca \n" +
                " INNER JOIN  \n" +
                "     (SELECT TYPE, MAX(TYPE_REV) as max_rev \n" +
                "     FROM CA_TYPE_HIST \n" +
                "     WHERE BUSINESS_UNIT in :businessUnitList \n"+
                "     GROUP BY TYPE ) cc \n" +
                " ON ca.TYPE = cc.TYPE \n" +
                " AND ca.TYPE_REV = cc.max_rev \n" +
                " INNER JOIN \n" +
                " RSK_TYPE_CA_TYPE_REL rskca \n" +
                " ON ca.TYPE = rskca.CA_TYPE \n" +
                " AND rskca.RSK_TYPE = :rskType \n" +
                " AND rskca.BUSINESS_UNIT in :businessUnitList \n" +
                " WHERE ca.BUSINESS_UNIT in :businessUnitList");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("rskType", rskType);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            RskCaRelationDTO temp = new RskCaRelationDTO();
            temp.setType((String) item[0]);
            temp.setTypeDesc((String) item[1]);
            temp.setBusinessUnit((String) item[2]);
            temp.setRiskImpact((String) item[3]);
            response.add(temp);
        }
        return response;
    }

    public <T> List<T> getRskRelDataList(List<String> businessUnitList, List<String> fieldValues, String fieldName, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, fieldName, fieldValues));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }

    public Map<String, RecordIdentityInfo> getRskTypeIdentityInfo(List<String> rskTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT TYPE_REV, TYPE, BUSINESS_UNIT, RSK_TYPE_PK FROM RSK_TYPE WHERE TYPE IN :rskTypes AND BUSINESS_UNIT IN :businessUnitList");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("rskTypes", rskTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        query.addScalar("TYPE_REV", StandardBasicTypes.LONG);
        query.addScalar("TYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.addScalar("RSK_TYPE_PK", StandardBasicTypes.LONG);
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

    public Map<String, RecordIdentityInfo> getRskTypeHistIdentityInfo(List<String> rskTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(TYPE_REV) AS MAXREV, TYPE, BUSINESS_UNIT FROM RSK_TYPE_HIST WHERE TYPE IN :rskTypes AND BUSINESS_UNIT IN :businessUnitList GROUP BY TYPE, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("TYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.setParameterList("rskTypes", rskTypes);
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

    public <T> void deleteRskTypeRelations(List<String> businessUnitList, String fieldValue, String fieldName, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, fieldName, fieldValue));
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

    public RskTypeHist getRskTypeHistByRevision(String type, long revision, List<String> businessUnitList) {
        return getRskTypeHistByRevision(sessionFactory.getCurrentSession(), type, revision, businessUnitList);
    }
    public RskTypeHist getRskTypeHistByRevision(Session session, String type, long revision, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", revision));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(session, RskTypeHist.class, conditions);
    }
}
