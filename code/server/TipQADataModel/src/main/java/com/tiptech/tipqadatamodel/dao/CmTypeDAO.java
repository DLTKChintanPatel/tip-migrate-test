// LINT_TAG F939CCFDCAD9C35B3B8D4C61D1B920FE8C3F1D646D64FC3152A91A0FD7EB2AB7
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.CmTypeApprGroupRelDTO;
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
        if (!Objects.isNull(cmTypeHistList) && !cmTypeHistList.isEmpty()) {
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
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CM_APPROVALS.CM_TYPE, ");
        sql.append(" CM_APPROVALS.GROUP_ID, ");
        sql.append(" G_APPR_GROUPS.GROUP_NAME, ");
        sql.append(" CM_APPROVALS.ASMNT_ORDER, ");
        sql.append(" CM_APPROVALS.BUSINESS_UNIT, ");
        sql.append(" CM_APPROVALS.ORIG_BUSINESS_UNIT, ");
        sql.append(" CM_APPROVALS.LOCATE_CODE, ");
        sql.append(" CM_APPROVALS.DATE_MODIFIED, ");
        sql.append(" CM_APPROVALS.WHO_MODIFIED, ");
        sql.append(" CM_APPROVALS.CM_APPROVALS_PK ");
        sql.append(" FROM CM_APPROVALS CM_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON CM_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP ");
        sql.append(" WHERE CM_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND CM_APPROVALS.CM_TYPE = :type ");
        sql.append(" ORDER BY CM_APPROVALS.ASMNT_ORDER \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("type", type);

        List<Object[]> queryList = query.list();
        List<CmTypeApprGroupRelDTO> response = new ArrayList<>();
        if (queryList != null && !queryList.isEmpty()) {
            response = queryList.stream().map(entry -> new CmTypeApprGroupRelDTO(entry)).collect(Collectors.toList());
        }
        return response;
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
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CM_APPROVALS.CM_TYPE, ");
        sql.append(" CM_APPROVALS.GROUP_ID, ");
        sql.append(" G_APPR_GROUPS.GROUP_NAME, ");
        sql.append(" CM_APPROVALS.ASMNT_ORDER, ");
        sql.append(" CM_APPROVALS.BUSINESS_UNIT, ");
        sql.append(" CM_APPROVALS.ORIG_BUSINESS_UNIT, ");
        sql.append(" CM_APPROVALS.LOCATE_CODE, ");
        sql.append(" CM_APPROVALS.DATE_MODIFIED, ");
        sql.append(" CM_APPROVALS.WHO_MODIFIED, ");
        sql.append(" CM_APPROVALS.CM_APPROVALS_PK ");
        sql.append(" FROM CM_APPROVALS CM_APPROVALS LEFT JOIN G_APPR_GROUPS G_APPR_GROUPS ON CM_APPROVALS.GROUP_ID = G_APPR_GROUPS.APPROVAL_GROUP ");
        sql.append(" WHERE CM_APPROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND CM_APPROVALS.CM_TYPE = :type ");
        sql.append(" AND CM_APPROVALS.GROUP_ID = :groupId ");
        sql.append(" ORDER BY CM_APPROVALS.ASMNT_ORDER \n");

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
        return queryResponse == null ? null : new CmTypeApprGroupRelDTO(queryResponse);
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

    public List<CmTypeRptTypeRel> getCmReportTypeList(String cmType, String cmRptType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmType", cmType));
        conditions.add(new QueryCondition(ConditionType.EQ, "cmRptType", cmRptType));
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
}
