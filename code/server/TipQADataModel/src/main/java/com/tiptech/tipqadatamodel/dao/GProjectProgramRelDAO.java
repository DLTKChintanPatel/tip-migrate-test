// LINT_TAG 2F075BB6A600C1BC77295523C5C9BD60EB07C836C8F62376F647E8158ADAF795
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GProjectProgramRel;
import com.tiptech.tipqadatamodel.dto.GProjectProgramRelRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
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
@Repository(value = "GProjectProgramRelDAO")
@Transactional
public class GProjectProgramRelDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

   public List <GProjectProgramRel> getProgramToNotificationRelation(List<String> businessUnits, GProjectProgramRelRequestDTO req){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

         if(! StringHelper.isNullorEmpty(req.getProject())){
            if(req.getProject().contains("%") || req.getProject().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "project", req.getProject()));
                 }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "project", req.getProject()));
            }
        }

         if(!StringHelper.isNullorEmpty(req.getProgramCode())){
            if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "programCode", req.getProgramCode()));
                 }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "programCode", req.getProgramCode()));
            }
        }

         //validation of the date

         if(!StringHelper.isNullorEmpty(req.getWhoModified())){
            if(req.getWhoModified().contains("%") || req.getWhoModified().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "whoModified", req.getWhoModified()));
                 }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "whoModified", req.getWhoModified()));
            }
        }


          if(!StringHelper.isNullorEmpty(req.getWhoModified())){
            if(req.getWhoModified().contains("%") || req.getWhoModified().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "whoModified", req.getWhoModified()));
                 }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "whoModified", req.getWhoModified()));
            }
        }

         conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

          if(!StringHelper.isNullorEmpty(req.getOrigBusinessUnit())){
            if(req.getOrigBusinessUnit().contains("%") || req.getOrigBusinessUnit().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "origBusinessUnit", req.getOrigBusinessUnit()));
                 }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "origBusinessUnit", req.getOrigBusinessUnit()));
            }
        }

       List list = queryList(GProjectProgramRel.class, conditions, session);

        return list;

    }
    public GProjectProgramRel getProgramToNotificationRelation ( String origBusinessUnit, List<String> businessUnits)
    {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.LIKE, "origBusinessUnit", origBusinessUnit));
        GProjectProgramRel gprojectProgram = querySingle(session, GProjectProgramRel.class, conditions);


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
           session.close();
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

