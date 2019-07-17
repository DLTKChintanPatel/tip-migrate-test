// LINT_TAG DB58752B8D7BD347627CF97F31AF19C6AF5B2C7B694346C577513621B2FA9390
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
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
 * @author Anand
 */
@Repository(value = "RiPoLineItemClauseDAO")
@Transactional
public class RiPoLineItemClauseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<RiPoLineItemClause> getClauseCodes(String businessUnit,String poNumber,long poLine, long releaseNum){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(RiPoLineItemClause.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("poNumber", poNumber));
       cr.add(Restrictions.eq("poLine", poLine));
       cr.add(Restrictions.eq("releaseNum", releaseNum));
       List<RiPoLineItemClause> clauseCodeList =  cr.list();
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
