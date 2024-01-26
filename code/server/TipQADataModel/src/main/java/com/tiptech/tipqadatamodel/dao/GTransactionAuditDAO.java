/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTransactionAudit;
import java.sql.SQLException;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GTransactionAuditDAO")
@Transactional
public class
GTransactionAuditDAO extends BaseDAO{
    
    public Boolean insertIntoGTransactionAudit(GTransactionAudit req) throws SQLException{
       Boolean isSuccess = false;
       req.setTransactionDate(dateUtils.getCurrentUTCDate());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(req);
            tx.commit();
            session.close();
            isSuccess = true;
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            session.close();
            throw e;
        }
       
       return isSuccess;
    }
    
    
}
