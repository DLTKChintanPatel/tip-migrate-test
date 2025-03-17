// LINT_TAG B5D782E2E0D16AC0E813FE831E18C3F2560BCA712CBC8A5D4AD9F1F872FB0E40
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GDmVendorRelHist;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelationRequestDTO;
import com.tiptech.tipqadatamodel.util.Pair;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.query.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author jmc
 */
@Repository(value = "GDmVendorRelDAO")
@Transactional
public class GDmVendorRelDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GDmVendorRelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    NativeQueryService nativeQueryService;

    public GDmVendorRel getGDmVendorRel(long dmsn, String supplier, String siteCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GDmVendorRel vendor = querySingle(session, GDmVendorRel.class, conditions);

        return vendor;
    }

    public Boolean deleteGDmVendorRel(GDmVendorRel gDmVendorRel, long supplierRevision, String revisedBy, Date dateRevised) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GDmVendorRelHist gDmVendorRelHist = makeHistoryObjectForDmVendorRel(gDmVendorRel, supplierRevision, true);
            gDmVendorRelHist.setDateModified(dateRevised);
            gDmVendorRelHist.setWhoModified(revisedBy);
            session.save(gDmVendorRelHist);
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

    public void deleteGDmVendorRelList(List<Pair<GDmVendorRel, Long>> gDmVendorList, String revisedBy, Date dateRevised) {
        try (Session session = sessionFactory.openSession()) {
            Transaction tx = session.beginTransaction();
            tx.setTimeout(1000);
            for (Pair<GDmVendorRel, Long> gDmVendorRelPair : gDmVendorList) {
                GDmVendorRelHist gDmVendorRelHist = makeHistoryObjectForDmVendorRel(gDmVendorRelPair.getLeft(), gDmVendorRelPair.getRight(), true);
                gDmVendorRelHist.setDateModified(dateRevised);
                gDmVendorRelHist.setWhoModified(revisedBy);
                session.persist(gDmVendorRelHist);
                session.remove(gDmVendorRelPair.getLeft());
            }
            tx.commit();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            throw e;
        }
    }

    private GDmVendorRelHist makeHistoryObjectForDmVendorRel(GDmVendorRel gDmVendorRel, long supplierRevision, boolean delete) {
        GDmVendorRelHist vendorRelHist = new GDmVendorRelHist();
        BeanUtils.copyProperties(gDmVendorRel, vendorRelHist);
        vendorRelHist.setSupplierRevision(supplierRevision);
        vendorRelHist.setGDmVendorRelHistPk(0);
        vendorRelHist.setRStatus(delete ? "I": "A");
        return vendorRelHist;
    }

    public Boolean saveGDmVendorRel(GDmVendorRel smRecord, long supplierRevision, Session session) {
        session.saveOrUpdate(smRecord);
        GDmVendorRelHist gDmVendorRelHist = makeHistoryObjectForDmVendorRel(smRecord, supplierRevision, false);
        session.save(gDmVendorRelHist);
        return true;
    }

    public Boolean saveGDmVendorRel(GDmVendorRel smRecord, long supplierRevision) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            saveGDmVendorRel(smRecord, supplierRevision, session);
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
        Query nativequerySQLQuery = session.createNativeQuery(sql.toString());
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

    // This method is for testing Custom querys filtering 
    public List<GDmVendorRelationRequestDTO> getGDmCustomVendorRelList(String businessUnit, long dmsn) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT GDMV.G_DM_VENDOR_REL_PK,GDMV.DMSN,GDMV.SUPPLIER,GDMV.SITE_CODE ,GDMV.BUSINESS_UNIT,GDMV.WHO_MODIFIED,GDMV.DATE_MODIFIED,GDMV.DMSN_BUSINESS_UNIT,GV.V_NAME,GV.SR_CATEGORY,GV.V_TYPE  FROM G_DM_VENDOR_REL GDMV,G_VENDOR GV WHERE GDMV.SUPPLIER=GV.V_NUMBER AND GDMV.DMSN=:DMSN AND GDMV.DMSN_BUSINESS_UNIT=:DMSN_BUSINESS_UNIT ");

        Session session = sessionFactory.getCurrentSession();
        List<Object[]> resultList = new ArrayList<>();

        Query nativequerySQLQuery = session.createNativeQuery(sql.toString());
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

        Query nativequerySQLQuery = session.createNativeQuery(sql.toString());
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
    
    public List<GDmVendorRel> getGDmVendorRels(String supplier, String siteCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List response = queryList(GDmVendorRel.class, conditions, session);

        return response;
    }

    public boolean migrateDmVendorRels(Session session, String supplierNumber, String defaultSiteCode, String siteCode, String businessUnit, List<GDmVendorRel> dmVendorRels, List<Long> dmsnList, long supplierRevision) {
        
        boolean response = false;
        try {
            for (GDmVendorRel dmVendorRel : dmVendorRels) {
                Long dmsn = dmVendorRel.getDmsn();
                if (!dmsnList.contains(dmsn)) {
                    GDmVendorRel dmVendorRelWithSite = new GDmVendorRel();
                    BeanUtils.copyProperties(dmVendorRel, dmVendorRelWithSite);
                    dmVendorRelWithSite.setSiteCode(siteCode);
                    session.save(dmVendorRelWithSite);
                    GDmVendorRelHist gDmVendorRelHist = makeHistoryObjectForDmVendorRel(dmVendorRelWithSite, supplierRevision, false);
                    session.save(gDmVendorRelHist);
                }
            }
            response = true;
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage(), e);
            throw e;
        }
        
        return response;
    }
    
}
