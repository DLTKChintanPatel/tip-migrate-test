// LINT_TAG 31001D57AE21596EB7E51F257D54BEEF3453001FD14985A918A3D5799A143EC6
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;


/**
 * @author touhid
 */
@Repository(value = "StgAslDAO")
public class StgAslDAO implements StgDao<StgAsl, SrPartNumberStatus> {
    private final SessionFactory factory;

    @Autowired
    private AgentLog agentLog;
    @Autowired
    public StgAslDAO(SessionFactory factory) {
        this.factory = factory;
    }

    @Override
    public SrPartNumberStatus getById(long id, String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPartNumberStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srPartNumberStatusPk", id));
        return (SrPartNumberStatus) cr.uniqueResult();
    }

    @Override
    public List<StgAsl> getList(String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAsl.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        return (List<StgAsl>) cr.list();
    }

    @Override
    public void save(SrPartNumberStatus b) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(b);
    }

    @Override
    public void create(StgAsl e) {
        Session session = factory.getCurrentSession();
        session.save(e);
    }

    @Override
    public void update(StgAsl e) {
        Session session = factory.getCurrentSession();
        session.update(e);
    }

    public Boolean saveASL(StgAsl asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;


        Session session = factory.openSession();
        try {
            validateAsl(asl, logId, agentInfo);
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(asl);
                }
                else{
                    session.update(asl);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved asl: " + asl.getId());
            }
            response = true;
        }
        catch (Exception e) {
            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved asl: " + asl.getId()+ "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

        return response;
    }

    public Boolean saveASLStatus(StgAslStatus asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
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
                }
                else{
                    session.update(asl);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved asl status: " + asl.getId());
            }
            response = true;
        }
        catch (Exception e) {
            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved asl status: " + asl.getId()+ "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

        return response;
    }
    
    private void validateAsl(StgAsl stgAsl, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        stgAsl.setSupplierNumber(stgAsl.validate("SUPPLIER_NUMBER", stgAsl.getSupplierNumber(), 30, true, logId, agentInfo, agentLog));
        stgAsl.setSiteCode(stgAsl.validate("SITE_CODE", stgAsl.getSiteCode(), 15, false, logId, agentInfo, agentLog));
        stgAsl.setPartNumber(stgAsl.validate("PART_NUMBER", stgAsl.getPartNumber(), 50, true, logId, agentInfo, agentLog));
        stgAsl.setSupplierStatus(stgAsl.validate("SUPPLIER_STATUS", stgAsl.getSupplierStatus(), 20, true, logId, agentInfo, agentLog));
        stgAsl.setTransactionType(stgAsl.validate("TRANSACTION_TYPE", stgAsl.getTransactionType(), 1, true, logId, agentInfo, agentLog));
        stgAsl.setrStatus(stgAsl.validate("R_STATUS", stgAsl.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgAsl.setBusinessUnit(stgAsl.validate("BUSINESS_UNIT", stgAsl.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgAsl.setHostMrpType(stgAsl.validate("HOST_MRP_TYPE", stgAsl.getHostMrpType(), 7, false, logId, agentInfo, agentLog));
        stgAsl.setHostOrganization(stgAsl.validate("HOST_ORGANIZATION", stgAsl.getHostOrganization(), 7, false, logId, agentInfo, agentLog));
    }
    
    private void validateAslStatus(StgAslStatus stgAslStatus, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        stgAslStatus.setStatusCode(stgAslStatus.validate("STATUS_CODE", stgAslStatus.getStatusCode(), 1, false, logId, agentInfo, agentLog));
        stgAslStatus.setSupplierStatus(stgAslStatus.validate("SUPPLIER_STATUS", stgAslStatus.getSupplierStatus(), 20, false, logId, agentInfo, agentLog));
        stgAslStatus.setStatusDescription(stgAslStatus.validate("STATUS_DESCRIPTION", stgAslStatus.getStatusDescription(), 30, false, logId, agentInfo, agentLog));
        stgAslStatus.setTransactionType(stgAslStatus.validate("TRANSACTION_TYPE", stgAslStatus.getTransactionType(), 1, true, logId, agentInfo, agentLog));
        stgAslStatus.setrStatus(stgAslStatus.validate("R_STATUS", stgAslStatus.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgAslStatus.setBusinessUnit(stgAslStatus.validate("BUSINESS_UNIT", stgAslStatus.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgAslStatus.setHostMrpType(stgAslStatus.validate("HOST_MRP_TYPE", stgAslStatus.getHostMrpType(), 7, false, logId, agentInfo, agentLog));
        stgAslStatus.setHostOrganization(stgAslStatus.validate("HOST_ORGANIZATION", stgAslStatus.getHostOrganization(), 7, false, logId, agentInfo, agentLog));
    }
}


