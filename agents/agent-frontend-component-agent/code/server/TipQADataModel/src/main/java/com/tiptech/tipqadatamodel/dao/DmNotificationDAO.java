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

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import static org.springframework.beans.BeanUtils.copyProperties;
import org.hibernate.query.NativeQuery;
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
       List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
       conditions.add(new QueryCondition(ConditionType.IN, "dmsn", dmsn));
       return queryList(DmNotifications.class, conditions);
   }
   
   public List<DmNotificationsHist> getDmNotificationHistList(List<String> businessUnits, String approvalGroup, long dmsn, String docRev) {
       List<QueryCondition> conditions = new ArrayList<>();
       List<OrderCondition> orders = new ArrayList<>();

       conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
       conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
       conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
       conditions.add(new QueryCondition(ConditionType.EQ, "docRev", docRev));
       orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

       return queryList(DmNotificationsHist.class, conditions, orders);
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

    public DmNotifications getDmNotifications(long dmsn,String approvalGroup, List<String> businessUnits, String docRev) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        if (!StringHelper.isNullorEmpty(approvalGroup)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "docRev", docRev));

        return querySingle(DmNotifications.class, conditions);
    }
    
    public DmNotifications getDmNotifications(String businessUnit,long dmNotificationsPk) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmNotificationsPk", dmNotificationsPk));

        return querySingle(DmNotifications.class, conditions);
    }

    public Boolean deleteDmNotifications(long dmsn,String approvalGroup,String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_NOTIFICATIONS \n"
                + "WHERE   DMSN =:DMSN AND  APPROVAL_GROUP = :APPROVALGROUP AND BUSINESS_UNIT=:BUSINESSUNIT");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("DMSN", dmsn);
        query.setParameter("APPROVALGROUP", approvalGroup);
        query.setParameter("BUSINESSUNIT", businessUnit);
        query.executeUpdate();
        return true;
    }

    public Boolean deleteDmNotificationsWithSupplierCustomer(long dmsn,String approvalGroup,String businessUnit, String supplier, String customer, String docRev) {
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
        sb.append(" AND DOC_REV = :DOCREV");

        NativeQuery query = session.createNativeQuery(sb.toString());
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
        query.setParameter("DOCREV", docRev);

        query.setParameter("BUSINESSUNIT", businessUnit);
        query.executeUpdate();
        return true;
    }

//    public DmNotifications getExistingDmNotifications(long dmsn ,String approvalGroup, List<String> businessUnits, String supplierNumber, String customerNumber, String docRev) {
//        List<QueryCondition> conditions = new ArrayList<>();
//
//        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
//        if (!StringHelper.isNullorEmpty(approvalGroup)) {
//            conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
//        }
//        if(!StringHelper.isNullorEmpty(supplierNumber)){
//            conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplierNumber));
//        }
//        if(!StringHelper.isNullorEmpty(customerNumber)){
//            conditions.add(new QueryCondition(ConditionType.EQ, "customer", customerNumber));
//        }
//        if(!StringHelper.isNullorEmpty(docRev)){
//            conditions.add(new QueryCondition(ConditionType.EQ, "docRev", docRev));
//        }
//        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
//
//        return querySingle(DmNotifications.class, conditions);
//    }

    public DmNotifications getExistingDmNotifications(long dmsn, String approvalGroup, List<String> businessUnits, String supplierNumber, String siteCode, String customerNumber, String docRev) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        if (!StringHelper.isNullorEmpty(approvalGroup)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        }
        if(!StringHelper.isNullorEmpty(supplierNumber)){
            conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplierNumber));
        }
        if(!StringHelper.isNullorEmpty(customerNumber)){
            conditions.add(new QueryCondition(ConditionType.EQ, "customer", customerNumber));
        }
        if(!StringHelper.isNullorEmpty(siteCode)){
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        }
        if(!StringHelper.isNullorEmpty(docRev)){
            conditions.add(new QueryCondition(ConditionType.EQ, "docRev", docRev));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        List<DmNotifications> results = queryList(DmNotifications.class, conditions);

        if (results != null && !results.isEmpty()) {
            return results.get(0);
        }
        return null;
    }

}
