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
        sql.append("SELECT GDMV.G_DM_VENDOR_REL_PK,GDMV.DMSN,GDMV.SUPPLIER,GDMV.SITE_CODE ,GDMV.BUSINESS_UNIT,GDMV.WHO_MODIFIED,GDMV.DATE_MODIFIED,GDMV.DMSN_BUSINESS_UNIT,GV.VName,GV.SR_CATEGORY,GV.V_TYPE  FROM G_DM_VENDOR_REL GDMV,G_VENDOR GV WHERE GDMV.SUPPLIER=GV.VNumber AND GDMV.DMSN=:DMSN AND GDMV.DMSN_BUSINESS_UNIT=:DMSN_BUSINESS_UNIT ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        List<GDmVendorRelationRequestDTO> result = new ArrayList<>();
        query.setParameter("DMSN", dmsn);
        query.setParameter("DMSN_BUSINESS_UNIT", businessUnit);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            GDmVendorRelationRequestDTO record = new GDmVendorRelationRequestDTO(element);
            result.add(record);
        }
        return result;
    }
}
