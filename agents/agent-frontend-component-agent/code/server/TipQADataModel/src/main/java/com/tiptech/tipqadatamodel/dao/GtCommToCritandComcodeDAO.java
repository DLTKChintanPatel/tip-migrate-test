// LINT_TAG 33E4090A27074BF1B56BDE70920C37A76E8F89BD7E0E760A250D5CDCAF963F02
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtCommToCrit;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5596
 */

@Repository(value = "GtCommToCritandComcodeDAO")
@Transactional
public class GtCommToCritandComcodeDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateCommonRelation(GtCommToCrit gtCommToCrit, boolean isNewRecord)throws Exception{
        
        Transaction tx = null;
        
        Session session=sessionFactory.openSession();
        try{
            tx=session.beginTransaction();
            tx.setTimeout(1000);
            if(isNewRecord){
                session.save(gtCommToCrit);
            }else{
                session.update(gtCommToCrit);
            }
            
            tx.commit();
            session.close();
        }catch(Exception e){
            if(tx !=null){
                
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
    }
    
}
