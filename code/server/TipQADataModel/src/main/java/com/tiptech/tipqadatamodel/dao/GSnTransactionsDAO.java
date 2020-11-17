// LINT_TAG 311F318B53EFDF7473FF0B491E1E2EABCDF3B4C1C1F3F20CBCE243DE7251D681
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSnTransactions;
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

    public GSnTransactions getGSnTransactionFromStg(StgSnTransactions stgSnTransactions) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSnTransactions.class);
        cr.add(Restrictions.eq("partNumber",stgSnTransactions.getPartNumber()));
        cr.add(Restrictions.eq("businessUnit", stgSnTransactions.getBusinessUnit()));

        if(stgSnTransactions.getWarehouse() != null) {
            cr.add(Restrictions.eq("warehouse", stgSnTransactions.getWarehouse()));
        }  else {
            cr.add(Restrictions.isNull("warehouse"));
        }

        if(stgSnTransactions.getSubinventory() != null) {
            cr.add(Restrictions.eq("subinventory", stgSnTransactions.getSubinventory()));
        } else {
            cr.add(Restrictions.isNull("subinventory"));
        }

        if(stgSnTransactions.getPartRevision() != null) {
            cr.add(Restrictions.eq("partRevision", stgSnTransactions.getPartRevision()));
        } else {
            cr.add(Restrictions.isNull("partRevision"));
        }

        if(stgSnTransactions.getProjectId() != null) {
            cr.add(Restrictions.eq("projectId", stgSnTransactions.getProjectId()));
        } else {
            cr.add(Restrictions.isNull("projectId"));
        }

        if(stgSnTransactions.getTaskId() != null) {
            cr.add(Restrictions.eq("taskId", stgSnTransactions.getTaskId()));
        } else {
            cr.add(Restrictions.isNull("taskId"));
        }

        if(stgSnTransactions.getLocatorId() != null) {
            cr.add(Restrictions.eq("locatorId", stgSnTransactions.getLocatorId()));
        } else {
            cr.add(Restrictions.isNull("locatorId"));
        }

        if(stgSnTransactions.getLotNumber() != null) {
            cr.add(Restrictions.eq("lotNumber", stgSnTransactions.getLotNumber()));
        } else {
            cr.add(Restrictions.isNull("lotNumber"));
        }

        if(stgSnTransactions.getPlanningGroup() != null) {
            cr.add(Restrictions.eq("planningGroup", stgSnTransactions.getPlanningGroup()));
        } else {
            cr.add(Restrictions.isNull("planningGroup"));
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
