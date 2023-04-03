// LINT_TAG ED36CB30265EF5EDC4983E5E235BBF642FAF5C0EE1A83BD2EDA961560F161A4E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.DMDocumentDAO.logger;
import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.domain.DmNotificationsHist;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import static org.springframework.beans.BeanUtils.copyProperties;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Pankaj
 */
@Repository(value="DmNotificationDAO")
@Transactional
public class DmNotificationDAO extends BaseDAO{
    
   @Autowired
   private SessionFactory sessionFactory;
   
   public List<DmNotifications> getDmNotifications(List<String> businessUnits, long dmsn){
       
       Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmNotifications.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.in("dmsn", dmsn));
       List<DmNotifications> list = cr.list();


        return list;
   }
   
   public List<DmNotificationsHist> getDmNotificationHistList(List<String> businessUnits, String approvalGroup, long dmsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmNotificationsHist.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("dmsn", dmsn));
        cr.add(Restrictions.eq("approvalGroup", approvalGroup));
        cr.addOrder(Order.desc("revision"));
        List<DmNotificationsHist> list = cr.list();
        return list;
   }
   
   
   public boolean saveOrUpdateDmNotifications(DmNotifications dmNotifications) throws Throwable {
        Transaction  tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(dmNotifications);
            
            //Persist Code for DmNotificationsHist
            
           
            DmNotificationsHist dmNotificationsHist = new DmNotificationsHist();           
            copyProperties(dmNotifications, dmNotificationsHist);
            session.save(dmNotificationsHist);
            
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public DmNotifications getDmNotifications(long dmsn,String approvalGroup, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmNotifications.class);
        ca.add(Restrictions.eq("dmsn", dmsn));
        if (!StringHelper.isNullorEmpty(approvalGroup)) {
            ca.add(Restrictions.eq("approvalGroup", approvalGroup));
        }
        ca.add(Restrictions.in("businessUnit", businessUnits));
        DmNotifications dmNotifications = (DmNotifications) ca.uniqueResult();
        return dmNotifications;
    }
    
    public DmNotifications getDmNotifications(String businessUnit,long dmNotificationsPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmNotifications.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("dmNotificationsPk", dmNotificationsPk));
        
        DmNotifications dmNotifications = (DmNotifications) ca.uniqueResult();
        return dmNotifications;
    }

    public Boolean deleteDmNotifications(long dmsn,String approvalGroup,String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_NOTIFICATIONS \n"
                + "WHERE   DMSN =:DMSN AND  APPROVAL_GROUP = :APPROVALGROUP AND BUSINESS_UNIT=:BUSINESSUNIT");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("DMSN", dmsn);
        query.setParameter("APPROVALGROUP", approvalGroup);
        query.setParameter("BUSINESSUNIT", businessUnit);
        query.executeUpdate();
        return true;
    }

    public Boolean deleteDmNotificationsWithSupplierCustomer(long dmsn,String approvalGroup,String businessUnit, String supplier, String customer) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_NOTIFICATIONS \n"
                + "WHERE   DMSN =:DMSN AND BUSINESS_UNIT=:BUSINESSUNIT");
        if(!StringHelper.isNullorEmpty(approvalGroup)){
            sb.append(" AND  APPROVAL_GROUP = :APPROVALGROUP");
        }
        if(!StringHelper.isNullorEmpty(supplier)){
            sb.append(" AND SUPPLIER_NUMBER = :SUPPLIER");
        }
        if(!StringHelper.isNullorEmpty(customer)){
            sb.append(" AND CUSTOMER_NUMBER = :CUSTOMER");
        }

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("DMSN", dmsn);
        if(!StringHelper.isNullorEmpty(approvalGroup)){
            query.setParameter("APPROVALGROUP", approvalGroup);
        }
        if(!StringHelper.isNullorEmpty(supplier)){
            query.setParameter("SUPPLIER", supplier);
        }
        if(!StringHelper.isNullorEmpty(customer)){
            query.setParameter("CUSTOMER", customer);
        }

        query.setParameter("BUSINESSUNIT", businessUnit);
        query.executeUpdate();
        return true;
    }

    public DmNotifications getExistingDmNotifications(long dmsn ,String approvalGroup, List<String> businessUnits, String supplierNumber, String customerNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmNotifications.class);
        ca.add(Restrictions.eq("dmsn", dmsn));
        if (!StringHelper.isNullorEmpty(approvalGroup)) {
            ca.add(Restrictions.eq("approvalGroup", approvalGroup));
        }
        if(!StringHelper.isNullorEmpty(supplierNumber)){
            ca.add(Restrictions.eq("supplier", supplierNumber));
        }
        if(!StringHelper.isNullorEmpty(customerNumber)){
            ca.add(Restrictions.eq("customer", customerNumber));
        }
        ca.add(Restrictions.in("businessUnit", businessUnits));
        DmNotifications dmNotifications = (DmNotifications) ca.uniqueResult();
        return dmNotifications;
    }

    public DmNotifications getExistingDmNotifications(long dmsn,String approvalGroup, List<String> businessUnits, String supplierNumber, String siteCode, String customerNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmNotifications.class);
        ca.add(Restrictions.eq("dmsn", dmsn));
        if (!StringHelper.isNullorEmpty(approvalGroup)) {
            ca.add(Restrictions.eq("approvalGroup", approvalGroup));
        }
        if(!StringHelper.isNullorEmpty(supplierNumber)){
            ca.add(Restrictions.eq("supplier", supplierNumber));
        }
        if(!StringHelper.isNullorEmpty(customerNumber)){
            ca.add(Restrictions.eq("customer", customerNumber));
        }
        if(!StringHelper.isNullorEmpty(siteCode)){
            ca.add(Restrictions.eq("siteCode", siteCode));
        }
        ca.add(Restrictions.in("businessUnit", businessUnits));
        DmNotifications dmNotifications = (DmNotifications) ca.uniqueResult();
        return dmNotifications;
    }

}
