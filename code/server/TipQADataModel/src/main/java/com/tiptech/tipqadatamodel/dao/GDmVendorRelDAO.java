// LINT_TAG 30F8892B3D95C0FDF0EB912F72BCFB05BEAABA4F9ECAE3C7739AD3FDBAD6AB03
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelationRequestDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Query;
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
 * @author jmc
 */
@Repository(value = "GDmVendorRelDAO")
@Transactional
public class GDmVendorRelDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    NativeQueryService nativeQueryService;

    public GDmVendorRel getGDmVendorRel(long dmsn, String supplier, String siteCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDmVendorRel.class);
        cr.add(Restrictions.eq("dmsn", dmsn));
        cr.add(Restrictions.eq("supplier", supplier));
        cr.add(Restrictions.eq("siteCode", siteCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GDmVendorRel vendor = (GDmVendorRel) cr.uniqueResult();

        return vendor;
    }

    public Boolean deleteGDmVendorRel(GDmVendorRel gDmVendorRel) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(gDmVendorRel);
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

    public Boolean saveGDmVendorRel(GDmVendorRel smRecord, Session session) throws Exception {
        session.saveOrUpdate(smRecord);

        return true;
    }

    public Boolean saveGDmVendorRel(GDmVendorRel smRecord) throws Exception {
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

    public List<GDmVendorRelationRequestDTO> getGDmVendorRelList(String businessUnit, long dmsn) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT GDMV.G_DM_VENDOR_REL_PK,GDMV.DMSN,GDMV.SUPPLIER,GDMV.SITE_CODE ,GDMV.BUSINESS_UNIT,GDMV.WHO_MODIFIED,GDMV.DATE_MODIFIED,GDMV.DMSN_BUSINESS_UNIT,GV.V_NAME,GV.SR_CATEGORY,GV.V_TYPE  FROM G_DM_VENDOR_REL GDMV,G_VENDOR GV WHERE GDMV.SUPPLIER=GV.V_NUMBER AND GDMV.DMSN=:DMSN AND GDMV.DMSN_BUSINESS_UNIT=:DMSN_BUSINESS_UNIT ");
        Session session = sessionFactory.getCurrentSession();
        Query nativequerySQLQuery = session.createSQLQuery(sql.toString());
        List<GDmVendorRelationRequestDTO> result = new ArrayList<>();
        nativequerySQLQuery.setParameter("DMSN", dmsn);
        nativequerySQLQuery.setParameter("DMSN_BUSINESS_UNIT", businessUnit);
        List<Object[]> resultList = nativequerySQLQuery.list();
        for (Object[] element : resultList) {
            GDmVendorRelationRequestDTO record = new GDmVendorRelationRequestDTO(element);
            result.add(record);
        }
        return result;
    }

    public Boolean deleteGDmVendorsRel(GDmVendorRel req) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_DM_VENDOR_REL \n"
                + "WHERE SUPPLIER = :SUPPLIER AND SITE_CODE = :SITE_CODE AND BUSINESS_UNIT = :BUSINESS_UNIT  AND DMSN = :DMSN ");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("SUPPLIER", req.getSupplier());
        query.setParameter("SITE_CODE", req.getSiteCode());
        query.setParameter("BUSINESS_UNIT", req.getBusinessUnit());
        query.setParameter("DMSN", req.getDmsn());
        query.executeUpdate();
        return true;
    }

    // This method is for testing Custom querys filtering 
    public List<GDmVendorRelationRequestDTO> getGDmCustomVendorRelList(String businessUnit, long dmsn) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT GDMV.G_DM_VENDOR_REL_PK,GDMV.DMSN,GDMV.SUPPLIER,GDMV.SITE_CODE ,GDMV.BUSINESS_UNIT,GDMV.WHO_MODIFIED,GDMV.DATE_MODIFIED,GDMV.DMSN_BUSINESS_UNIT,GV.V_NAME,GV.SR_CATEGORY,GV.V_TYPE  FROM G_DM_VENDOR_REL GDMV,G_VENDOR GV WHERE GDMV.SUPPLIER=GV.V_NUMBER AND GDMV.DMSN=:DMSN AND GDMV.DMSN_BUSINESS_UNIT=:DMSN_BUSINESS_UNIT ");

        Session session = sessionFactory.getCurrentSession();
        List<Object[]> resultList = new ArrayList<>();

        Query nativequerySQLQuery = session.createSQLQuery(sql.toString());
        List<GDmVendorRelationRequestDTO> result = new ArrayList<>();
        nativequerySQLQuery.setParameter("DMSN", dmsn);
        nativequerySQLQuery.setParameter("DMSN_BUSINESS_UNIT", businessUnit);

        resultList = nativequerySQLQuery.list();
        List<Object[]> finalResultList = new ArrayList<>();
        finalResultList = nativeQueryService.forCustomQuerysFilter(true, "HH", resultList); // Here static data we are giving for filtering
        if (finalResultList.size() > 0) { // This code is temp only And we can reduce this code
            resultList = finalResultList;
        }

        for (Object[] element : resultList) {
            GDmVendorRelationRequestDTO record = new GDmVendorRelationRequestDTO(element);
            result.add(record);
        }
        return result;
    }

    public List<GDmVendorRelationRequestDTO> getGDmCustomVendorRelList2(String businessUnit, long dmsn) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT GDMV.G_DM_VENDOR_REL_PK,GDMV.DMSN,GDMV.SUPPLIER,GDMV.SITE_CODE ,GDMV.BUSINESS_UNIT,GDMV.WHO_MODIFIED,GDMV.DATE_MODIFIED,GDMV.DMSN_BUSINESS_UNIT,GV.V_NAME,GV.SR_CATEGORY,GV.V_TYPE  FROM G_DM_VENDOR_REL GDMV,G_VENDOR GV WHERE GDMV.SUPPLIER=GV.V_NUMBER AND GDMV.DMSN=:DMSN AND GDMV.BUSINESS_UNIT=:DMSN_BUSINESS_UNIT ");

        Session session = sessionFactory.getCurrentSession();
        //List<Object[]> resultList = new ArrayList<>();

        Query nativequerySQLQuery = session.createSQLQuery(sql.toString());
        List<GDmVendorRelationRequestDTO> result = new ArrayList<>();
        nativequerySQLQuery.setParameter("DMSN", dmsn);
        nativequerySQLQuery.setParameter("DMSN_BUSINESS_UNIT", businessUnit);

        List<Object[]> resultList = nativequerySQLQuery.list();
        
        //**
        //  filtering elements with site code (HH) in the list
        //  we know that site code is at index 3 in this list
        //
        nativeQueryService.forCustomQuerysFilter(true, "HH", resultList, 3); // Here static data we are giving for filtering
        
        for (Object[] element : resultList) {
            GDmVendorRelationRequestDTO record = new GDmVendorRelationRequestDTO(element);
            result.add(record);
        }

        return result;
    }
    
}
