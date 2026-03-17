// LINT_TAG 4B81FB88241C2AE4118AC4FAF8741FDF76AD4A5223A40EC3FC9B058F203B20E4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatusReasonCode;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "TCMAllocationStatusDAO")
@Transactional
public class TCMAllocationStatusDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory factory;

    public Session getSession() {
        Session s = factory.getCurrentSession();
        if (!s.isConnected()) {
            return factory.openSession();
        }
        return s;
    }

    public CriteriaBuilder getCriteriaBuilder() {
        return factory.getCriteriaBuilder();
    }

    public List<TCMAllocationStatus> getAllocRecords(List<String> businessUnitList, String active) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "active", active));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMAllocationStatus.class, conditions);
    }

    public TCMAllocationStatus findTCMAllocationStatus(String allocStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "allocStatus", allocStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(TCMAllocationStatus.class, conditions);
    }

    public List<TCMAllocationStatus> getTCMAllocationStatusList(String allocStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "allocStatus", allocStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMAllocationStatus.class, conditions);
    }

    public TCMAllocationStatus getByPk(long id) {
        return getSession().get(TCMAllocationStatus.class, id);
    }

    public TCMAllocationStatus create(TCMAllocationStatus e) {
        getSession().save(e);
        return e;
    }

    public TCMAllocationStatus update(TCMAllocationStatus e) {
        getSession().update(e);
        return e;
    }
    
    public List<TCMAllocationStatus> getDefaultNewAllocRecords(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defaultForNewAllocation", "T"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMAllocationStatus.class, conditions);
    }

    public TCMAllocationStatus getAllocationStatus(String title, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "allocStatus", title));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(TCMAllocationStatus.class, conditions);
    }

    public BigDecimal getToFixedOrIntegerValue(BigDecimal issuedQty)
    {
        BigDecimal response = BigDecimal.ZERO;
        if (issuedQty.scale() > 4) {
            response = issuedQty.setScale(4, RoundingMode.HALF_UP);
        } else {
            response = issuedQty;
        }
        return response;
    }

    public void saveUpdateObject(Object object) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(object);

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

    public List<TCMAllocationStatusReasonCode> getReasonCodeList(String allocationStatus, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "allocationStatus", allocationStatus));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(TCMAllocationStatusReasonCode.class, conditions);
    }

    public List<TCMAllocationStatusReasonCode> getReasonCodeListByBusinessUnit(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(TCMAllocationStatusReasonCode.class, conditions);
    }

    public void deleteReasonCodeByPk(long tcmAllocStatReasonCodePk) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            TCMAllocationStatusReasonCode tcmAllocStatReasonCode = session.load(TCMAllocationStatusReasonCode.class, tcmAllocStatReasonCodePk);
            session.delete(tcmAllocStatReasonCode);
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
}
