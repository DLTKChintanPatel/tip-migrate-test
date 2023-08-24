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

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.Transaction;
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GStandardClosure> gStandardClosureList = queryList(GStandardClosure.class, conditions, session);
        return gStandardClosureList;
    }
    
    public GStandardClosure getStandardClosure(String businessUnit, Long uniquesn) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "uniquesn", uniquesn));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GStandardClosure gStandardClosureList = querySingle(session, GStandardClosure.class, conditions);
        return gStandardClosureList;
    }
    
    public GStandardClosure getStandardClosure(List<String> businessUnit, String shortDesc) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.ILIKE, "shortDesc", shortDesc));
        GStandardClosure gStandardClosureList = querySingle(session, GStandardClosure.class, conditions);
        return gStandardClosureList;
    }
    
    public List<GStandardClosure> getStandardClosureList(List<String> buList, String RStatus, String shortDesc) throws Exception{
        if (buList == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(shortDesc)){
            if(shortDesc.contains("%") || shortDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "shortDesc", shortDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "shortDesc", shortDesc));
            }
        }
        List<GStandardClosure> gStandardClosureList = queryList(GStandardClosure.class, conditions, session);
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
