// LINT_TAG DA89A3163214155D63D6B9F10095620754D88889DACDC489B64D8A44A63D3649
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import com.tiptech.tipqadatamodel.domain.StgSnTransactions;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
        cr.add(Restrictions.eq("warehouse",stgSnTransactions.getWarehouse()));
        cr.add(Restrictions.eq("partNumber",stgSnTransactions.getPartNumber()));
        cr.add(Restrictions.eq("partRevision",stgSnTransactions.getPartRevision()));
        cr.add(Restrictions.eq("subinventory",stgSnTransactions.getSubinventory()));
        cr.add(Restrictions.eq("locatorId",stgSnTransactions.getLocatorId()));
        cr.add(Restrictions.eq("projectId",stgSnTransactions.getProjectId()));
        cr.add(Restrictions.eq("taskId",stgSnTransactions.getTaskId()));
        cr.add(Restrictions.eq("lotNumber",stgSnTransactions.getLotNumber()));
        cr.add(Restrictions.eq("planningGroup",stgSnTransactions.getPlanningGroup()));
        cr.add(Restrictions.eq("businessUnit", stgSnTransactions.getBusinessUnit()));
        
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
