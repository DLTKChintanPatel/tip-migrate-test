// LINT_TAG 648044D6E761EA5FA268147AFD4BAA3C846C71381F825263A137B0912826ED0B
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.ser.Serializers;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.*;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;

@Repository(value = "StgVendorDAO")
@Transactional
public class StgVendorDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(StgVendor.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;
    
    public List<StgVendor> getVendors(String businessUnit, String vNumber) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", vNumber));
//        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
    
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "vendorId"));
        
        return queryList(StgVendor.class, conditions, session);
    }

    public List<StgVendor> getVendors(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgVendor.class, conditions, session);
    }

    public Boolean saveVendor(StgVendor stgVendor, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo,
                              List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        logger.info("Before Session");
        Session session = sessionFactory.openSession();
        logger.info("After Session");
        try {
            logger.info("Before Validate Vendor");
            validateVendor(stgVendor, logId, agentInfo, logs);
            logger.info("After Validate Vendor");
            if (stgVendor.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    logger.info("Before Save: NewRecord" + stgVendor.toString());
                    session.save(stgVendor);
                    logger.info("After Save: NewRecord" + stgVendor.toString());
                }
                else{
                    logger.info("Before update:" + stgVendor.toString());
                    session.update(stgVendor);
                    logger.info("After update:" + stgVendor.toString());
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Vendor: " + stgVendor.getVNumber(),logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgVendor,logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgVendor.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Vendor: " + stgVendor.getVNumber() + "; Exception: " + e.getMessage(), logs);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public GVendor getGVendor(String businessUnit, String vNumber){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", vNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GVendor vendor = querySingle(session, GVendor.class, conditions);
        if (Objects.isNull(vendor)) {
            vendor = new GVendor();
            vendor.setVNumber(vNumber);
            vendor.setBusinessUnit(businessUnit);

            //defaults for new record
            vendor.setRStatus("A");
            vendor.setSubtierType("p");
        }
        return vendor;
    }

    public List<StgVendorSites> getVendorSites(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgVendorSites.class, conditions, session);
    }

    public List<StgVendorSites> getVendorSites(String businessUnit, String vNumber){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "vNumber", vNumber));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgVendorSites.class, conditions, session);
    }


    public Boolean saveVendorSites(StgVendorSites stgVendorSites,  Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateVendorSites(stgVendorSites, logId, agentInfo, logs);
            if (stgVendorSites.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgVendorSites);
                }
                else{
                    session.update(stgVendorSites);
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved VendorSites: " + stgVendorSites.getvNumber() + "; Site Code: "
                                + stgVendorSites.getSiteCode(),logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgVendorSites,logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgVendorSites.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved VendorSites: " + stgVendorSites.getvNumber() + "; Site Code: " +
                            stgVendorSites.getSiteCode() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }

        return response;
    }

    public GVendorSites getGVendorSites(String businessUnit, String vNumber, String siteCodeOrHostSiteId, boolean isSiteId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", vNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!isSiteId) {
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCodeOrHostSiteId));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "hostSiteId", siteCodeOrHostSiteId)); // never reaching this block in our current implementation
        }
        GVendorSites vendorSites = querySingle(session, GVendorSites.class, conditions);
        if(Objects.isNull(vendorSites)) {
            vendorSites = new GVendorSites();
            vendorSites.setVNumber(vNumber);
            vendorSites.setBusinessUnit(businessUnit);
            vendorSites.setSiteCode(siteCodeOrHostSiteId);
            vendorSites.setRStatus("A");
        }
        return vendorSites;
    }

    public StgVendorSites getSTGVendorSite(String vNumber, String siteCode, String vendorSiteId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "vNumber", vNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode",siteCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostSiteId",vendorSiteId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC,"vendorSitesId"));


        List<StgVendorSites> result = queryList(StgVendorSites.class, conditions, orders, session);
        if(result.size()== 0){
            return null;
        }
        return (StgVendorSites) result.get(0);
    }

    // Bug 2688761: lookup by Oracle's stable surrogate key (hostSiteId = VENDOR_SITE_ID),
    // scoped by V_NUMBER and BUSINESS_UNIT. Used by the Vendor Agent so that an Oracle
    // edit which changes SITE_CODE (the "Address Name" field) still finds the existing
    // TIP staging row and updates it, rather than treating the edit as a new site.
    public StgVendorSites getSTGVendorSiteByHostId(String vNumber, String vendorSiteId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "vNumber", vNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostSiteId", vendorSiteId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "vendorSitesId"));

        List<StgVendorSites> result = queryList(StgVendorSites.class, conditions, orders, session);
        if (result == null || result.isEmpty()) {
            return null;
        }
        return result.get(0);
    }

    // Bug 2688761: STG→G promotion lookup by hostSiteId. The legacy getGVendorSites(..., false)
    // matches by SITE_CODE, so a SITE_CODE change in Oracle made the promotion miss the
    // existing G row and INSERT a duplicate (G_VENDOR_SITES001 unique index allows it because
    // the new SITE_CODE differs from the old). siteCode is still passed so the not-found path
    // populates a fresh row correctly. queryList + ORDER BY PK DESC instead of querySingle so
    // any leftover duplicates from runs that pre-date this fix don't blow up with
    // NonUniqueResultException — we apply the update to the most recent row.
    public GVendorSites getGVendorSitesByHostSiteId(String businessUnit, String vNumber,
                                                    String siteCode, String hostSiteId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", vNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostSiteId", hostSiteId));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "GVendorSitesPk"));

        List<GVendorSites> result = queryList(GVendorSites.class, conditions, orders, session);
        if (result == null || result.isEmpty()) {
            GVendorSites vendorSites = new GVendorSites();
            vendorSites.setVNumber(vNumber);
            vendorSites.setBusinessUnit(businessUnit);
            vendorSites.setSiteCode(siteCode);
            vendorSites.setHostSiteId(hostSiteId);
            vendorSites.setRStatus("A");
            return vendorSites;
        }
        return result.get(0);
    }

    public List<GVendor> getVendorsByParentNumber(String vNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "parentVNumber", vNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GVendor.class, conditions, session);
    }

    private void validateVendor(StgVendor stgVendor, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
            ClassValidationDTO validationDto = new ClassValidationDTO(stgVendor, logId, agentInfo, currentTime, logs);
            stgVendor.validateAllStringColumns(validationDto);
        }

    private void validateVendorSites(StgVendorSites stgVendorSites, long logId, AgentInfoDTO agentInfo,
                                     List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgVendorSites, logId, agentInfo, currentTime, logs);
        stgVendorSites.validateAllStringColumns(validationDto);
    }

    public Boolean updateOrSaveObject(Object object) {
        Boolean isSuccess = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            session.saveOrUpdate(object);
            tx.commit();
            isSuccess = true;
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }
}
