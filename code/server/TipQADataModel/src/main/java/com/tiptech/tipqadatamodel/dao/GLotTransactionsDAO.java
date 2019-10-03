// LINT_TAG D750010112CB827A7F32EEADE6EF98F7129817B5BC8221AD07CAD1FE7F3FC8FF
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
        cr.add(Restrictions.eq("lotNumber",stgLotTransactions.getLotNumber()));
        cr.add(Restrictions.eq("warehouse",stgLotTransactions.getWarehouse()));
        cr.add(Restrictions.eq("partNumber",stgLotTransactions.getPartNumber()));
        cr.add(Restrictions.eq("subinventory",stgLotTransactions.getSubinventory()));
        cr.add(Restrictions.eq("row",stgLotTransactions.getRow()));
        cr.add(Restrictions.eq("rack",stgLotTransactions.getRack()));
        cr.add(Restrictions.eq("bin",stgLotTransactions.getBin()));
        cr.add(Restrictions.or( Restrictions.eq("projectId",stgLotTransactions.getProjectId()),
                Restrictions.eq("taskId",stgLotTransactions.getTaskId())));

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
