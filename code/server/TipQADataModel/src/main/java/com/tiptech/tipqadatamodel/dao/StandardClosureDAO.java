// LINT_TAG 87C98A0B50EAFA0EEC921FF5DCB9691293B09C1C6863C4DA50B9B031F59267B9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GStandardClosure;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;

import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StandardClosureDAO")
@Transactional
public class StandardClosureDAO extends BaseDAO{

    public List<GStandardClosure> getStandardClosureFromDb(List<String> buList) throws Exception{
        if (buList == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardClosure.class);
        cr.add(Restrictions.in("businessUnit", buList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GStandardClosure> gStandardClosureList = cr.list();  
        return gStandardClosureList;
    }
    
    public GStandardClosure getStandardClosure(String businessUnit, Long uniquesn) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardClosure.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("uniquesn", uniquesn));
        cr.add(Restrictions.eq("RStatus", "A"));
        GStandardClosure gStandardClosureList = (GStandardClosure) cr.uniqueResult();  
        return gStandardClosureList;
    }
    
    public GStandardClosure getStandardClosure(List<String> businessUnit, String shortDesc) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardClosure.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.ilike("shortDesc", shortDesc));
        GStandardClosure gStandardClosureList = (GStandardClosure) cr.uniqueResult();  
        return gStandardClosureList;
    }
    
    public List<GStandardClosure> getStandardClosureList(List<String> buList, String RStatus, String shortDesc) throws Exception{
        if (buList == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardClosure.class);
        cr.add(Restrictions.in("businessUnit", buList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(shortDesc)){
            if(shortDesc.contains("%") || shortDesc.contains("_")){
                cr.add(Restrictions.like("shortDesc", shortDesc));
            }else{
                cr.add(Restrictions.eq("shortDesc", shortDesc));
            }
        }
        List<GStandardClosure> gStandardClosureList = cr.list();  
        return gStandardClosureList;
    }
    
    public Long updateSaveStandardClosure(GStandardClosure standardClosure, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        long uniquesn = 0;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                ZNextId zNextId = null;
                zNextId = getNext("G_STANDARD_CLOSURE", standardClosure.getBusinessUnit(), "UNIQUESN");
                standardClosure.setUniquesn(zNextId.getNextId());
                uniquesn = zNextId.getNextId();
                standardClosure.setRStatus("A");
                session.save(standardClosure);
            }
            else{
                uniquesn = standardClosure.getUniquesn();
                session.update(standardClosure);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return uniquesn;
    }
}
