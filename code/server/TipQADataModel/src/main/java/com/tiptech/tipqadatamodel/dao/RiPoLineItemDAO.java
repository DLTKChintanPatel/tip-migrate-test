// LINT_TAG 763E5AF0129175273823034D0AFFCCDFDDD55A0132E4E2BB792017D442605EA5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "RiPoLineItemDAO")
public class RiPoLineItemDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public RiPoLineItem getSiRecordsForPO(String businessUnit,String poNumber,long poLine, String PoLineNumSi,long releaseNum){
        Session session = sessionFactory.getCurrentSession();
       return getSiRecordsForPO(session, businessUnit, poNumber, poLine, PoLineNumSi, releaseNum);
    }
    
    public RiPoLineItem getSiRecordsForPO(Session session, String businessUnit,String poNumber,long poLine, String PoLineNumSi,long releaseNum){
       Criteria cr = session.createCriteria(RiPoLineItem.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("poNumber", poNumber));
       cr.add(Restrictions.eq("releaseNum", releaseNum));
       if("T".equals(PoLineNumSi)){
       cr.add(Restrictions.eq("poLine", poLine));
       }
       RiPoLineItem siRecords = (RiPoLineItem) cr.uniqueResult();
       return siRecords;
    }
    
}
