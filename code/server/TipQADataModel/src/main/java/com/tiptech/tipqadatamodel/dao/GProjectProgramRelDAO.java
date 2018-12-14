/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GProjectProgramRel;
import com.tiptech.tipqadatamodel.dto.GProjectProgramRelRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
@Repository(value = "GProjectProgramRelDAO")
@Transactional
public class GProjectProgramRelDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
   public List <GProjectProgramRel> getProgramToNotificationRelation(List<String> businessUnits, GProjectProgramRelRequestDTO req){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProjectProgramRel.class);
         
         if(! StringHelper.isNullorEmpty(req.getProject())){
            if(req.getProject().contains("%") || req.getProject().contains("_")){
                cr.add(Restrictions.like("project", req.getProject()));
                 }
            else{
                cr.add(Restrictions.eq("project", req.getProject()));
            }
        }
        
         if(!StringHelper.isNullorEmpty(req.getProgramCode())){
            if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")){
                cr.add(Restrictions.like("programCode", req.getProgramCode()));
                 }
            else{
                cr.add(Restrictions.eq("programCode", req.getProgramCode()));
            }
        }
        
         //validation of the date 
         
         if(!StringHelper.isNullorEmpty(req.getWhoModified())){
            if(req.getWhoModified().contains("%") || req.getWhoModified().contains("_")){
                cr.add(Restrictions.like("whoModified", req.getWhoModified()));
                 }
            else{
                cr.add(Restrictions.eq("whoModified", req.getWhoModified()));
            }
        }
         
         
          if(!StringHelper.isNullorEmpty(req.getWhoModified())){
            if(req.getWhoModified().contains("%") || req.getWhoModified().contains("_")){
                cr.add(Restrictions.like("whoModified", req.getWhoModified()));
                 }
            else{
                cr.add(Restrictions.eq("whoModified", req.getWhoModified()));
            }
        }
          
          if(!StringHelper.isNullorEmpty(req.getBusinessUnit())){
            if(req.getBusinessUnit().contains("%") || req.getBusinessUnit().contains("_")){
                cr.add(Restrictions.like("businessUnit", req.getBusinessUnit()));
                 }
            else{
                cr.add(Restrictions.eq("businessUnit", req.getBusinessUnit()));
            }
        }
          
          if(!StringHelper.isNullorEmpty(req.getOrigBusinessUnit())){
            if(req.getOrigBusinessUnit().contains("%") || req.getOrigBusinessUnit().contains("_")){
                cr.add(Restrictions.like("origBusinessUnit", req.getOrigBusinessUnit()));
                 }
            else{
                cr.add(Restrictions.eq("origBusinessUnit", req.getOrigBusinessUnit()));
            }
        }
          
       List list = cr.list();
       
        return list;
        
    }
    public GProjectProgramRel getProgramToNotificationRelation ( String origBusinessUnit, List<String> businessUnits) 
    {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProjectProgramRel.class);
        
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.like("origBusinessUnit", origBusinessUnit));
        GProjectProgramRel gprojectProgram = (GProjectProgramRel) cr.uniqueResult();
        

        return gprojectProgram;
        
    }
    
       public void saveOrUpdate(GProjectProgramRel gprojectProgram, boolean  isNewRecord)throws Exception{
       Transaction transaction = null;
       Session session = sessionFactory.openSession();
       try{
           transaction = session.beginTransaction();
           transaction.setTimeout(1000);
           
           if(isNewRecord==true){
               session.save(gprojectProgram);
           }
           else {
               session.update(gprojectProgram);
           }
         transaction.commit();
       }
       catch (Exception e) {
            if (transaction!= null) {
                transaction.rollback();
            }
            session.close();
            throw e;
   }
   }
}
            
