/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GProjectProgramRel;
import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.domain.GtCommToCrit;
import com.tiptech.tipqadatamodel.dto.GtCommToCritRequestListDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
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
     public GtCommToCrit getCommonRelation(String commRefNum,List<String> businessUnits){
        
        Session session=sessionFactory.getCurrentSession();
        Criteria cr=session.createCriteria(GtCommToCrit.class);
        
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        GtCommToCrit response=(GtCommToCrit)cr.uniqueResult();
        
        return response;
    }
    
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
