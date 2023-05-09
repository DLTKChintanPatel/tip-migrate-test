// LINT_TAG F239D4119C78653A3AB7FCF558AE249E482CB1F3ED4E5C31836E1AC5E133FC68
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Anand
 */

@Repository(value = "CaLinkedDocumentsDAO")
@Transactional
public class CaLinkedDocumentsDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<CaLinkedDocuments> getCaDocuments (String businessUnit, Long casn){
        /*Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaLinkedDocuments.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("casn", casn));
        List<CaLinkedDocuments> CaDocuments = ca.list();   
        return CaDocuments;*/
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "casn", casn));
        return queryList(CaLinkedDocuments.class, conditions);
    }
      
    public CaLinkedDocuments getCaLinkedDocument(long casn, String modLinkFrom, long modLinkSn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ, "modLinkFrom", modLinkFrom));
        conditions.add(new QueryCondition(ConditionType.EQ, "modLinkSn", modLinkSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(CaLinkedDocuments.class, conditions);
    }
}
