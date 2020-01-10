// LINT_TAG 9C788C87F0BA8B8046C0DBBC593F4F36C5A75A7C5D43287DC06FC3EAAD6457E7
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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
import java.util.Date;
import java.util.List;


/**
 * @author touhid
 */
@Repository(value = "StgAslDAO")
@Transactional
public class StgAslDAO  {

    @Autowired
    private AgentLog agentLog;
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private SessionFactory factory;

    public SrPartNumberStatus getById(long id, String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPartNumberStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srPartNumberStatusPk", id));
        return (SrPartNumberStatus) cr.uniqueResult();
    }

    public List<StgAsl> getList(String businessUnit) {
        Session session = factory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAsl.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transactionType", transType));

        return (List<StgAsl>) cr.list();
    }

    public void save(SrPartNumberStatus b) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(b);
    }

    public void create(StgAsl e) {
        Session session = factory.getCurrentSession();
        session.save(e);
    }

    public void update(StgAsl e) {
        Session session = factory.getCurrentSession();
        session.update(e);
    }

    public Boolean saveASL(StgAsl asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        
        Session session = factory.openSession();
        Transaction tx = null;
        try {
            validateAsl(asl, logId, agentInfo, logs);
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(asl);
                } else {
                    session.update(asl);
                }
                tx.commit();
                
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved asl: "+  asl.getId());
                    
                response = true;
            }
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, String.format("Error in ASL Agent: (%s, %s, %s, %s); %s",
                                            asl.getSiteCode(),
                                            asl.getCommodityCode(),
                                            asl.getPartNumber(),
                                            asl.getSupplierNumber(),
                                            e.getMessage()
                                    ), stackTrace);
            
        } finally {
            session.close();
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

    public Boolean saveOrUpdateAslObjects(Object object) {
        Boolean response = false;
        Session session = factory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(object);
            tx.commit();
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

}


