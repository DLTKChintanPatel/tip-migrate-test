// LINT_TAG F92C36A320EF168AD8FE83A23F2C5BFED9BCB612BC277BE1F4F0AF2A4CD3A6E5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GVendorSitesHist;
import jakarta.persistence.criteria.Order;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 *
 * @author Anand
 */
@Repository(value = "GVendorSitesDAO")
@Transactional
public class GVendorSitesDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GVendorSitesDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private GVendorDAO gVendorDAO;

    public GVendorSites getVendorDetails(long pk) {
        Session session = sessionFactory.getCurrentSession();
        return getVendorDetails(session, pk);
    }

    public GVendorSites getVendorDetails(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GVendorSites> criteria = builder.createQuery(GVendorSites.class);
        Root<GVendorSites> root = criteria.from(GVendorSites.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("GVendorSitesPk"), pk));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GVendorSites> siteList = session.createQuery(criteria).getResultList();

        if(siteList.isEmpty()) {
            return null;
        }
        return siteList.get(0);
    }

    public GVendorSites getVendorDetails(String businessUnit,String siteCode, String VNumber){
       Session session = sessionFactory.getCurrentSession();
       return getVendorDetails(session, businessUnit, siteCode, VNumber);
    }

    public GVendorSites getVendorDetails(Session session, String businessUnit,String siteCode, String VNumber){
       List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", VNumber));
       GVendorSites vendorRecord = querySingle(session, GVendorSites.class, conditions);
       return vendorRecord;
    }

    //TODO all calls for a vendor site list -should- use this one, others left until we can find them all and fix them.
    public List<GVendorSites> getVendorSiteList(String supplier, String businessUnit, String rStatus, String activateSupplierBySiteCode, String defaultSiteCode) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if ( StringUtils.isNotEmpty(rStatus) ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        if ( StringUtils.isNotEmpty(activateSupplierBySiteCode) ) {
            if ( "T".equals(activateSupplierBySiteCode) ) {
                conditions.add(new QueryCondition(ConditionType.NE, "siteCode", defaultSiteCode));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", defaultSiteCode));
            }
        }
        List<GVendorSites> vendorSites = queryList(GVendorSites.class, conditions, session);
        return vendorSites;
    }

    public List<GVendorSites> getVendorSites(String supplier, String businessUnit, String defaultSiteCode) {
        return getVendorSiteList(supplier, businessUnit, null, null, defaultSiteCode);
    }

    public List<GVendorSites> getVendorSitesList(String supplier, String businessUnit, String defaultSiteCode) {
        return getVendorSiteList(supplier, businessUnit, "A", null, defaultSiteCode);
    }

    /**
     *
     * @param smRecord
     * @return
     * @throws Exception
     */
    public Boolean updateSmRecord(GVendorSites smRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            smRecord.setBypassFaiEngineering("F");
            smRecord.setBypassFaiManufacturing("F");
            smRecord.setBypassFaiRepair("F");
            if(smRecord.getGVendorSitesPk() != 0){
                session.update(smRecord);
            } else {
                session.save(smRecord);
            }
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(session, smRecord.getVNumber(), smRecord.getBusinessUnit());
            GVendorSitesHist hist = makeHistoryObjectForGVendorSites(smRecord, latestSupplierRevision);
            session.save(hist);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return isSuccess;
    }

    public List<GVendorSites> getVendorSiteDetails(String businessUnit, String supplier, String useForReports) {
        Session session = sessionFactory.getCurrentSession();
        return getVendorSiteDetails(session, businessUnit, supplier, useForReports);
    }

    public List<GVendorSites> getVendorSiteDetails(Session session, String businessUnit, String supplier, String useForReports) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "useForReports", useForReports));
        List<GVendorSites> vendorRecord = queryList(GVendorSites.class, conditions, session);
        return vendorRecord;
    }

    public Boolean saveOrUpdateGVendorSites(GVendorSites gVendorSites)  {
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            gVendorSites.setBypassFaiEngineering("F");
            gVendorSites.setBypassFaiManufacturing("F");
            gVendorSites.setBypassFaiRepair("F");
            session.saveOrUpdate(gVendorSites);
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(session, gVendorSites.getVNumber(), gVendorSites.getBusinessUnit());
            GVendorSitesHist hist = makeHistoryObjectForGVendorSites(gVendorSites, latestSupplierRevision);
            session.save(hist);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error("saveOrUpdateGVendorSites: " + gVendorSites, e);
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    private GVendorSitesHist makeHistoryObjectForGVendorSites(GVendorSites gVendorSites, long supplierRevision) {
        GVendorSitesHist hist = new GVendorSitesHist();
        BeanUtils.copyProperties(gVendorSites, hist);
        hist.setSupplierRevision(supplierRevision);
        hist.setGVendorSitesHistPk(0);
        return hist;
    }

    public GVendorSites getActiveVendorSite(String VNumber, String siteCode, List<String> businessUnits, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", VNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List <GVendorSites> vendorRecords = queryList(GVendorSites.class, conditions);
        if(vendorRecords.size() > 1) {
            List<GVendorSites> vendorsForCurrentBU = vendorRecords.stream()
                                                     .filter(vendor -> businessUnit.equals(vendor.getBusinessUnit()))
                                                     .collect(Collectors.toList());
            if(vendorsForCurrentBU.isEmpty()){
                return vendorRecords.get(0);
            } else {
                return vendorsForCurrentBU.get(0);
            }
        } else if(vendorRecords.size() == 1){
            return vendorRecords.get(0);
        } else {
            return null;
        }
    }

    public List<String> getVendorSiteCodeList(String supplier, String businessUnit, String rStatus, String activateSupplierBySiteCode, String defaultSiteCode) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteriaQuery = builder.createQuery(String.class);
        Root<GVendorSites> root = criteriaQuery.from(GVendorSites.class);
        List<Predicate> predicates = new ArrayList<>();
        List<Order> orderList = new ArrayList();

        predicates.add(builder.equal(root.get("VNumber"), supplier));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("RStatus"), rStatus));
        if ( StringUtils.isNotEmpty(activateSupplierBySiteCode) ) {
            if ( "T".equals(activateSupplierBySiteCode) ) {
                predicates.add(builder.notEqual(root.get("siteCode"), defaultSiteCode));
            } else {
                predicates.add(builder.equal(root.get("siteCode"), defaultSiteCode));
            }
        }

        criteriaQuery.select(root.get("siteCode"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(orderList);
        return session.createQuery(criteriaQuery).getResultList();
    }
}
