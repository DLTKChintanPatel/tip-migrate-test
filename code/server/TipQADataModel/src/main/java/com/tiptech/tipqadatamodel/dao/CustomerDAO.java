// LINT_TAG F13DC8E19FE867DA0D71262A1567D33A2BF8D8911A5665D890B6C74EEC7FDFEA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerParts;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import com.tiptech.tipqadatamodel.dto.CustomerMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerPartNumberRelDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */
@Repository(value = "CustomerDAO")
@Transactional
public class CustomerDAO {
    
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
                sql.append("  AND (G_CUSTOMER.CUSTOMER_NUMBER like :customer) \n");
            } else {
                sql.append("  AND (G_CUSTOMER.CUSTOMER_NUMBER = :customer) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCustomerName())) {
            if (req.getCustomerName().contains("%")) {
                sql.append("  AND (G_CUSTOMER.CUSTOMER_NAME like :customerName) \n");
            } else {
                sql.append("  AND (G_CUSTOMER.CUSTOMER_NAME = :customerName) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCustomerName2())) {
            if (req.getCustomerName2().contains("%")) {
                sql.append("  AND (G_CUSTOMER_SITES.CUSTOMER_NAME_2 like :customerName2) \n");
            } else {
                sql.append("  AND (G_CUSTOMER_SITES.CUSTOMER_NAME_2 = :customerName2) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCity())) {
            if (req.getCity().contains("%")) {
                sql.append("  AND (G_CUSTOMER_SITES.CITY like :city) \n");
            } else {
                sql.append("  AND (G_CUSTOMER_SITES.CITY = :city) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getState())) {
            if (req.getState().contains("%")) {
                sql.append("  AND (G_CUSTOMER_SITES.STATE like :state) \n");
            } else {
                sql.append("  AND (G_CUSTOMER_SITES.STATE = :state) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCountry())) {
            if (req.getCountry().contains("%")) {
                sql.append("  AND (G_CUSTOMER_SITES.COUNTRY like :country) \n");
            } else {
                sql.append("  AND (G_CUSTOMER_SITES.COUNTRY = :country) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getHostAddressId())) {
            if (req.getHostAddressId().contains("%")) {
                sql.append("  AND (G_CUSTOMER_SITES.HOST_ADDRESS_ID like :hostAddressId) \n");
            } else {
                sql.append("  AND (G_CUSTOMER_SITES.HOST_ADDRESS_ID = :hostAddressId) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAppliesToFracas())) {
            sql.append("  AND (G_CUSTOMER.APPLIES_TO_FRACAS = :appliesToFracas) \n");
        }
        sql.append(" ORDER BY G_CUSTOMER.CUSTOMER_NAME ASC \n");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        Criteria ca = session.createCriteria(GCustomer.class);
        if(!buList.isEmpty()) {
            ca.add(Restrictions.in("businessUnit", buList));
        }
        ca.add(Restrictions.eq("customerNumber", customerNumber));
        ca.add(Restrictions.eq("RStatus", "A"));
        GCustomer customerRecord = (GCustomer) ca.uniqueResult();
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
        Criteria cr = session.createCriteria(GCustomer.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(GCustomerSites.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        
        boolean isQueryOnAddressFields = false;

        if (!StringHelper.isNullorEmpty(req.getCustomerName())) {
            if (req.getCustomerName().contains("%") || req.getCustomerName().contains("_")) {
                cr.add(Restrictions.like("customerName", req.getCustomerName()));
            } else {
                cr.add(Restrictions.eq("customerName", req.getCustomerName()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCity())) {
            isQueryOnAddressFields = true;
            if (req.getCity().contains("%") || req.getCity().contains("_")) {
                detachedCr.add(Restrictions.like("city", req.getCity()));
            } else {
                detachedCr.add(Restrictions.eq("city", req.getCity()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getState())) {
            isQueryOnAddressFields = true;
            if (req.getState().contains("%") || req.getState().contains("_")) {
                detachedCr.add(Restrictions.like("state", req.getState()));
            } else {
                detachedCr.add(Restrictions.eq("state", req.getState()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCountry())) {
            isQueryOnAddressFields = true;
            if (req.getCountry().contains("%") || req.getCountry().contains("_")) {
                detachedCr.add(Restrictions.like("country", req.getCountry()));
            } else {
                detachedCr.add(Restrictions.eq("country", req.getCountry()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getHostAddressId())) {
            isQueryOnAddressFields = true;
            if (req.getHostAddressId().contains("%") || req.getHostAddressId().contains("_")) {
                detachedCr.add(Restrictions.like("hostAddressId", req.getHostAddressId()));
            } else {
                detachedCr.add(Restrictions.eq("hostAddressId", req.getHostAddressId()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToFracas())) {
            if (req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")) {
                cr.add(Restrictions.like("appliesToFracas", req.getAppliesToFracas()));
            } else {
                cr.add(Restrictions.eq("appliesToFracas", req.getAppliesToFracas()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getIssuingAgencyCode())) {
            if (req.getIssuingAgencyCode().contains("%") || req.getIssuingAgencyCode().contains("_")) {
                cr.add(Restrictions.like("issuingAgencyCode", req.getIssuingAgencyCode()));
            } else {
                cr.add(Restrictions.eq("issuingAgencyCode", req.getIssuingAgencyCode()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getEnterpriseIdentifier())) {
            if (req.getEnterpriseIdentifier().contains("%") || req.getEnterpriseIdentifier().contains("_")) {
                cr.add(Restrictions.like("enterpriseIdentifier", req.getEnterpriseIdentifier()));
            } else {
                cr.add(Restrictions.eq("enterpriseIdentifier", req.getEnterpriseIdentifier()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getCustomerNumber())) {
            if (req.getCustomerNumber().contains("%") || req.getCustomerNumber().contains("_")) {
                if(isQueryOnAddressFields){
                    detachedCr.add(Restrictions.like("customerNumber", req.getCustomerNumber()));
                } else{
                    cr.add(Restrictions.like("customerNumber", req.getCustomerNumber()));
                }
            } else {
                if(isQueryOnAddressFields){
                    detachedCr.add(Restrictions.eq("customerNumber", req.getCustomerNumber()));
                } else{
                    cr.add(Restrictions.eq("customerNumber", req.getCustomerNumber()));
                }
            }
        }
        if(isQueryOnAddressFields){
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("customerNumber")));
            cr.add(Subqueries.propertyIn("customerNumber", detachedCr));
        }
        List<GCustomer> customerData = cr.list();

        return customerData;
    }

    public List<GCustomerSites> getCustomerSites(String customerNumber, String rStatus, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GCustomerSites.class);
        ca.add(Restrictions.in("businessUnit", buList));
        ca.add(Restrictions.eq("RStatus", rStatus));
        ca.add(Restrictions.eq("customerNumber", customerNumber));
        ca.addOrder(Order.desc("siteId"));
        List<GCustomerSites> customerRecord = ca.list();
        return customerRecord;
    }
    
    public GCustomerSites getDefaultCustomerSite(String customerNumber, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GCustomerSites.class);
        ca.add(Restrictions.in("businessUnit", buList));
        ca.add(Restrictions.in("useForComplaintReport", "T"));
        ca.add(Restrictions.eq("customerNumber", customerNumber));
        List<GCustomerSites> customerRecord = ca.list();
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
        StringBuffer sql = new StringBuffer(1024);
        sql.append("SELECT ");
        sql.append("G_CUSTOMER_PARTS.CUSTOMER_NUMBER, \n");
        sql.append("G_CUSTOMER_PARTS.PART_NUMBER, \n");
        sql.append("G_CUSTOMER_PARTS.BUSINESS_UNIT, \n");
        sql.append("G_CUSTOMER_PARTS.G_CUSTOMER_PARTS_PK, \n");
        sql.append("G_CUSTOMER_PARTS.AUTO_GEN_SERIAL_NUMBER, \n");
        sql.append("G_CUSTOMER_PARTS.SERIAL_NUMBER_UNIQUENESS, \n");
        sql.append("G_CUSTOMER_PARTS.AUTO_ASSIGN_SERIAL, \n");
        sql.append("G_CUSTOMER_PARTS.STARTING_SERIAL_NUMBER, \n");
        sql.append("G_CUSTOMER_PARTS.ENDING_SERIAL_NUMBER, \n");
        sql.append("G_CUSTOMER_PARTS.LAST_SERIAL_NUMBER_USED, \n");
        sql.append("G_CUSTOMER_PARTS.PATTERN_NUMBER, \n");
        sql.append("G_CUSTOMER_PARTS.PART_FAMILY, \n");
        sql.append("G_ITEM_MASTER.PART_DESC, \n");
        sql.append("G_ITEM_MASTER.TRACE_BY_SERIAL_NUMBER, \n");
        sql.append("G_ITEM_MASTER.PROMPT_CUST_SN_INFO, \n");
        sql.append("G_ITEM_MASTER.AUTO_GEN_SERIAL_NUMBER P_AUTO_GEN, \n");
        sql.append("G_ITEM_MASTER.SERIAL_NUMBER_UNIQUENESS P_SER_UNIQ, \n");
        sql.append("G_ITEM_MASTER.STARTING_SERIAL_NUMBER P_SER_START, \n");
        sql.append("G_ITEM_MASTER.ENDING_SERIAL_NUMBER P_SER_END, \n");
        sql.append("G_ITEM_MASTER.LAST_SERIAL_NUMBER_USED P_SER_LAST, \n");
        sql.append("G_ITEM_MASTER.PART_FAMILY P_PF, \n");
        sql.append("G_ITEM_MASTER.PATTERN_NUMBER P_PATTERN \n");
        sql.append("FROM G_CUSTOMER_PARTS \n");
        sql.append("LEFT JOIN G_ITEM_MASTER on G_ITEM_MASTER.PART_NUMBER = G_CUSTOMER_PARTS.PART_NUMBER \n");
        sql.append("   AND G_ITEM_MASTER.BUSINESS_UNIT in ( :buList ) AND G_ITEM_MASTER.R_STATUS = 'A' \n");
        sql.append("WHERE G_CUSTOMER_PARTS.CUSTOMER_NUMBER = :custNum \n");
        sql.append("AND G_CUSTOMER_PARTS.BUSINESS_UNIT = :busUnit");
        
        logger.debug(sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("buList", buList);
        query.setParameter("custNum", customerNumber);
        query.setParameter("busUnit", buList.get(0));
        
        List<Object[]> queryList = query.list();
        
        List<CustomerPartNumberRelDTO> res = new ArrayList<>();
        
        for(Object[] item : queryList) {
            
            CustomerPartNumberRelDTO dto = new CustomerPartNumberRelDTO();
            int i = 0;
            
            dto.setCustomerNumber((String) item[i]);
            i++;
            dto.setPartNumber((String) item[i]);
            i++;
            dto.setBusinessUnit((String) item[i]);
            i++;
            dto.setGCustomerPartsPk(((BigDecimal) item[i]).longValue());
            i++;
            dto.setAutoGenSerialNumber((String) item[i]);
            i++;
            dto.setSerialNumberUniqueness((String) item[i]);
            i++;
            dto.setAutoAssignSerial((String) item[i]);
            i++;
            dto.setStartingSerialNumber((String) item[i]);
            i++;
            dto.setEndingSerialNumber((String) item[i]);
            i++;
            dto.setLastSerialNumberUsed((String) item[i]);
            i++;
            dto.setPatternNumber((String) item[i]);
            i++;
            dto.setPartFamily((String) item[i]);
            i++;
            dto.setPartDesc((String) item[i]);
            i++;
            dto.setpTraceBySerialNumber((String) item[i]);
            i++;
            dto.setpPromptCustSnInfo((String) item[i]);
            i++;
            dto.setpAutoGenSerialNumber((String) item[i]);
            i++;
            dto.setpSerialNumberUniqueness((String) item[i]);
            i++;
            dto.setpStartingSerialNumber((String) item[i]);
            i++;
            dto.setpEndingSerialNumber((String) item[i]);
            i++;
            dto.setpLastSerialNumberUsed((String) item[i]);
            i++;
            dto.setpPartFamily((String) item[i]);
            i++;
            dto.setpPatternNumber((String) item[i]);
            
            res.add(dto);
        }
        
        return res;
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
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GCustomerParts.class);
        ca.add(Restrictions.eq("businessUnit", bu));
        ca.add(Restrictions.eq("customerNumber", customerNumber));
        List<GCustomerParts> customerPartRel = ca.list();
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

    public GCustomer getGeneralCustomerData(GCustomer req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GCustomer.class);
        ca.add(Restrictions.eq("businessUnit", req.getBusinessUnit()));
        ca.add(Restrictions.eq("RStatus", req.getRStatus()));
        ca.add(Restrictions.eq("customerNumber", req.getCustomerNumber()));
        GCustomer customerRecord = (GCustomer) ca.uniqueResult();
        return customerRecord;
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
        SQLQuery query = session.createSQLQuery(sb.toString());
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
        SQLQuery query = session.createSQLQuery(sb.toString());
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
