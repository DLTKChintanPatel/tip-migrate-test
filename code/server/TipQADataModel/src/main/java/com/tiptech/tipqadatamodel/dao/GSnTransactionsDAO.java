// LINT_TAG 73BCCA9AE086290D09AA20B8AB9BDFC4F4E5F63F65DF7913ABFA33ED76152EE8
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.StgSnTransactions;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GSnTransactionsDAO")
@Transactional
public class GSnTransactionsDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    public GSnTransactions getGSnTransactionFromStg(STGInventoryTransaction stgInventoryTransaction) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", stgInventoryTransaction.getPartNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", stgInventoryTransaction.getBusinessUnit()));

        if (stgInventoryTransaction.getWarehouse() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", stgInventoryTransaction.getWarehouse()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "warehouse", null));
        }
        if (stgInventoryTransaction.getSubinventoryCode() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "subinventory", stgInventoryTransaction.getSubinventoryCode()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "subinventory", null));
        }
        if(stgInventoryTransaction.getPartRevision() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", stgInventoryTransaction.getPartRevision()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "partRevision", null));
        }
        if (stgInventoryTransaction.getRowOrShelf() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "row", stgInventoryTransaction.getRowOrShelf()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "row", null));
        }
        if (stgInventoryTransaction.getRack() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rack", stgInventoryTransaction.getRack()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "rack", null));
        }
        if (stgInventoryTransaction.getBin() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "bin", stgInventoryTransaction.getBin()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "bin", null));
        }
        if (stgInventoryTransaction.getSerialNumber() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", stgInventoryTransaction.getSerialNumber()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "serialnum", null));
        }
        if(stgInventoryTransaction.getInvAbbr() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "invAbbr", stgInventoryTransaction.getInvAbbr()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "invAbbr", null));
        }
        if(stgInventoryTransaction.getLocatorId() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "locatorId", stgInventoryTransaction.getLocatorId()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "locatorId", null));
        }
        if(stgInventoryTransaction.getPlanningGroup() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planningGroup", stgInventoryTransaction.getPlanningGroup()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "planningGroup", null));
        }
        if (stgInventoryTransaction.getProjectId() != null && stgInventoryTransaction.getTaskId() != null) {
            GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"projectId", stgInventoryTransaction.getProjectId()));
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"taskId", stgInventoryTransaction.getTaskId()));
            groupQueryConditionList.add(grpQueryCondition);
        } else if (stgInventoryTransaction.getProjectId() == null && stgInventoryTransaction.getTaskId() == null) {
            GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"projectId", null));
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"taskId", null));
            groupQueryConditionList.add(grpQueryCondition);
        } else if (stgInventoryTransaction.getProjectId() == null) {
            GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"projectId", null));
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"taskId", stgInventoryTransaction.getTaskId()));
            groupQueryConditionList.add(grpQueryCondition);
        } else {
            GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"projectId", stgInventoryTransaction.getProjectId()));
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"taskId", null));
            groupQueryConditionList.add(grpQueryCondition);
        }

        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "gSnTransactionsPk"));
        List<GSnTransactions> gSnTransactionsList =  queryList(GSnTransactions.class, conditions, orders, groupQueryConditionList, 1);
        GSnTransactions gSnTransactions;
        if(gSnTransactionsList == null || gSnTransactionsList.isEmpty()) {
            gSnTransactions = new GSnTransactions();
            gSnTransactions.setrStatus("A");
        } else {
            gSnTransactions = gSnTransactionsList.get(0);
        }
        return  gSnTransactions;
    }

    public Boolean saveGSnTransaction(GSnTransactions gSnTransactions, Boolean isNewRecord) {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                session.save(gSnTransactions);
            } else {
                session.update(gSnTransactions);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    
    public GSnTransactions getGSnTransactionFromPk(long gSnTransactionsPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        
        conditions.add(new QueryCondition(ConditionType.EQ, "gSnTransactionsPk", gSnTransactionsPk));
        
        GSnTransactions gSnTransactions = querySingle(session, GSnTransactions.class, conditions);
        return  gSnTransactions;
    }

}
