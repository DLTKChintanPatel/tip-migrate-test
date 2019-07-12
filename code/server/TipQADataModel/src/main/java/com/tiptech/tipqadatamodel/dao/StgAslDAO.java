// LINT_TAG 556E13FBE4F4607A88C9CAB68DCDD3D7643DF70F83D4F3CE1CB43A60F46B7157
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.sql.SQLException;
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
        cr.add(Restrictions.in("transactionType", transType));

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

    public Boolean saveASL(StgAsl asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;


        Session s = factory.getCurrentSession();
        try {
            validateAsl(asl, logId, agentInfo);
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = s.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    s.save(asl);
                } else {
                    s.update(asl);
                }

                tx.commit();
                s.close();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved asl: " + asl.getId()));
            }
            response = true;
        } catch (Exception e) {
            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved asl: " + asl.getSupplierNumber() + asl.getPartNumber() + asl.getCommodityCode() + asl.getSiteCode()
                            + "; Exception: " + e.getMessage()));
            if (tx != null) {
                tx.rollback();
            }
            s.close();
            throw e;
        }

        return response;
    }

    private void validateAsl(StgAsl stgAsl, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        stgAsl.setSupplierNumber(stgAsl.validate("SUPPLIER_NUMBER", stgAsl.getSupplierNumber(), 30, true, logId, agentInfo, agentLog));
        stgAsl.setSiteCode(stgAsl.validate("SITE_CODE", stgAsl.getSiteCode(), 15, false, logId, agentInfo, agentLog));
        stgAsl.setPartNumber(stgAsl.validate("PART_NUMBER", stgAsl.getPartNumber(), 50, true, logId, agentInfo, agentLog));
        stgAsl.setTransactionType(stgAsl.validate("TRANSACTION_TYPE", stgAsl.getTransactionType(), 1, true, logId, agentInfo, agentLog));
        stgAsl.setrStatus(stgAsl.validate("R_STATUS", stgAsl.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgAsl.setBusinessUnit(stgAsl.validate("BUSINESS_UNIT", stgAsl.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgAsl.setHostMrpType(stgAsl.validate("HOST_MRP_TYPE", stgAsl.getHostMrpType(), 7, false, logId, agentInfo, agentLog));
        stgAsl.setHostOrganization(stgAsl.validate("HOST_ORGANIZATION", stgAsl.getHostOrganization(), 7, false, logId, agentInfo, agentLog));
    }
}


