// LINT_TAG 17054630CAA23D66F6A1507366CA124A28F43C6CEE385B0FB7F6DC3ECC05B522
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerParts;
import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.CustomerMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerPartNumberRelDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
@Repository(value = "CustomerDAO")
@Transactional
public class CustomerDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(CustomerDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<FindFormCustomerResponseDTO> getCustomerList(FindFormCustomerRequestDTO req, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT  G_CUSTOMER.CUSTOMER_NUMBER, G_CUSTOMER.CUSTOMER_NAME,  G_CUSTOMER_SITES.CUSTOMER_NAME_2,  \n");
        sql.append("    G_CUSTOMER_SITES.CITY, \n");
        sql.append("    G_CUSTOMER_SITES.STATE, \n");
        sql.append("    G_CUSTOMER_SITES.COUNTRY, \n");
        sql.append("    G_CUSTOMER_SITES.HOST_ADDRESS_ID, \n");
        sql.append("    G_CUSTOMER.BUSINESS_UNIT, \n");
        sql.append("    G_CUSTOMER_SITES.ADDRESS1, \n");
        sql.append("    G_CUSTOMER_SITES.ADDRESS2, \n");
        sql.append("    G_CUSTOMER_SITES.ADDRESS3, \n");
        sql.append("    G_CUSTOMER_SITES.ADDRESS4, \n");
        sql.append("    G_CUSTOMER_SITES.PROVINCE, \n");
        sql.append("    G_CUSTOMER_SITES.POSTAL_CODE, \n");
        sql.append("    G_CUSTOMER_SITES.PHONE_NUMBER, \n");
        sql.append("    G_CUSTOMER_SITES.FAX_NUMBER, \n");
        sql.append("    G_CUSTOMER_SITES.EMAIL_ADDRESS, \n");
        sql.append("    G_CUSTOMER_SITES.INSTITUTION, \n");
        sql.append("    G_CUSTOMER_SITES.SITE_ID \n");
        sql.append("    FROM G_CUSTOMER \n");
        sql.append("    LEFT JOIN G_CUSTOMER_SITES ON (G_CUSTOMER.CUSTOMER_NUMBER = G_CUSTOMER_SITES.CUSTOMER_NUMBER) \n");
        sql.append("    AND (G_CUSTOMER.BUSINESS_UNIT = G_CUSTOMER_SITES.BUSINESS_UNIT) \n");
        if (req.isSiteIdSpecificSite() && req.getSiteId() != null) {
            sql.append("  AND (G_CUSTOMER_SITES.SITE_ID = :siteId) \n");
        }
        sql.append("    WHERE  G_CUSTOMER.BUSINESS_UNIT IN (:businessUnit) AND G_CUSTOMER.R_STATUS = 'A' \n");

        if (!StringHelper.isNullorEmpty(req.getCustomer())) {
            if (req.getCustomer().contains("%")) {
                sql.append("  AND (UPPER(G_CUSTOMER.CUSTOMER_NUMBER) like UPPER(:customer)) \n");
            } else {
                sql.append("  AND (UPPER(G_CUSTOMER.CUSTOMER_NUMBER) = UPPER(:customer)) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCustomerName())) {
            if (req.getCustomerName().contains("%")) {
                sql.append("  AND (UPPER(G_CUSTOMER.CUSTOMER_NAME) like UPPER(:customerName)) \n");
            } else {
                sql.append("  AND (UPPER(G_CUSTOMER.CUSTOMER_NAME) = UPPER(:customerName)) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCustomerName2())) {
            if (req.getCustomerName2().contains("%")) {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.CUSTOMER_NAME_2) like UPPER(:customerName2)) \n");
            } else {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.CUSTOMER_NAME_2) = UPPER(:customerName2)) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCity())) {
            if (req.getCity().contains("%")) {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.CITY) like UPPER(:city)) \n");
            } else {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.CITY) = UPPER(:city)) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getState())) {
            if (req.getState().contains("%")) {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.STATE) like UPPER(:state)) \n");
            } else {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.STATE) = UPPER(:state)) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCountry())) {
            if (req.getCountry().contains("%")) {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.COUNTRY) like UPPER(:country)) \n");
            } else {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.COUNTRY) = UPPER(:country)) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getHostAddressId())) {
            if (req.getHostAddressId().contains("%")) {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.HOST_ADDRESS_ID) like UPPER(:hostAddressId)) \n");
            } else {
                sql.append("  AND (UPPER(G_CUSTOMER_SITES.HOST_ADDRESS_ID) = UPPER(:hostAddressId)) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAppliesToFracas())) {
            sql.append("  AND (G_CUSTOMER.APPLIES_TO_FRACAS = :appliesToFracas) \n");
        }
        sql.append(" ORDER BY G_CUSTOMER.CUSTOMER_NAME ASC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnit", businessUnitList);

        if (!StringHelper.isNullorEmpty(req.getCustomer())) {
            query.setParameter("customer", req.getCustomer());
        }
        if (!StringHelper.isNullorEmpty(req.getCustomerName())) {
            query.setParameter("customerName", req.getCustomerName());
        }
        if (!StringHelper.isNullorEmpty(req.getCustomerName2())) {
            query.setParameter("customerName2", req.getCustomerName2());
        }
        if (!StringHelper.isNullorEmpty(req.getCity())) {
            query.setParameter("city", req.getCity());
        }
        if (!StringHelper.isNullorEmpty(req.getState())) {
            query.setParameter("state", req.getState());
        }
        if (!StringHelper.isNullorEmpty(req.getCountry())) {
            query.setParameter("country", req.getCountry());
        }
        if (!StringHelper.isNullorEmpty(req.getHostAddressId())) {
            query.setParameter("hostAddressId", req.getHostAddressId());
        }
        if (!StringHelper.isNullorEmpty(req.getAppliesToFracas())) {
            query.setParameter("appliesToFracas", req.getAppliesToFracas());
        }
        if (req.getSiteId() != null) {
            query.setParameter("siteId", req.getSiteId());
        }

        List<Object[]> queryList = query.list();

        List<FindFormCustomerResponseDTO> response = new ArrayList<>();
        for (Object[] element : queryList) {
            FindFormCustomerResponseDTO record = new FindFormCustomerResponseDTO(element);
            response.add(record);
        }

        return response;
    }

    public GCustomer getCustomerRecord(String customerNumber, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getCustomerRecord(customerNumber, buList, session);
    }

    public GCustomer getCustomerRecord(String customerNumber, List<String> buList, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        if(!buList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GCustomer customerRecord = querySingle(session, GCustomer.class, conditions);
        return customerRecord;
    }

    public GCustomer getCustomerRecordToActivateOrInactivate(String customerNumber, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if(!buList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        GCustomer customerRecord = querySingle(session, GCustomer.class, conditions);
        return customerRecord;
    }
    
    public ChCustomerType getCustomerType(String customerType, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCustomerType> criteria = builder.createQuery(ChCustomerType.class);
        Root<ChCustomerType> root = criteria.from(ChCustomerType.class);
        criteria.select(root).where(
            builder.equal(root.get("customerType"), customerType),
            builder.in(root.get("businessUnit")).value(buList)
        );
        ChCustomerType chCustomerType = session.createQuery(criteria).uniqueResult();
        return chCustomerType;
    }

    public List<ChCustomerType> getCustomerType(List<String> businessUnits, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCustomerType> criteria = builder.createQuery(ChCustomerType.class);
        Root<ChCustomerType> root = criteria.from(ChCustomerType.class);
        criteria.select(root).where(
            builder.in(root.get("businessUnit")).value(businessUnits),
            builder.equal(root.get("RStatus"), RStatus)
        );
        List<ChCustomerType> customerTypeList = session.createQuery(criteria).getResultList();
        return customerTypeList;
    } 
    
    
    public List<GCustomer> getCustomerInfo(CustomerMasterQueryRequestDTO req, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCustomer> criteriaQuery = builder.createQuery(GCustomer.class);
        Root<GCustomer> root = criteriaQuery.from(GCustomer.class);
        List<Predicate> predicates = new ArrayList<>();

        Subquery<String> subquery = criteriaQuery.subquery(String.class);
        Root<GCustomerSites> subRoot = subquery.from(GCustomerSites.class);
        List<Predicate> subPredicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));

        boolean isQueryOnAddressFields = false;

        if (!StringHelper.isNullorEmpty(req.getCustomerName())) {
            if (req.getCustomerName().contains("%") || req.getCustomerName().contains("_")) {
                predicates.add(builder.like(root.get("customerName"), req.getCustomerName()));
            } else {
                predicates.add(builder.equal(root.get("customerName"), req.getCustomerName()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCity())) {
            isQueryOnAddressFields = true;
            if (req.getCity().contains("%") || req.getCity().contains("_")) {
                subPredicates.add(builder.like(subRoot.get("city"), req.getCity()));
            } else {
                subPredicates.add(builder.equal(subRoot.get("city"), req.getCity()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getState())) {
            isQueryOnAddressFields = true;
            if (req.getState().contains("%") || req.getState().contains("_")) {
                subPredicates.add(builder.like(subRoot.get("state"), req.getState()));
            } else {
                subPredicates.add(builder.equal(subRoot.get("state"), req.getState()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCountry())) {
            isQueryOnAddressFields = true;
            if (req.getCountry().contains("%") || req.getCountry().contains("_")) {
                subPredicates.add(builder.like(subRoot.get("country"), req.getCountry()));
            } else {
                subPredicates.add(builder.equal(subRoot.get("country"), req.getCountry()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getHostAddressId())) {
            isQueryOnAddressFields = true;
            if (req.getHostAddressId().contains("%") || req.getHostAddressId().contains("_")) {
                subPredicates.add(builder.like(subRoot.get("hostAddressId"), req.getHostAddressId()));
            } else {
                subPredicates.add(builder.equal(subRoot.get("hostAddressId"), req.getHostAddressId()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToFracas())) {
            if (req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")) {
                predicates.add(builder.like(root.get("appliesToFracas"), req.getAppliesToFracas()));
            } else {
                predicates.add(builder.equal(root.get("appliesToFracas"), req.getAppliesToFracas()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getIssuingAgencyCode())) {
            if (req.getIssuingAgencyCode().contains("%") || req.getIssuingAgencyCode().contains("_")) {
                predicates.add(builder.like(root.get("issuingAgencyCode"), req.getIssuingAgencyCode()));
            } else {
                predicates.add(builder.equal(root.get("issuingAgencyCode"), req.getIssuingAgencyCode()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getEnterpriseIdentifier())) {
            if (req.getEnterpriseIdentifier().contains("%") || req.getEnterpriseIdentifier().contains("_")) {
                predicates.add(builder.like(root.get("enterpriseIdentifier"), req.getEnterpriseIdentifier()));
            } else {
                predicates.add(builder.equal(root.get("enterpriseIdentifier"), req.getEnterpriseIdentifier()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCustomerNumber())) {
            if (req.getCustomerNumber().contains("%") || req.getCustomerNumber().contains("_")) {
                if(isQueryOnAddressFields){
                    subPredicates.add(builder.like(subRoot.get("customerNumber"), req.getCustomerNumber()));
                } else{
                    predicates.add(builder.like(root.get("customerNumber"), req.getCustomerNumber()));
                }
            } else {
                if(isQueryOnAddressFields){
                    subPredicates.add(builder.equal(subRoot.get("customerNumber"), req.getCustomerNumber()));
                } else{
                    predicates.add(builder.equal(root.get("customerNumber"), req.getCustomerNumber()));
                }
            }
        }
        if(isQueryOnAddressFields){
            subquery.select(subRoot.get("customerNumber"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("customerNumber"));
            predicates.add(builder.in(root.get("customerNumber")).value(subquery));
        }

        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GCustomer> customerData = session.createQuery(criteriaQuery).getResultList();

        return customerData;
    }

    public List<GCustomerSites> getCustomerSites(String customerNumber, String rStatus, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "siteId"));
        List<GCustomerSites> customerRecord = queryList(GCustomerSites.class, conditions, orders);
        return customerRecord;
    }
    
    public GCustomerSites getDefaultCustomerSite(String customerNumber, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.IN, "useForComplaintReport", "T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        List<GCustomerSites> customerRecord = queryList(GCustomerSites.class, conditions);
        if(customerRecord.size() > 0) {
            return customerRecord.get(0);
        } else {
            return null;
        }
    }
    
    public List<CustomerPartNumberRelDTO> getCustomerPartRelList(String customerNumber, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getCustomerPartRelList(session, customerNumber, buList);
    }

    public List<CustomerPartNumberRelDTO> getCustomerPartRelList(Session session, String customerNumber, List<String> buList) {
        List<CustomerPartNumberRelDTO> response = new ArrayList<>();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CustomerPartNumberRelDTO> criteria = builder.createQuery(CustomerPartNumberRelDTO.class);
        Root<GCustomerParts> gCustomerPartsRoot = criteria.from(GCustomerParts.class);
        Root<GItemMaster> gItemMasterRoot = criteria.from(GItemMaster.class);

        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(gCustomerPartsRoot.get("partNumber"), gItemMasterRoot.get("partNumber")));
        predicates.add(builder.in(gItemMasterRoot.get("businessUnit")).value(buList));
        predicates.add(builder.equal(gCustomerPartsRoot.get("customerNumber"), customerNumber));
        predicates.add(builder.equal(gCustomerPartsRoot.get("businessUnit"), buList.get(0)));
        predicates.add(builder.equal(gCustomerPartsRoot.get("origBusinessUnit"), gItemMasterRoot.get("businessUnit")));

        criteria.multiselect(gCustomerPartsRoot, gItemMasterRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        response  = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public GCustomerParts getCustomerPartRel(String customerNumber, String partNumber, String bu) {
        Session session = sessionFactory.getCurrentSession();
        return getCustomerPartRel(session, customerNumber, partNumber, bu);
    }
    
    public GCustomerParts getCustomerPartRel(Session session, String customerNumber, String partNumber, String bu) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCustomerParts> criteria = builder.createQuery(GCustomerParts.class);
        Root<GCustomerParts> root = criteria.from(GCustomerParts.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("customerNumber"), customerNumber));
        predicates.add(builder.equal(root.get("partNumber"), partNumber));
        predicates.add(builder.equal(root.get("businessUnit"), bu));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GCustomerParts> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
    
    
    public GCustomerParts getCustomerPartRel(long pk) {
        Session session = sessionFactory.getCurrentSession();
        return getCustomerPartRel(session, pk);
    }
    
    public GCustomerParts getCustomerPartRel(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCustomerParts> criteria = builder.createQuery(GCustomerParts.class);
        Root<GCustomerParts> root = criteria.from(GCustomerParts.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("GCustomerPartsPk"), pk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GCustomerParts> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }

    public List<GCustomerParts> getCustomerPartNumRel(String customerNumber, String bu) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", bu));
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        List<GCustomerParts> customerPartRel = queryList(GCustomerParts.class, conditions);
        return customerPartRel;
    }

    public void saveGeneralCustomerData(GCustomer gCustomer) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gCustomer);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }


    public void saveAddressCustomerData(GCustomerSites gCustomerSites) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gCustomerSites);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public Boolean deleteCustomerAddress(Long GCustomerSitesPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_CUSTOMER_SITES \n"
                + "WHERE G_CUSTOMER_SITES_PK = :G_CUSTOMER_SITES_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_CUSTOMER_SITES_PK", GCustomerSitesPk);
        query.executeUpdate();
        return true;
    }

    public List<GCustomerSiteContacts> getCustomerSiteContactData(long siteId, String rStatus, String customerNum, String bu) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCustomerSiteContacts> criteria = builder.createQuery(GCustomerSiteContacts.class);
        Root<GCustomerSiteContacts> root = criteria.from(GCustomerSiteContacts.class);

        final List<Predicate> predicates = new ArrayList<>(4);

        predicates.add(builder.equal(root.get("businessUnit"), bu));
        predicates.add(builder.equal(root.get("siteId"), siteId));
        predicates.add(builder.equal(root.get("customerNumber"), customerNum));
        if(StringUtils.isNotEmpty(rStatus)) {
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GCustomerSiteContacts> list = session.createQuery(criteria).getResultList();
        
        return list;
    }

    public Boolean deleteCustomerContact(Long GCustomerSiteContactsPk) {
        Session session = sessionFactory.getCurrentSession();
        boolean result = false;

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCustomerSiteContacts> criteria = builder.createQuery(GCustomerSiteContacts.class);
        Root<GCustomerSiteContacts> root = criteria.from(GCustomerSiteContacts.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("GCustomerSiteContactsPk"), GCustomerSiteContactsPk));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<GCustomerSiteContacts> list = session.createQuery(criteria).getResultList();
        
        if(!list.isEmpty()) {
            GCustomerSiteContacts contact = list.get(0);
            contact.setRStatus("I");
            result = true;
        }

        return result;
    }

    public void saveUpdateCustomerContact(GCustomerSiteContacts gCustomerSiteContacts) {
        Session session = sessionFactory.getCurrentSession();
        session.saveOrUpdate(gCustomerSiteContacts);
    }

    public void saveUpdateCustomerPartRel(GCustomerParts gCustomerParts) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gCustomerParts);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public Boolean deleteCustomerPartRel(Long GCustomerPartsPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_CUSTOMER_PARTS \n"
                + "WHERE G_CUSTOMER_PARTS_PK = :G_CUSTOMER_PARTS_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_CUSTOMER_PARTS_PK", GCustomerPartsPk);
        query.executeUpdate();
        return true;
    }
    
    public void saveUpdateCustomerData(GCustomer gCustomer) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gCustomer);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }


    public void saveOrUpdateCustomerSiteContact(GCustomerSiteContacts customerSiteContacts)  {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(customerSiteContacts);
            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

}
