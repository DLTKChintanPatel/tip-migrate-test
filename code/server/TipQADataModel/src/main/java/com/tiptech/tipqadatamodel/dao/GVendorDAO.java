/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GVendorDAO")
@Transactional
public class GVendorDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public boolean isSupplierTypeUsed(String supplierType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("VType", supplierType));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GVendor> supplierTypes = cr.list();
        return supplierTypes.size() > 0;
    }
    
    public boolean isSupplierStatusUsed(String supplierType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("supplierStatus", supplierType));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GVendor> supplierTypes = cr.list();
        return supplierTypes.size() > 0;
    }
    
    public boolean isSupplierCategoryUsed(String supplierCategory, String businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("srCategory", supplierCategory));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnitList));
        List<GVendor> supplierTypes = cr.list();
        return supplierTypes.size() > 0;
    }
    
    public List<GVendor> getAllSupplierByCategory(String supplierCategory, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("srCategory", supplierCategory));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<GVendor> suppliers = cr.list();
        return suppliers;
    }
    
    public GVendor getGVendor(String supplier, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("RStatus", "A"));
        GVendor vendor = (GVendor) cr.uniqueResult();
        return vendor;
    }
    
    public List<String> getSubtierSuppliers(String primarySupplier, String siteCode, String businessUnit){
        List<String> subtierSuppliers = new ArrayList<>();
        StringBuilder sb = new StringBuilder(2000);
        sb.append("select gv.V_NUMBER from G_VENDOR gv, G_VENDOR_SUBTIERS sub, G_VENDOR_SITES sites \n" +
                    "  where sites.BUSINESS_UNIT = :businessUnit and \n" +
                    "  sites.V_NUMBER = :primarySupplier and \n" +
                    "  sites.SITE_CODE = :siteCode and \n" +
                    "  sites.G_VENDOR_SITES_PK = sub.G_VENDOR_SITES_PK and\n" +
                    "  sub.G_VENDOR_PK = gv.G_VENDOR_PK");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("primarySupplier", primarySupplier);
        query.setParameter("siteCode", siteCode);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> gVendorSites = query.list();   
        for (Object obj : gVendorSites) {
            subtierSuppliers.add((String) obj);
        }
        return subtierSuppliers;
    }

        public Boolean updateSmRecord(GVendor smRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(smRecord); 
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }

}
