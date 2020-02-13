// LINT_TAG BB472E33C5CFE1D486C123D93D937C8B24F155006B38700A59486B53DA5F1896
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * @author touhid
 */
@Repository(value = "StgAslStatusDAO")
@Transactional
public class StgAslStatusDAO {

    @Autowired
    private AgentLog agentLog;
    
    @Autowired
    private DateUtils dateUtils;

   @Autowired
   private SessionFactory factory;

    public SrValidStatus getById(long id, String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srPartNumberStatusPk", id));
        return (SrValidStatus) cr.uniqueResult();

    }

    public List<StgAslStatus> getList(String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAslStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        return (List<StgAslStatus>) cr.list();
    }

    public void save(SrValidStatus b) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(b);
    }

    public void create(StgAslStatus e) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(e);
    }

    public void update(StgAslStatus e) throws Exception {
        Session session = factory.getCurrentSession();
        session.update(e);
    }

    public Boolean saveASLStatus(StgAslStatus asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;

        Session session = factory.openSession();
        Transaction tx = null;
        try {
            validateAslStatus(asl, logId, agentInfo, logs);
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(asl);
                } else {
                    session.update(asl);
                }
                tx.commit();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved asl status: "+ asl.getSupplierStatus());
            }
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }

            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,String.format("Save stg asl status: (%s, %s); Exception: %s",
                            asl.getStatusCode(),
                            asl.getSupplierStatus(),
                            e.getMessage()), stackTrace);
        } finally {
            session.close();
        }

        return response;
    }

    private void validateAslStatus(StgAslStatus stgAslStatus, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgAslStatus.setStatusCode(stgAslStatus.validate("STATUS_CODE", stgAslStatus.getStatusCode(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        stgAslStatus.setSupplierStatus(stgAslStatus.validate("STATUS", stgAslStatus.getSupplierStatus(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgAslStatus.setStatusDescription(stgAslStatus.validate("STATUS_DESC", stgAslStatus.getStatusDescription(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        stgAslStatus.setTransactionType(stgAslStatus.validate("TRANSACTION_TYPE", stgAslStatus.getTransactionType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAslStatus.setrStatus(stgAslStatus.validate("R_STATUS", stgAslStatus.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAslStatus.setTransType(stgAslStatus.validate("TRANS_TYPE", stgAslStatus.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAslStatus.setBusinessUnit(stgAslStatus.validate("BUSINESS_UNIT", stgAslStatus.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAslStatus.setHostMrpType(stgAslStatus.validate("HOST_MRP_TYPE", stgAslStatus.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAslStatus.setHostOrganization(stgAslStatus.validate("HOST_ORGANIZATION", stgAslStatus.getHostOrganization(), 7, false, logId, agentInfo, agentLog, currentTime, logs));
    }
    
    public SrValidStatus getSrValidStatus(String statusCode, String supplierStatus, String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("statusCode", statusCode));
        cr.add(Restrictions.eq("supplierStatus", supplierStatus));
        List<SrValidStatus> result = cr.list();
        SrValidStatus response = new SrValidStatus();
        if(result != null && !result.isEmpty()) {
            response = result.get(0);
        } else {
            response.setRStatus("A");
            response.setAppliesToCommodity("T");
            response.setAppliesToPart("T");
            response.setAppliesToSupplier("T");
            response.setTipDefault("F");
        }
        return response;
    }
}
