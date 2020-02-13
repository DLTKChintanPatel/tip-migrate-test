// LINT_TAG 5BC0A3C6876439DAFF6F0C9CF06CF4C7C41B5836FEBE4B2AE527660C69F66A49
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "StgCommCodeDAO")
@Transactional
public class StgCommCodeDAO {
    
    final static Logger logger = LogManager.getLogger(StgCommCodeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;
    
    public List<StgCommCode> getCommodities(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgCommCode.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgCommCode> response = (List<StgCommCode>) cr.list();
        return response;
    }
    
//    //This can be moved to StgBaseDAO, maybe?
//    public long getNextId(String businessUnit) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(StgCommCode.class);
//        cr.setProjection(Projections.max("intCommodityCodeSn"));
//
//        Long maxId = (Long) cr.uniqueResult();
//        long response = (isNull(maxId)) ? 1 : maxId + 1;
//        return response;
//    }

    public Boolean saveCommodityCode(StgCommCode commCode, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        
        Session session = sessionFactory.openSession();
        try {
            validateCommodity(commCode, logId, agentInfo, logs);
            if (commCode.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(commCode);
                }
                else{
                    session.update(commCode);
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved commodity: " + commCode.getCommRefNum(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            commCode.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved commodity: " + commCode.getCommRefNum() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;

        } finally {
            session.close();
        }
        
        return response;
    }
    
    public boolean updateOpportunityCount(StgCommCode commCode) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("UPDATE G_ITEM_MASTER SET RECEIVING_OPPORTUNITY_COUNT = :roc ");
        sb.append("WHERE (COMM_REF_NUM = :commodityCode) and (RECEIVING_OPPORTUNITY_COUNT is null) and (BUSINESS_UNIT = :businessUnit)");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("roc", 1);  //default 1
        query.setParameter("commodityCode", commCode.getCommRefNum());
        query.setParameter("businessUnit", commCode.getBusinessUnit());
        query.executeUpdate();
        return true;
    }

    private void validateCommodity(StgCommCode commCode, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        commCode.setCommRefNum(commCode.validate("COMM_REF_NUM", commCode.getCommRefNum(), 81, true, logId, agentInfo, agentLog, currentTime, logs));
        commCode.setCommDesc(commCode.validate("COMM_DESC", commCode.getCommDesc(), 120, false, logId, agentInfo, agentLog, currentTime, logs));
        commCode.setrStatus(commCode.validate("R_STATUS", commCode.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        commCode.setTransType(commCode.validate("TRANS_TYPE", commCode.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        commCode.setHostMrpType(commCode.validate("HOST_MRP_TYPE", commCode.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
    }
    
    public GCommCode getCommodityCode(String businessUnit, String commodityCode){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commodityCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GCommCode commCode = (GCommCode) cr.uniqueResult();   
        if (Objects.isNull(commCode)) {
            commCode = new GCommCode();
            commCode.setCommRefNum(commodityCode);
            commCode.setBusinessUnit(businessUnit);
            
            //defaults for new record
            commCode.setRStatus("A");
            commCode.setOpportunityCount(1);
        }
        return commCode;
    }
    
//    public StgCommCode getCommodityCode(String businessUnit){
//        Session session = sessionFactory.getCurrentSession();
//        
//        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(StgCommCode.class);
//        Projection proj = Projections.max("intCommodityCodeSn");
//        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit)); 
//        maxRevisionQuery.setProjection(proj); 
// 
//        Criteria cr = session.createCriteria(StgCommCode.class);
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Subqueries.propertyEq("intCommodityCodeSn", maxRevisionQuery));
//        StgCommCode commCode = (StgCommCode) cr.uniqueResult();   
//        if (Objects.isNull(commCode)) {
//            commCode = new StgCommCode();
//        }
//        return commCode;
//    }
    
}
