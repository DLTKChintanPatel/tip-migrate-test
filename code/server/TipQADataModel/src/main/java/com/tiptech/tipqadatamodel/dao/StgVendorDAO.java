// LINT_TAG DBBD61F5BC53C30E163F0F96595E5EEC6E701BCF7978016C5FD2EEE8645836FE
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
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
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.springframework.transaction.annotation.Transactional;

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
                        "Saved Vendor: " + stgVendor.getvNumber(),logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgVendor.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Vendor: " + stgVendor.getvNumber() + "; Exception: " + e.getMessage(), logs);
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
        Date currentTime = dateUtils.getCurrentDBDate();
        stgVendor.setvNumber(stgVendor.validate("V_NUMBER", stgVendor.getvNumber(),30, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendor.setvName(stgVendor.validate("V_NAME",stgVendor.getvName(),80,false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendor.setParentVNumber(stgVendor.validate("PARENT_V_NUMBER",stgVendor.getParentVNumber(),30,false,logId,agentInfo,agentLog, currentTime, logs));
        stgVendor.setSubtierType(stgVendor.validate("SUBTIER_TYPE", stgVendor.getSubtierType(),1,false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendor.setvType(stgVendor.validate("V_TYPE", stgVendor.getvType(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendor.setrStatus(stgVendor.validate("R_STATUS", stgVendor.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendor.setBusinessUnit(stgVendor.validate("BUSINESS_UNIT", stgVendor.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendor.setTransType(stgVendor.validate("TRANS_TYPE", stgVendor.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendor.setHostMrpType(stgVendor.validate("HOST_MRP_TYPE", stgVendor.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendor.setHostOrganization(stgVendor.validate("HOST_ORGANIZATION", stgVendor.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
    }

    private void validateVendorSites(StgVendorSites stgVendorSites, long logId, AgentInfoDTO agentInfo,
                                     List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgVendorSites.setvNumber(stgVendorSites.validate("V_NUMBER", stgVendorSites.getvNumber(), 30, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setSiteCode(stgVendorSites.validate("SITE_CODE", stgVendorSites.getSiteCode(), 15, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setAdd1(stgVendorSites.validate("ADD1", stgVendorSites.getAdd1(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setAdd2(stgVendorSites.validate("ADD2", stgVendorSites.getAdd2(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setAdd3(stgVendorSites.validate("ADD3", stgVendorSites.getAdd3(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setCity(stgVendorSites.validate("CITY", stgVendorSites.getCity(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setState(stgVendorSites.validate("STATE", stgVendorSites.getState(), 2, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setZip(stgVendorSites.validate("ZIP", stgVendorSites.getZip(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setFax(stgVendorSites.validate("FAX", stgVendorSites.getFax(), 32, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setWww(stgVendorSites.validate("WWW", stgVendorSites.getWww(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setProvince(stgVendorSites.validate("PROVINCE", stgVendorSites.getProvince(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setCounty(stgVendorSites.validate("COUNTY", stgVendorSites.getCounty(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setCountry(stgVendorSites.validate("COUNTRY", stgVendorSites.getCountry(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setPhone(stgVendorSites.validate("PHONE", stgVendorSites.getPhone(), 32, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setContact1(stgVendorSites.validate("CONTACT1", stgVendorSites.getContact1(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setContact1Phone(stgVendorSites.validate("CONTACT1_PHONE", stgVendorSites.getContact1Phone(), 32, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setContact1Email(stgVendorSites.validate("CONTACT1_EMAIL", stgVendorSites.getContact1Email(), 100, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setContact2(stgVendorSites.validate("CONTACT2", stgVendorSites.getContact2(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setContact2Phone(stgVendorSites.validate("CONTACT2_PHONE", stgVendorSites.getContact2Phone(), 32, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setContact2Email(stgVendorSites.validate("CONTACT2_EMAIL", stgVendorSites.getContact2Email(), 100, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setUseForReports(stgVendorSites.validate("USE_FOR_REPORTS", stgVendorSites.getUseForReports(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setrStatus(stgVendorSites.validate("R_STATUS", stgVendorSites.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setAdd4(stgVendorSites.validate("ADD4", stgVendorSites.getAdd4(), 35, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setAdd5(stgVendorSites.validate("ADD5", stgVendorSites.getAdd5(), 35, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setAdd6(stgVendorSites.validate("ADD6", stgVendorSites.getAdd6(), 35, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setvName2(stgVendorSites.validate("V_NAME_2", stgVendorSites.getvName2(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setTransType(stgVendorSites.validate("TRANS_TYPE", stgVendorSites.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgVendorSites.setBusinessUnit(stgVendorSites.validate("BUSINESS_UNIT", stgVendorSites.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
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
