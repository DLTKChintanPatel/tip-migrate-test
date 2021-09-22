// LINT_TAG 2A4E63E69FE64C86A64736A79EA3C49EA97FB2D1E1EFBA7A08C488DCCD6B1FA2
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;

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
}
