// LINT_TAG 2EB5D6CE00C237A1A5686400E6CC40F129DEC5AF1269ECBF141CE25C389BC571
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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


/**
 * @author touhid
 */
@Repository(value = "StgAslDAO")
public class StgAslDAO implements StgDao<StgAsl, SrPartNumberStatus> {
    private final SessionFactory factory;

    @Autowired
    private AgentLog agentLog;
    
    @Autowired
    private DateUtils dateUtils;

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
        
        Session session = factory.getCurrentSession();
        try {
            validateAsl(asl, logId, agentInfo, logs);
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                if (isNewRecord) {
                    session.save(asl);
                } else {
                    session.update(asl);
                }
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved asl: " + asl.getId()));
                response = true;
            }
        } catch (Exception e) {
            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(),
                                    String.format("Error in ASL Agent: (%s, %s, %s, %s); %s",
                                            asl.getSiteCode(),
                                            asl.getCommodityCode(),
                                            asl.getPartNumber(),
                                            asl.getSupplierNumber(),
                                            e.getMessage()
                                    )));
        }

        return response;
    }

    private void validateAsl(StgAsl stgAsl, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgAsl.setSupplierNumber(stgAsl.validate("SUPPLIER_NUMBER", stgAsl.getSupplierNumber(), 30, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAsl.setSiteCode(stgAsl.validate("SITE_CODE", stgAsl.getSiteCode(), 15, false, logId, agentInfo, agentLog, currentTime, logs));
        stgAsl.setPartNumber(stgAsl.validate("PART_NUMBER", stgAsl.getPartNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        stgAsl.setTransType(stgAsl.validate("TRANS_TYPE", stgAsl.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAsl.setrStatus(stgAsl.validate("R_STATUS", stgAsl.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAsl.setBusinessUnit(stgAsl.validate("BUSINESS_UNIT", stgAsl.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgAsl.setHostMrpType(stgAsl.validate("HOST_MRP_TYPE", stgAsl.getHostMrpType(), 7, false, logId, agentInfo, agentLog, currentTime, logs));
        stgAsl.setHostOrganization(stgAsl.validate("HOST_ORGANIZATION", stgAsl.getHostOrganization(), 7, false, logId, agentInfo, agentLog, currentTime, logs));
    }

    public List<StgAsl> getAslList(String businessUnit){

        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAsl.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgAsl> response = (List<StgAsl>) cr.list();
        return response;
    }
}


