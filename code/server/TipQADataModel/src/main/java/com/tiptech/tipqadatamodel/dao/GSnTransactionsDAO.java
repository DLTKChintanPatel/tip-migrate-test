// LINT_TAG A3EE98857E4F1FDE3266E8B4F01D03A87CDB6CC4B67DA3AAD06DB9F06CD4D138
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;

@Repository(value = "GSnTransactionsDAO")
public class GSnTransactionsDAO {

//    public GSnTransactions getGSnTransaction() {
//
//    }

    public Boolean saveGSnTransaction(GSnTransactions gSnTransactions, Boolean isNewRecord, Session session) {
        Boolean response = false;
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
            throw e;
        }
        return response;
    }

}
