/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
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
    
    public boolean isRIHasDestroyedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("beginningSn", serialNumber));
        cr.add(Restrictions.eq("action", "D"));
        if("P".equals(snUniqueOrSnPn)){
          cr.add(Restrictions.eq("partNumber", partNumber));
        }
        cr.add(Restrictions.eq("RStatus", "A"));
        List<RiTransact> riTransactList = (List<RiTransact>) cr.list();
        return (riTransactList.size() > 0);  
    }
    
    public boolean isRIHasScrappedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("beginningSn", serialNumber));
        cr.add(Restrictions.eq("action", "S"));
        if("P".equals(snUniqueOrSnPn)){
          cr.add(Restrictions.eq("partNumber", partNumber));
        }
        cr.add(Restrictions.eq("RStatus", "A"));
        List<RiTransact> riTransactList = (List<RiTransact>) cr.list();
        return (riTransactList.size() > 0);  
    }
    
    public boolean isRIHasReturnedAndAcceptedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn){
        StringBuilder sb = new StringBuilder( 1048 );
        sb.append( "Select * from RI_TRANSACT WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n" +
                    " AND RI_TRANSACT.R_STATUS = 'A' \n" +
                    " AND RI_TRANSACT.BEGINNING_SN = :serialNumber \n" +
                    " AND RI_TRANSACT_SN IN \n" +
                        " (SELECT MAX(RI_TRANSACT_SN) \n" +
                        " FROM RI_TRANSACT\n" +
                        " WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n" +
                        " AND RI_TRANSACT.R_STATUS = 'A' \n" +
                        " AND RI_TRANSACT.BEGINNING_SN = :serialNumber) \n" );
        
        // Session session = sessionFactory.openSession();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( RiTransact.class );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "serialNumber", serialNumber );
        
        RiTransact result = (RiTransact) query.uniqueResult();
        if(isNull(result)){
            return true; // if we do not find anything, means serial number is valid
        }
        else{
            if(result.getAction().equals("A")){
                return true;
            }
            else{
                return false;
            }
        }
    }
}
