// LINT_TAG 4F2C2D31762031DF8EBC6320B2CDB5084E4DFA24A6BC53D2AF79AEB61BC9FC2D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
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

    @Transactional
    public Boolean saveVendor(StgVendor stgVendor, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateVendor(stgVendor, logId, agentInfo);
            if (stgVendor.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgVendor);
                }
                else{
                    session.update(stgVendor);
                }

                tx.commit();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved Vendor: " + stgVendor.getvNumber()));
            }
            response = true;
        }
        catch (Exception e) {
            stgVendor.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved Vendor: " + stgVendor.getvNumber() + "; Exception: " + e.getMessage()));
            if (tx != null) {
                tx.rollback();
            }
            session.close();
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

    @Transactional
    public Boolean saveVendorSites(StgVendorSites stgVendorSites,  Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateVendorSites(stgVendorSites, logId, agentInfo);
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
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved VendorSites: " + stgVendorSites.getvNumber() + "; Site Code: " + stgVendorSites.getSiteCode()));
            }
            response = true;
        }
        catch (Exception e) {
            stgVendorSites.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved VendorSites: " + stgVendorSites.getvNumber() + "; Site Code: " + stgVendorSites.getSiteCode() + "; Exception: " + e.getMessage()));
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
        if(isSiteId) {
            cr.add(Restrictions.eq("siteCode", siteCodeOrHostSiteId));
        } else {
            cr.add(Restrictions.eq("hostSiteId", siteCodeOrHostSiteId));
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

    public StgVendorSites getVendorSite(String vNumber, String siteCode, String vendorSiteId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgVendorSites.class);
        cr.add(Restrictions.eq("vNumber", vNumber));
        cr.add(Restrictions.eq("siteCode",siteCode));
        cr.add(Restrictions.eq("hostSiteId",vendorSiteId));

        return (StgVendorSites) cr.uniqueResult();
    }

    public List<GVendor> getVendorsByParentNumber(String vNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("parentVNumber", vNumber));
        List<GVendor> response = (List<GVendor>) cr.list();
        return response;
    }

    private void validateVendor(StgVendor stgVendor, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        stgVendor.setvNumber(stgVendor.validate("V_NUMBER", stgVendor.getvNumber(),30, true, logId, agentInfo, agentLog));
        stgVendor.setvName(stgVendor.validate("V_NAME",stgVendor.getvName(),80,false, logId, agentInfo, agentLog));
        stgVendor.setParentVNumber(stgVendor.validate("PARENT_V_NUMBER",stgVendor.getParentVNumber(),30,false,logId,agentInfo,agentLog));
        stgVendor.setSubtierType(stgVendor.validate("SUBTIER_TYPE", stgVendor.getSubtierType(),1,false, logId, agentInfo, agentLog));
        stgVendor.setvType(stgVendor.validate("V_TYPE", stgVendor.getvType(), 25, false, logId, agentInfo, agentLog));
        stgVendor.setrStatus(stgVendor.validate("R_STATUS", stgVendor.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgVendor.setBusinessUnit(stgVendor.validate("BUSINESS_UNIT", stgVendor.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgVendor.setTransType(stgVendor.validate("TRANS_TYPE", stgVendor.getTransType(), 1, true, logId, agentInfo, agentLog));
        stgVendor.setHostMrpType(stgVendor.validate("HOST_MRP_TYPE", stgVendor.getHostMrpType(), 12, false, logId, agentInfo, agentLog));
        stgVendor.setHostOrganization(stgVendor.validate("HOST_ORGANIZATION", stgVendor.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
    }

    private void validateVendorSites(StgVendorSites stgVendorSites, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        stgVendorSites.setvNumber(stgVendorSites.validate("V_NUMBER", stgVendorSites.getvNumber(), 30, true, logId, agentInfo, agentLog));
        stgVendorSites.setSiteCode(stgVendorSites.validate("SITE_CODE", stgVendorSites.getSiteCode(), 15, true, logId, agentInfo, agentLog));
        stgVendorSites.setAdd1(stgVendorSites.validate("ADD1", stgVendorSites.getAdd1(), 80, false, logId, agentInfo, agentLog));
        stgVendorSites.setAdd2(stgVendorSites.validate("ADD2", stgVendorSites.getAdd2(), 80, false, logId, agentInfo, agentLog));
        stgVendorSites.setAdd3(stgVendorSites.validate("ADD3", stgVendorSites.getAdd3(), 80, false, logId, agentInfo, agentLog));
        stgVendorSites.setCity(stgVendorSites.validate("CITY", stgVendorSites.getCity(), 30, false, logId, agentInfo, agentLog));
        stgVendorSites.setState(stgVendorSites.validate("STATE", stgVendorSites.getState(), 2, false, logId, agentInfo, agentLog));
        stgVendorSites.setZip(stgVendorSites.validate("ZIP", stgVendorSites.getZip(), 20, false, logId, agentInfo, agentLog));
        stgVendorSites.setFax(stgVendorSites.validate("FAX", stgVendorSites.getFax(), 32, false, logId, agentInfo, agentLog));
        stgVendorSites.setWww(stgVendorSites.validate("WWW", stgVendorSites.getWww(), 80, false, logId, agentInfo, agentLog));
        stgVendorSites.setProvince(stgVendorSites.validate("PROVINCE", stgVendorSites.getProvince(), 25, false, logId, agentInfo, agentLog));
        stgVendorSites.setCounty(stgVendorSites.validate("COUNTY", stgVendorSites.getCounty(), 25, false, logId, agentInfo, agentLog));
        stgVendorSites.setCountry(stgVendorSites.validate("COUNTRY", stgVendorSites.getCountry(), 30, false, logId, agentInfo, agentLog));
        stgVendorSites.setPhone(stgVendorSites.validate("PHONE", stgVendorSites.getPhone(), 32, false, logId, agentInfo, agentLog));
        stgVendorSites.setContact1(stgVendorSites.validate("CONTACT1", stgVendorSites.getContact1(), 80, false, logId, agentInfo, agentLog));
        stgVendorSites.setContact1Phone(stgVendorSites.validate("CONTACT1_PHONE", stgVendorSites.getContact1Phone(), 32, false, logId, agentInfo, agentLog));
        stgVendorSites.setContact1Email(stgVendorSites.validate("CONTACT1_EMAIL", stgVendorSites.getContact1Email(), 100, false, logId, agentInfo, agentLog));
        stgVendorSites.setContact2(stgVendorSites.validate("CONTACT2", stgVendorSites.getContact2(), 80, false, logId, agentInfo, agentLog));
        stgVendorSites.setContact2Phone(stgVendorSites.validate("CONTACT2_PHONE", stgVendorSites.getContact2Phone(), 32, false, logId, agentInfo, agentLog));
        stgVendorSites.setContact2Email(stgVendorSites.validate("CONTACT2_EMAIL", stgVendorSites.getContact2Email(), 100, false, logId, agentInfo, agentLog));
        stgVendorSites.setUseForReports(stgVendorSites.validate("USE_FOR_REPORTS", stgVendorSites.getUseForReports(), 1, false, logId, agentInfo, agentLog));
        stgVendorSites.setrStatus(stgVendorSites.validate("R_STATUS", stgVendorSites.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgVendorSites.setAdd4(stgVendorSites.validate("ADD4", stgVendorSites.getAdd4(), 35, false, logId, agentInfo, agentLog));
        stgVendorSites.setAdd5(stgVendorSites.validate("ADD5", stgVendorSites.getAdd5(), 35, false, logId, agentInfo, agentLog));
        stgVendorSites.setAdd6(stgVendorSites.validate("ADD6", stgVendorSites.getAdd6(), 35, false, logId, agentInfo, agentLog));
        stgVendorSites.setvName2(stgVendorSites.validate("V_NAME_2", stgVendorSites.getvName2(), 80, false, logId, agentInfo, agentLog));
        stgVendorSites.setTransType(stgVendorSites.validate("TRANS_TYPE", stgVendorSites.getTransType(), 1, true, logId, agentInfo, agentLog));
        stgVendorSites.setBusinessUnit(stgVendorSites.validate("BUSINESS_UNIT", stgVendorSites.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
    }

}
