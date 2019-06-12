// LINT_TAG A3EF00FBB16D107BA5EC8CFBE8AB557A1CCEB53F5F3A8E7F582BB6A1F1121792
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgContract;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "StgContractDAO")
@Transactional
public class StgContractDAO {
    
    final static Logger logger = LogManager.getLogger(StgContractDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public GContract getContract(String businessUnit, String contractName){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("contract", contractName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GContract contract = (GContract) cr.uniqueResult();   
        if (Objects.isNull(contract)) {
            contract = new GContract();
            contract.setContract(contractName);
            contract.setBusinessUnit(businessUnit);
            
            //defaults for new record
            contract.setRStatus("A");
        }
        return contract;
    }
    
    public List<StgContract> getContracts(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgContract.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        List<StgContract> response = (List<StgContract>) cr.list();
        return response;
    }
    
//    //This can be moved to intBaseDAO, maybe?
//    public long getNextId(String businessUnit) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(StgCommCode.class);
//        cr.setProjection(Projections.max("intCommodityCodeSn"));
//
//        Long maxId = (Long) cr.uniqueResult();
//        long response = (isNull(maxId)) ? 1 : maxId + 1;
//        return response;
//    }
    
    private void validateContract(StgContract contract, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        
        contract.setrStatus(contract.validate("R_STATUS", contract.getProjectDesc(), 60, false, logId, agentInfo, agentLog));
        contract.setrStatus(contract.validate("CONTRACT", contract.getContract(), 130, false, logId, agentInfo, agentLog));
        contract.setrStatus(contract.validate("PRIORITY_RATING", contract.getPriorityRating(), 30, false, logId, agentInfo, agentLog));
        contract.setrStatus(contract.validate("BUSINESS_UNIT", contract.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        contract.setrStatus(contract.validate("TRANS_TYPE", contract.getTransType(), 1, true, logId, agentInfo, agentLog));
        contract.setrStatus(contract.validate("HOST_MRP_TYPE", contract.getHostMrpType(), 12, false, logId, agentInfo, agentLog));
        contract.setrStatus(contract.validate("HOST_ORGANIZATION", contract.getHostOrganization(), 10, true, logId, agentInfo, agentLog));
        contract.setrStatus(contract.validate("PROJECT", contract.getProject(), 50, true, logId, agentInfo, agentLog));
        contract.setrStatus(contract.validate("PROJECT_DESC", contract.getProjectDesc(), 60, false, logId, agentInfo, agentLog));
    }

    public Boolean saveContract(StgContract contract, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        
        Session session = sessionFactory.openSession();
        try {
            validateContract(contract, logId, agentInfo);
            if (contract.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(contract);
                }
                else{
                    session.update(contract);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, 
                        "Saved contract: ");
            }
            response = true;
        } 
        catch (Exception e) {
            contract.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved contract: " + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return response;
    }
    
}
