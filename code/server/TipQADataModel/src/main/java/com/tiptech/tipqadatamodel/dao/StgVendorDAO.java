// LINT_TAG 524A171E2B519574EC67AA519DDF7227760D19F1423ADBFB0C89A84DCD2C3FE9
package com.tiptech.tipqadatamodel.dao;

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
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;

@Repository(value = "StgVendorDAO")
@Transactional
public class StgVendorDAO {
    final static Logger logger = LogManager.getLogger(StgVendor.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgVendor> getVendors(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgVendor.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgVendor> response = (List<StgVendor>) cr.list();
        return response;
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Vendor: " + stgVendor.getVNumber(),logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgVendor,logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgVendor.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("VNumber", vNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GVendor vendor = (GVendor) cr.uniqueResult();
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
        Criteria cr = session.createCriteria(StgVendorSites.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgVendorSites> response = (List<StgVendorSites>) cr.list();
        return response;
    }

    public List<StgVendorSites> getVendorSites(String businessUnit, String vNumber){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgVendorSites.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("vNumber", vNumber));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgVendorSites> response = (List<StgVendorSites>) cr.list();
        return response;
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved VendorSites: " + stgVendorSites.getvNumber() + "; Site Code: "
                                + stgVendorSites.getSiteCode(),logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgVendorSites,logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgVendorSites.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
        Criteria cr = session.createCriteria(GVendorSites.class);
        cr.add(Restrictions.eq("VNumber", vNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!isSiteId) {
            cr.add(Restrictions.eq("siteCode", siteCodeOrHostSiteId));
        } else {
            cr.add(Restrictions.eq("hostSiteId", siteCodeOrHostSiteId)); // never reaching this block in our current implementation
        }
        GVendorSites vendorSites = (GVendorSites) cr.uniqueResult();
        if(Objects.isNull(vendorSites)) {
            vendorSites = new GVendorSites();
            vendorSites.setVNumber(vNumber);
            vendorSites.setBusinessUnit(businessUnit);
            vendorSites.setSiteCode(siteCodeOrHostSiteId);
            vendorSites.setRStatus("A");
        }
        return vendorSites;
    }

     public StgVendorSites getVendorSite(String vNumber, String siteCode, String vendorSiteId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgVendorSites.class);
        cr.add(Restrictions.eq("vNumber", vNumber));
        cr.add(Restrictions.eq("siteCode",siteCode));
        cr.add(Restrictions.eq("hostSiteId",vendorSiteId));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder(Order.desc("vendorSitesId"));
       

        List<StgVendorSites> result = (List<StgVendorSites>)cr.list();
        if(result.size()== 0){
            return null;
        }  
        return (StgVendorSites) result.get(0);
    }

    public List<GVendor> getVendorsByParentNumber(String vNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("parentVNumber", vNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<GVendor> response = (List<GVendor>) cr.list();
        return response;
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
