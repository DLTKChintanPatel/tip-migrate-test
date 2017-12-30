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
@Transactional
public class RiPoLineItemDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
      public RiPoLineItem getSiRecordsForPO(String businessUnit,String supplier,String poNumber,long poLine, String PoLineNumSi,long releaseNum){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(RiPoLineItem.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("supplier", supplier));
       cr.add(Restrictions.eq("poNumber", poNumber));
       cr.add(Restrictions.eq("releaseNum", releaseNum));
       if("T".equals(PoLineNumSi)){
       cr.add(Restrictions.eq("poLine", poLine));
       }
       RiPoLineItem siRecords = (RiPoLineItem) cr.uniqueResult();
       return siRecords;
    }
    
}
