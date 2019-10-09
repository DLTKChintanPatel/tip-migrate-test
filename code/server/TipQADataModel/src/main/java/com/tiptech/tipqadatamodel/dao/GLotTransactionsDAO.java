// LINT_TAG AF4C7E9DFA155824AA0BDCF062FD7C1A333FD38534D37AC14C35CF3826074A1
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;


@Repository(value = "GLotTransactionsDAO")
@Transactional
public class GLotTransactionsDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public GLotTransactions getGLotTransactionFromStg(StgLotTransactions stgLotTransactions) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GLotTransactions.class);
        if(stgLotTransactions.getLotNumber() != null) {
            cr.add(Restrictions.eq("lotNumber", stgLotTransactions.getLotNumber()));
        }
        else {
            cr.add(Restrictions.isNull("lotNumber"));
        }
        if(stgLotTransactions.getWarehouse() != null) {
            cr.add(Restrictions.eq("warehouse", stgLotTransactions.getWarehouse()));
        }
        else {
            cr.add(Restrictions.isNull("warehouse"));
        }
        cr.add(Restrictions.eq("partNumber",stgLotTransactions.getPartNumber()));
        if(stgLotTransactions.getSubinventory() != null) {
            cr.add(Restrictions.eq("subinventory", stgLotTransactions.getSubinventory()));
        }
        else {
            cr.add(Restrictions.isNull("subinventory"));
        }
        if(stgLotTransactions.getRow() != null) {
            cr.add(Restrictions.eq("row", stgLotTransactions.getRow()));
        }
        else {
            cr.add(Restrictions.isNull("row"));
        }
        if(stgLotTransactions.getRack() != null) {
            cr.add(Restrictions.eq("rack", stgLotTransactions.getRack()));
        }  else {
            cr.add(Restrictions.isNull("rack"));
        }
        if(stgLotTransactions.getBin() != null) {
            cr.add(Restrictions.eq("bin", stgLotTransactions.getBin()));
        }  else {
            cr.add(Restrictions.isNull("bin"));
        }

        if(stgLotTransactions.getProjectId() != null && stgLotTransactions.getTaskId() != null) {
            cr.add(Restrictions.or(Restrictions.eq("projectId", stgLotTransactions.getProjectId()),
                    Restrictions.eq("taskId", stgLotTransactions.getTaskId())));
        }
        else if(stgLotTransactions.getProjectId() == null && stgLotTransactions.getTaskId() == null) {
            cr.add(Restrictions.or(Restrictions.isNull("projectId"),
                    Restrictions.isNull("taskId")));
        }
        else if(stgLotTransactions.getProjectId() == null) {
            cr.add(Restrictions.or(Restrictions.isNull("projectId"),
                    Restrictions.eq("taskId", stgLotTransactions.getTaskId())));
        }
        else {
            cr.add(Restrictions.or(Restrictions.eq("projectId", stgLotTransactions.getProjectId()),
                    Restrictions.isNull("taskId")));
        }

        GLotTransactions gLotTransactions =  (GLotTransactions) cr.uniqueResult();
        if(gLotTransactions == null) {
            gLotTransactions = new GLotTransactions();
            gLotTransactions.setrStatus("A");
        }
        return  gLotTransactions;
    }

    public Boolean saveGLotTransaction(GLotTransactions gLotTransactions, Boolean isNewRecord) {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                session.save(gLotTransactions);
            } else {
                session.update(gLotTransactions);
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
