// LINT_TAG 81E7455F10085E6A9D072129AC8638B7E6A1B14AE548A08E1E20F3BE634BC9E8
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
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

    public Boolean saveVendor(StgVendor stgVendor,  Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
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
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Vendor: " + stgVendor.getStgVendorSn());
            }
            response = true;
        }
        catch (Exception e) {
            stgVendor.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Vendor: " +  stgVendor.getvNumber() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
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

    public Boolean saveVendorSites(StgVendorSites stgVendorSites,  Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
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
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved VendorSites: " + stgVendorSites.getvNumber());
            }
            response = true;
        }
        catch (Exception e) {
            stgVendorSites.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved VendorSites: " +  stgVendorSites.getvNumber() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

        return response;
    }

    public GVendorSites getGVendorSites(String businessUnit, String vNumber, String siteCode ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendorSites.class);
        cr.add(Restrictions.eq("VNumber", vNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("siteCode", siteCode));
        GVendorSites vendorSites = (GVendorSites) cr.uniqueResult();
        if(Objects.isNull(vendorSites)) {
            vendorSites = new GVendorSites();
            vendorSites.setVNumber(vNumber);
            vendorSites.setBusinessUnit(businessUnit);
            vendorSites.setSiteCode(siteCode);
            vendorSites.setRStatus("A");
        }
        return vendorSites;
    }
}
