// LINT_TAG 293CE25223E12C863142B8B519A8716FCAC2D681885B75B88BAAB0D5C5852D20
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;

@Repository(value = "StgCustomerDAO")
@Transactional
public class StgCustomerDAO {
    final static Logger logger = LogManager.getLogger(StgCustomer.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgCustomer> getCustomers(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgCustomer.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgCustomer> response = (List<StgCustomer>) cr.list();
        return response;
    }

    public Boolean saveCustomer(StgCustomer stgCustomer, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateCustomer(stgCustomer, logId, agentInfo, logs);
            if (stgCustomer.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgCustomer);
                }
                else{
                    session.update(stgCustomer);
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Customer: " + stgCustomer.getCustomerId(), logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgCustomer.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Customer: " +  stgCustomer.getCustomerId()+ "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public GCustomer getGCustomer(String businessUnit, String customerNumber){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCustomer.class);
        cr.add(Restrictions.eq("customerNumber", customerNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GCustomer customer = (GCustomer) cr.uniqueResult();
        if (Objects.isNull(customer)) {
            customer = new GCustomer();
            customer.setCustomerNumber(customerNumber);
            customer.setBusinessUnit(businessUnit);

            //defaults for new record
            customer.setRStatus("A");
//            customer.setSubtierType("p");
        }
        return customer;
    }

    public List<StgCustomerSites> getCustomerSites(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgCustomerSites.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgCustomerSites> response = (List<StgCustomerSites>) cr.list();
        return response;
    }

    public Boolean saveCustomerSites(StgCustomerSites stgCustomerSites,  Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateCustomerSites(stgCustomerSites, logId, agentInfo, logs);
            if (stgCustomerSites.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgCustomerSites);
                }
                else{
                    session.update(stgCustomerSites);
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved CustomerSites: " + stgCustomerSites.getCustomerNumber(), logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgCustomerSites.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved CustomerSites: " +  stgCustomerSites.getCustomerNumber() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public GCustomerSites getGCustomerSites(String businessUnit, String customerNumber, String hostAddressId ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCustomerSites.class);
        cr.add(Restrictions.eq("customerNumber", customerNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("hostAddressId", hostAddressId));
        GCustomerSites customerSites = (GCustomerSites) cr.uniqueResult();
        if(Objects.isNull(customerSites)) {
            customerSites = new GCustomerSites();
            customerSites.setCustomerNumber(customerNumber);
            customerSites.setBusinessUnit(businessUnit);
            customerSites.setRStatus("A");
        }
        return customerSites;
    }
    
    public List<StgCustomerSiteContacts> getCustomerSiteContacts(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgCustomerSiteContacts.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgCustomerSiteContacts> response = (List<StgCustomerSiteContacts>) cr.list();
        return response;
    }
    
    public GCustomerSiteContacts getGCustomerSiteContacts(String businessUnit, String customerNumber, String hostAddressId, String hostContactId ) {
        //@TODO: update query paramaeter from comment reply
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCustomerSiteContacts.class);
        cr.add(Restrictions.eq("customerNumber", customerNumber));
        cr.add(Restrictions.eq("hostAddressId", hostAddressId));
        cr.add(Restrictions.eq("hostContactId", hostContactId));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GCustomerSiteContacts customerSiteContacts = (GCustomerSiteContacts) cr.uniqueResult();
        if(Objects.isNull(customerSiteContacts)) {
            customerSiteContacts = new GCustomerSiteContacts();
            customerSiteContacts.setCustomerNumber(customerNumber);
            customerSiteContacts.setBusinessUnit(businessUnit);
            customerSiteContacts.setRStatus("A");
        }
        return customerSiteContacts;
    }
    
    public Boolean saveCustomerSiteContacts(StgCustomerSiteContacts stgCustomerSiteContacts,  Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateCustomerSiteContacts(stgCustomerSiteContacts, logId, agentInfo, logs);
            if (stgCustomerSiteContacts.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgCustomerSiteContacts);
                }
                else{
                    session.update(stgCustomerSiteContacts);
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved CustomerSiteContacts: " + stgCustomerSiteContacts.getCustomerSiteContactsId(), logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgCustomerSiteContacts.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved CustomerSiteContacts: " + stgCustomerSiteContacts.getCustomerNumber() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public long getMaxSiteIdOfCustomerSite(String customerNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

//        DetachedCriteria maxSiteId = DetachedCriteria.forClass(GCustomerSites.class);
//        maxSiteId.add(Restrictions.eq("customerNumber", customerNumber));
//        maxSiteId.setProjection(Projections.max("siteId"));

        Criteria cr = session.createCriteria(GCustomerSites.class);
        cr.setProjection(Projections.property("siteId"));
        cr.add(Restrictions.eq("customerNumber", customerNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Property.forName("siteId").eq(maxSiteId));
        cr.addOrder(Order.desc("siteId"));
        cr.setMaxResults(1);

        Long siteId = (Long) cr.uniqueResult();
        if(Objects.isNull(siteId)) {
            return 0L;
        }
        return siteId.longValue();
    }

    public long getMaxSiteIdOfCustomerSiteContact(String customerNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GCustomerSiteContacts.class);
        cr.setProjection(Projections.property("siteId"));
        cr.add(Restrictions.eq("customerNumber", customerNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder(Order.desc("siteId"));
        cr.setMaxResults(1);
        Long siteId = (Long) cr.uniqueResult();
        if(Objects.isNull(siteId)) {
            return 0L;
        }
        return siteId.longValue();
    }
    
    
    // validation
    private void validateCustomer(StgCustomer stgCustomer, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgCustomer.setBusinessUnit(stgCustomer.validate("BUSINESS_UNIT", stgCustomer.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomer.setCustomerNumber(stgCustomer.validate("CUSTOMER_NUMBER", stgCustomer.getCustomerNumber(), 30, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomer.setCustomerName(stgCustomer.validate("CUSTOMER_NAME", stgCustomer.getCustomerName(), 80, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomer.setHostCustomerId(stgCustomer.validate("HOST_CUSTOMER_ID", stgCustomer.getHostCustomerId(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomer.setTransType(stgCustomer.validate("TRANS_TYPE", stgCustomer.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomer.setrStatus(stgCustomer.validate("R_STATUS", stgCustomer.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomer.setHostMrpType(stgCustomer.validate("HOST_MRP_TYPE", stgCustomer.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomer.setHostOrganization(stgCustomer.validate("HOST_ORGANIZATION", stgCustomer.getHostOrganization(), 7, false, logId, agentInfo, agentLog, currentTime, logs));
    }
    
    private void validateCustomerSites(StgCustomerSites stgCustomerSites, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgCustomerSites.setBusinessUnit(stgCustomerSites.validate("BUSINESS_UNIT", stgCustomerSites.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setCustomerNumber(stgCustomerSites.validate("CUSTOMER_NUMBER", stgCustomerSites.getCustomerNumber(), 30, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setHostAddressId(stgCustomerSites.validate("HOST_ADDRESS_ID", stgCustomerSites.getHostAddressId(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setAddress1(stgCustomerSites.validate("ADDRESS_1", stgCustomerSites.getAddress1(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setAddress2(stgCustomerSites.validate("ADDRESS_2", stgCustomerSites.getAddress2(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setAddress3(stgCustomerSites.validate("ADDRESS_3", stgCustomerSites.getAddress3(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setAddress4(stgCustomerSites.validate("ADDRESS_4", stgCustomerSites.getAddress4(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setCity(stgCustomerSites.validate("CITY", stgCustomerSites.getCity(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setState(stgCustomerSites.validate("STATE", stgCustomerSites.getState(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setCounty(stgCustomerSites.validate("COUNTY", stgCustomerSites.getCounty(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setProvince(stgCustomerSites.validate("PROVINCE", stgCustomerSites.getProvince(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setCountry(stgCustomerSites.validate("COUNTRY", stgCustomerSites.getCountry(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setPostalCode(stgCustomerSites.validate("POSTAL_CODE", stgCustomerSites.getPostalCode(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setLocation(stgCustomerSites.validate("LOCATION", stgCustomerSites.getLocation(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setPhoneNumber(stgCustomerSites.validate("PHONE_NUMBER", stgCustomerSites.getPhoneNumber(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setFaxNumber(stgCustomerSites.validate("FAX_NUMBER", stgCustomerSites.getFaxNumber(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setEmailAddress(stgCustomerSites.validate("EMAIL_ADDRESS", stgCustomerSites.getEmailAddress(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setInstitution(stgCustomerSites.validate("INSTITUTION", stgCustomerSites.getInstitution(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setTransType(stgCustomerSites.validate("TRANS_TYPE", stgCustomerSites.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setrStatus(stgCustomerSites.validate("R_STATUS", stgCustomerSites.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setUseForComplaintReport(stgCustomerSites.validate("USE_FOR_COMPLAINT_REPORT", stgCustomerSites.getUseForComplaintReport(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setAddress5(stgCustomerSites.validate("ADDRESS_5", stgCustomerSites.getAddress5(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setAddress6(stgCustomerSites.validate("ADDRESS_6", stgCustomerSites.getAddress6(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSites.setCustomerName2(stgCustomerSites.validate("CUSTOMER_NAME_2", stgCustomerSites.getCustomerName2(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
    }
    
    private void validateCustomerSiteContacts(StgCustomerSiteContacts stgCustomerSiteContacts, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgCustomerSiteContacts.setBusinessUnit(stgCustomerSiteContacts.validate("BUSINESS_UNIT", stgCustomerSiteContacts.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setCustomerNumber(stgCustomerSiteContacts.validate("CUSTOMER_NUMBER", stgCustomerSiteContacts.getCustomerNumber(), 30, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setHostAddressId(stgCustomerSiteContacts.validate("HOST_ADDRESS_ID", stgCustomerSiteContacts.getHostAddressId(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setHostContactId(stgCustomerSiteContacts.validate("HOST_CONTACT_ID", stgCustomerSiteContacts.getHostContactId(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setLastName(stgCustomerSiteContacts.validate("LAST_NAME", stgCustomerSiteContacts.getLastName(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setFirstName(stgCustomerSiteContacts.validate("FIRST_NAME", stgCustomerSiteContacts.getFirstName(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setPhoneNumber(stgCustomerSiteContacts.validate("PHONE_NUMBER", stgCustomerSiteContacts.getPhoneNumber(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setFaxNumber(stgCustomerSiteContacts.validate("FAX_NUMBER", stgCustomerSiteContacts.getFaxNumber(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setEmailAddress(stgCustomerSiteContacts.validate("EMAIL_ADDRESS", stgCustomerSiteContacts.getEmailAddress(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setrStatus(stgCustomerSiteContacts.validate("R_STATUS", stgCustomerSiteContacts.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgCustomerSiteContacts.setTransType(stgCustomerSiteContacts.validate("TRANS_TYPE", stgCustomerSiteContacts.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
    }
}
