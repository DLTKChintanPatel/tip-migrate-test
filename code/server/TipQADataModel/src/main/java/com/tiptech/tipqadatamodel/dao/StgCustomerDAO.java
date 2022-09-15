// LINT_TAG 1206A5D688999684BEB2E337FA57E658C42ADAD14FBBAC0418337C804FB6F876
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
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgCustomer, logs);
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgCustomerSites, logs);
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgCustomerSiteContacts, logs);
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

    public long getMaxContactIdOfCustomerSiteContact(String customerNumber, long siteId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GCustomerSiteContacts.class);
        cr.setProjection(Projections.property("contactId"));
        cr.add(Restrictions.eq("customerNumber", customerNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("siteId", siteId));
        cr.addOrder(Order.desc("contactId"));
        cr.setMaxResults(1);
        Long contactId = (Long) cr.uniqueResult();
        if(Objects.isNull(contactId)) {
            return 0L;
        }
        return contactId.longValue();
    }
    
    
    // validation
    private void validateCustomer(StgCustomer stgCustomer, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgCustomer, logId, agentInfo, currentTime, logs);
        stgCustomer.validateAllStringColumns(validationDto);
    }
    
    private void validateCustomerSites(StgCustomerSites stgCustomerSites, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgCustomerSites, logId, agentInfo, currentTime, logs);
        stgCustomerSites.validateAllStringColumns(validationDto);
    }
    
    private void validateCustomerSiteContacts(StgCustomerSiteContacts stgCustomerSiteContacts, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgCustomerSiteContacts, logId, agentInfo, currentTime, logs);
        stgCustomerSiteContacts.validateAllStringColumns(validationDto);
    }
}
