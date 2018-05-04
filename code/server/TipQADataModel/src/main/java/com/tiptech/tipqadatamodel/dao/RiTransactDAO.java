/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "RiTransactDAO")
@Transactional
public class RiTransactDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(RiTransactDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public RiTransact getRiTransactByReceiverAndSerialNum(String businessUnit, String receiverNum, String serialNumber){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(RiTransact.class);
      cr.add(Restrictions.eq("businessUnit", businessUnit));
      cr.add(Restrictions.eq("beginningSn", serialNumber));
      cr.add(Restrictions.eq("receiverNum", receiverNum));
      cr.add(Restrictions.eq("RStatus", "A"));
      RiTransact riTransact = (RiTransact) cr.uniqueResult();
      return riTransact;        
    }
    
    public List<RiTransact> getRiTransactByReceiver(String businessUnit, String receiverNum){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(RiTransact.class);
      cr.add(Restrictions.eq("businessUnit", businessUnit));
      cr.add(Restrictions.eq("receiverNum", receiverNum));
      cr.add(Restrictions.eq("RStatus", "A"));
      List<RiTransact> riTransactList = (List<RiTransact>) cr.list();
      return riTransactList;        
    }
}
