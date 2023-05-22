// LINT_TAG ABEBDAD05079B45B840F31F2FFADF1838E2D9CBC69B7E62996BE749D8E49E605
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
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
 * @author Anand
 */
@Repository(value = "RiPoLineItemClauseDAO")
@Transactional
public class RiPoLineItemClauseDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<RiPoLineItemClause> getClauseCodes(String businessUnit,String poNumber,long poLine, long releaseNum){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum));

        List<RiPoLineItemClause> clauseCodeList =  queryList(RiPoLineItemClause.class, conditions, session);
        return clauseCodeList;
    }

    public Boolean updateSavePoLineItemClause(RiPoLineItemClause riPoLineItemClause, Boolean isNewRecord ) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNewRecord) {
                session.save(riPoLineItemClause);
            } else  {
                session.update(riPoLineItemClause);
            }
            tx.commit();
            session.close();
            response = true;
        }
        catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return  response;
    }
    
}
