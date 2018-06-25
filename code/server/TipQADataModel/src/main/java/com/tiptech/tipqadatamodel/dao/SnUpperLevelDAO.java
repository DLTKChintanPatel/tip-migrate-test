/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "SnUpperLevelDAO" )
@Transactional
public class SnUpperLevelDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public boolean saveOrUpdateSnUpperLevel(SnUpperLevel snUpperLevel) {
        Transaction tx = null;
        ZNextId zNextIdSnUpperLevel = null;
        if(snUpperLevel.getUlsn() == 0){
            zNextIdSnUpperLevel = getNext("SN_UPPER_LEVEL", snUpperLevel.getBusinessUnit(), "ULSN");
            snUpperLevel.setUlsn(zNextIdSnUpperLevel.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(snUpperLevel);
           tx.commit();
           session.close();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }
}
