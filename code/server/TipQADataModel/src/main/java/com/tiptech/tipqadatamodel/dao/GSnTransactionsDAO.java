// LINT_TAG 73BCCA9AE086290D09AA20B8AB9BDFC4F4E5F63F65DF7913ABFA33ED76152EE8
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.StgSnTransactions;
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
public class GSnTransactionsDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public GSnTransactions getGSnTransactionFromStg(STGInventoryTransaction stgInventoryTransaction) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSnTransactions.class);
        cr.add(Restrictions.eq("partNumber", stgInventoryTransaction.getPartNumber()));
        cr.add(Restrictions.eq("businessUnit", stgInventoryTransaction.getBusinessUnit()));

        if (stgInventoryTransaction.getWarehouse() != null) {
            cr.add(Restrictions.eq("warehouse", stgInventoryTransaction.getWarehouse()));
        } else {
            cr.add(Restrictions.isNull("warehouse"));
        }
        if (stgInventoryTransaction.getSubinventoryCode() != null) {
            cr.add(Restrictions.eq("subinventory", stgInventoryTransaction.getSubinventoryCode()));
        } else {
            cr.add(Restrictions.isNull("subinventory"));
        }
        if(stgInventoryTransaction.getPartRevision() != null) {
            cr.add(Restrictions.eq("partRevision", stgInventoryTransaction.getPartRevision()));
        } else {
            cr.add(Restrictions.isNull("partRevision"));
        }
        if (stgInventoryTransaction.getRowOrShelf() != null) {
            cr.add(Restrictions.eq("row", stgInventoryTransaction.getRowOrShelf()));
        } else {
            cr.add(Restrictions.isNull("row"));
        }
        if (stgInventoryTransaction.getRack() != null) {
            cr.add(Restrictions.eq("rack", stgInventoryTransaction.getRack()));
        } else {
            cr.add(Restrictions.isNull("rack"));
        }
        if (stgInventoryTransaction.getBin() != null) {
            cr.add(Restrictions.eq("bin", stgInventoryTransaction.getBin()));
        } else {
            cr.add(Restrictions.isNull("bin"));
        }
        if (stgInventoryTransaction.getSerialNumber() != null) {
            cr.add(Restrictions.eq("serialnum", stgInventoryTransaction.getSerialNumber()));
        } else {
            cr.add(Restrictions.isNull("serialnum"));
        }
        if(stgInventoryTransaction.getInvAbbr() != null) {
            cr.add(Restrictions.eq("invAbbr", stgInventoryTransaction.getInvAbbr()));
        } else {
            cr.add(Restrictions.isNull("invAbbr"));
        }
        if(stgInventoryTransaction.getLocatorId() != null) {
            cr.add(Restrictions.eq("locatorId", stgInventoryTransaction.getLocatorId()));
        } else {
            cr.add(Restrictions.isNull("locatorId"));
        }
        if(stgInventoryTransaction.getPlanningGroup() != null) {
            cr.add(Restrictions.eq("planningGroup", stgInventoryTransaction.getPlanningGroup()));
        } else {
            cr.add(Restrictions.isNull("planningGroup"));
        }
        if (stgInventoryTransaction.getProjectId() != null && stgInventoryTransaction.getTaskId() != null) {
            cr.add(Restrictions.or(Restrictions.eq("projectId", stgInventoryTransaction.getProjectId()),
                    Restrictions.eq("taskId", stgInventoryTransaction.getTaskId())));
        } else if (stgInventoryTransaction.getProjectId() == null && stgInventoryTransaction.getTaskId() == null) {
            cr.add(Restrictions.or(Restrictions.isNull("projectId"),
                    Restrictions.isNull("taskId")));
        } else if (stgInventoryTransaction.getProjectId() == null) {
            cr.add(Restrictions.or(Restrictions.isNull("projectId"),
                    Restrictions.eq("taskId", stgInventoryTransaction.getTaskId())));
        } else {
            cr.add(Restrictions.or(Restrictions.eq("projectId", stgInventoryTransaction.getProjectId()),
                    Restrictions.isNull("taskId")));
        }

        cr.addOrder(Order.desc("gSnTransactionsPk"));
        cr.setMaxResults(1);
        List<GSnTransactions> gSnTransactionsList =  cr.list();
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

}
