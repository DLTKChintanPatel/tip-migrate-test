// LINT_TAG F7A4464021CA7519228737988A773BB8997D63A2AF7195557B701DD39FD6A75A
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
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Order;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.Arrays;

@Repository(value = "StgCustomerDAO")
@Transactional
public class StgCustomerDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(StgCustomer.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgCustomer> getCustomers(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgCustomer> response = queryList(StgCustomer.class, conditions, session);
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Customer: " + stgCustomer.getCustomerId(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgCustomer, logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgCustomer.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GCustomer customer = querySingle(session, GCustomer.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgCustomerSites> response = queryList(StgCustomerSites.class, conditions, session);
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved CustomerSites: " + stgCustomerSites.getCustomerNumber(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgCustomerSites, logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgCustomerSites.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostAddressId", hostAddressId));
        GCustomerSites customerSites = querySingle(session, GCustomerSites.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgCustomerSiteContacts> response = queryList(StgCustomerSiteContacts.class, conditions, session);
        return response;
    }

    public GCustomerSiteContacts getGCustomerSiteContacts(String businessUnit, String customerNumber, String hostAddressId, String hostContactId ) {
        //@TODO: update query paramaeter from comment reply
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostAddressId", hostAddressId));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostContactId", hostContactId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GCustomerSiteContacts customerSiteContacts = querySingle(session, GCustomerSiteContacts.class, conditions);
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved CustomerSiteContacts: " + stgCustomerSiteContacts.getCustomerSiteContactsId(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgCustomerSiteContacts, logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgCustomerSiteContacts.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteriaQuery = builder.createQuery(Long.class);
        Root<GCustomerSites> root = criteriaQuery.from(GCustomerSites.class);
        List<Predicate> predicates = new ArrayList<>();
        List<Order> orderList = new ArrayList();

        predicates.add(builder.equal(root.get("customerNumber"), customerNumber));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        orderList.add(builder.desc(root.get("siteId")));

        criteriaQuery.select(root.get("siteId"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(orderList);
        Long siteId = session.createQuery(criteriaQuery).setMaxResults(1).uniqueResult();

//        cr.add(Property.forName("siteId").eq(maxSiteId));

        if(Objects.isNull(siteId)) {
            return 0L;
        }
        return siteId.longValue();
    }

    public long getMaxContactIdOfCustomerSiteContact(String customerNumber, long siteId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteriaQuery = builder.createQuery(Long.class);
        Root<GCustomerSiteContacts> root = criteriaQuery.from(GCustomerSiteContacts.class);
        List<Predicate> predicates = new ArrayList<>();
        List<Order> orderList = new ArrayList();

        predicates.add(builder.equal(root.get("customerNumber"), customerNumber));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("siteId"), siteId));
        orderList.add(builder.desc(root.get("contactId")));

        criteriaQuery.select(root.get("contactId"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(orderList);
        Long contactId = session.createQuery(criteriaQuery).setMaxResults(1).uniqueResult();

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

    public List<StgCustomerSites> getStgCustomerSites(String businessUnit, String customerNumber) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgCustomerSites> response = queryList(StgCustomerSites.class, conditions, session);
        return response;
    }

    public List<StgCustomerSiteContacts> getStgCustomerSiteContacts(String businessUnit, String customerNumber){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", customerNumber));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgCustomerSiteContacts> response = queryList(StgCustomerSiteContacts.class, conditions, session);
        return response;
    }
}
