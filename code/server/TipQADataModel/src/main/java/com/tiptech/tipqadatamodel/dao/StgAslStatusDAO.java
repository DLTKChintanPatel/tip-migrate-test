// LINT_TAG 21B47F1F68EF24EB58C41A4EB1B656B52443105AB23D363F9EF30E439A19B07B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
import org.hibernate.Transaction;

/**
 * @author touhid
 */
@Repository(value = "StgAslStatusDAO")
public class StgAslStatusDAO implements StgDao<StgAslStatus, SrValidStatus> {
    private final SessionFactory factory;
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    public StgAslStatusDAO(SessionFactory factory) {
        this.factory = factory;
    }

    @Override
    public SrValidStatus getById(long id, String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srPartNumberStatusPk", id));
        return (SrValidStatus) cr.uniqueResult();

    }

    @Override
    public List<StgAslStatus> getList(String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAslStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transactionType", "A"));
        return (List<StgAslStatus>) cr.list();
    }

    @Override
    public void save(SrValidStatus b) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(b);
    }

    @Override
    public void create(StgAslStatus e) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(e);
    }

    @Override
    public void update(StgAslStatus e) throws Exception {
        Session session = factory.getCurrentSession();
        session.update(e);
    }

    public Boolean saveASLStatus(StgAslStatus asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;


        Session session = factory.openSession();
        try {
            validateAslStatus(asl, logId, agentInfo);
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(asl);
                } else {
                    session.update(asl);
                }

                tx.commit();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved asl status: " + asl.getStatusCode()));
            }
            response = true;
        } catch (Exception e) {
            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved asl status: " + asl.getStatusCode() + "; Exception: " + e.getMessage()));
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

    private void validateAslStatus(StgAslStatus stgAslStatus, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        stgAslStatus.setStatusCode(stgAslStatus.validate("STATUS_CODE", stgAslStatus.getStatusCode(), 1, false, logId, agentInfo, agentLog));
        stgAslStatus.setSupplierStatus(stgAslStatus.validate("STATUS", stgAslStatus.getSupplierStatus(), 20, false, logId, agentInfo, agentLog));
        stgAslStatus.setStatusDescription(stgAslStatus.validate("STATUS_DESC", stgAslStatus.getStatusDescription(), 30, false, logId, agentInfo, agentLog));
        stgAslStatus.setTransactionType(stgAslStatus.validate("TRANSACTION_TYPE", stgAslStatus.getTransactionType(), 1, true, logId, agentInfo, agentLog));
        stgAslStatus.setrStatus(stgAslStatus.validate("R_STATUS", stgAslStatus.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgAslStatus.setBusinessUnit(stgAslStatus.validate("BUSINESS_UNIT", stgAslStatus.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgAslStatus.setHostMrpType(stgAslStatus.validate("HOST_MRP_TYPE", stgAslStatus.getHostMrpType(), 7, false, logId, agentInfo, agentLog));
        stgAslStatus.setHostOrganization(stgAslStatus.validate("HOST_ORGANIZATION", stgAslStatus.getHostOrganization(), 7, false, logId, agentInfo, agentLog));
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
