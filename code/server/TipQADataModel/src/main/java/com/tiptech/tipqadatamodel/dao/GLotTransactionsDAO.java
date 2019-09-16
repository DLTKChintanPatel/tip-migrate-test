// LINT_TAG 862E2D45C2416B7E88C20EECDD5A68F171B2BC5F819427D23746FA07F00E82E6
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;


@Repository(value = "GLotTransactionsDAO")
public class GLotTransactionsDAO {

    //    public GSnTransactions getGSnTransaction() {
//
//    }

    public Boolean saveGLotTransaction(GLotTransactions gLotTransactions, Boolean isNewRecord, Session session) {
        Boolean response = false;
        Transaction tx = null;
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
            throw e;
        }
        return response;
    }

}
