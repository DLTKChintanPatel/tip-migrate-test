// LINT_TAG C1E0A0A671B0C13138E9C88E85ECB29B922283A8B6A770CA3B7CC694442D26F8

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgReceiverStock;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.Query;


@Repository(value = "StgReceiverStockDAO")
@Transactional
public class StgReceiverStockDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgReceiverStockDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    
    public List<StgReceiverStock> getStgReceiverStockList(String businessUnit, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgReceiverStock> criteria = builder.createQuery(StgReceiverStock.class);
        Root<StgReceiverStock> root = criteria.from(StgReceiverStock.class);
        List<String> transType = new ArrayList();
        transType.add("A");
        transType.add("U");
        transType.add("D");
        
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("rStatus"), rStatus));
        predicates.add(builder.in(root.get("transType")).value(transType));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("stgReceiverStockId")));
        Query query = session.createQuery(criteria);
        List<StgReceiverStock> recordList = (List<StgReceiverStock>) query.getResultList();
        return recordList;
    }
    
    public Boolean saveStgReceiverStock(StgReceiverStock stgReceiverStocks, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateStgReceiverStock(stgReceiverStocks, logId, agentInfo);
            if(stgReceiverStocks.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if(isNewRecord) {
                    session.save(stgReceiverStocks);
                }
                else {
                    session.update(stgReceiverStocks);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Receiver Number: " +  stgReceiverStocks.getReceiverNum() , logs);
            }
            response = true;           
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,"Saved Receiver Number: " + stgReceiverStocks.getReceiverNum() + "; Exception: " + e.getMessage());
            
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }
        finally {
            session.close();
        }
        return  response;
    }
    
    private void validateStgReceiverStock(StgReceiverStock stgReceiverStocks, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        stgReceiverStocks.setReceiverNum(stgReceiverStocks.validate("RECEIVER_NUM", stgReceiverStocks.getReceiverNum(), 50, true, logId, agentInfo, agentLog));
        stgReceiverStocks.setrStatus(stgReceiverStocks.validate("R_STATUS", stgReceiverStocks.getrStatus(), 1, true, logId, agentInfo, agentLog));
    }
}
