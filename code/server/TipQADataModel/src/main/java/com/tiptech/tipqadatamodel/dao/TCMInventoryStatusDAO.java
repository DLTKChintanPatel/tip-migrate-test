// LINT_TAG 4B0B47A4062FB44D90FFEA183965ABB5F9DF73B7C51B8649D00D2BB75E375E0A
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "TCMInventoryStatusDAO")
@Transactional
public class TCMInventoryStatusDAO extends BaseDAO {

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

    //TODO: USe QueryCondition and rStatus as String
    public List<TCMInventoryStatus> getInventoryRecords(List<String> businessUnitList, String active) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "active", active));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMInventoryStatus.class, conditions);
    }

    public TCMInventoryStatus getByPk(long id) {
        return getSession().get(TCMInventoryStatus.class, id);
    }

    public TCMInventoryStatus create(TCMInventoryStatus e) {
        getSession().save(e);
        return e;
    }

    public TCMInventoryStatus update(TCMInventoryStatus e) {
        getSession().update(e);
        return e;
    }

    public List<TCMInventoryStatus> getInventoryStatusByStatusType(String statusType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if(statusType != null && !statusType.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.EQ, "status", statusType));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "active", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMInventoryStatus.class, conditions);
    }

    public List<TCMInventoryStatus> getDefaultNewInventoryStatus(List<String> businessUnitList, String status) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defaultForNew", "T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "status", status));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMInventoryStatus.class, conditions);
    }

    public List<TCMInventoryStatus> getDefaultForTraceConfigInventoryStatus(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "active", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "defaultForTraceConfig", "T"));
        return queryList(TCMInventoryStatus.class, conditions);
    }

    public TCMInventoryStatus getInventoryStatusByStatus(String inventoryStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "title", inventoryStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(TCMInventoryStatus.class, conditions);
    }

    public List<TCMInventoryStatus> getInventoryStatusByStatusList(String inventoryStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "title", inventoryStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMInventoryStatus.class, conditions);
    }
}
