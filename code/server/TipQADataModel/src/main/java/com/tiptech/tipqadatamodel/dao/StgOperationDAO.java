// LINT_TAG DE5B67C2553518CA7B1167B10A5E29CCDC28AC078B02996FA47BE5D1118C70BB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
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

import static java.util.Objects.isNull;

@Repository(value = "StgOperationDAO")
@Transactional
public class StgOperationDAO {
    final static Logger logger = LogManager.getLogger(StgCustomer.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;
    
    public List<StgOperation> getOperationList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgOperation.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgOperation> response = (List<StgOperation>) cr.list();
        return response;
    }
    public GOperation getGOperationWithMBU(String operationCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
//        DetachedCriteria maxRev = DetachedCriteria.forClass(GOperation.class)
//                .setProjection(Projections.max("routeRev"));
        
        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("operationCode", operationCode));
        // plan details do not exist in bg process yet
        cr.add(Restrictions.eq("planNumber", 0L));
        cr.add(Restrictions.eq("planRevision", 0L));
//        cr.add(Property.forName("routeRev").eq(maxRev));
//        cr.add(Restrictions.eq("routingSequenceId", routingSequenceId)); 
//        cr.add(Restrictions.eq("routeNumber", routeNumber)); 
        GOperation operation = (GOperation) cr.uniqueResult();

        if (!isNull(operation)) {
            cr = session.createCriteria(GOperationHist.class);
            cr.add(Restrictions.eq("GOperationPk", operation.getGOperationPk()));
            List<GOperationHist> operationHistList = cr.list();
            GOperationHist operationHist = null;
            if (!operationHistList.isEmpty()) {
                operationHist = operationHistList.get(0);
                for (GOperationHist current : operationHistList) {
                    if (current.getRevision() > operationHist.getRevision()) {
                        operationHist = current;
                    }
                }
            }
            if (!isNull(operationHist)) {
                operation.setGOperationHistPk(operationHist.getGOperationHistPk());
            }
        }

//        if (Objects.isNull(operation)) {
//            operation = new GOperation();
//            operation.setOperationCode(operationCode);
////            operation.setRoutingSequenceId(routingSequenceId);
////            routing.setRouteNumber(routeNumber);
////            operation.setRouteRev(1);  // new route
//            operation.setBusinessUnit(businessUnitList.get(0));
//            operation.setRStatus("A");
//        }
        return operation;
    }
    public GOperation getGOperation(String operationCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
//        DetachedCriteria maxRev = DetachedCriteria.forClass(GOperation.class)
//                .setProjection(Projections.max("routeRev"));
        
        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("operationCode", operationCode));
        // plan details do not exist in bg process yet
        cr.add(Restrictions.eq("planNumber", 0L));
        cr.add(Restrictions.eq("planRevision", 0L));
//        cr.add(Property.forName("routeRev").eq(maxRev));
//        cr.add(Restrictions.eq("routingSequenceId", routingSequenceId)); 
//        cr.add(Restrictions.eq("routeNumber", routeNumber)); 
        GOperation operation = (GOperation) cr.uniqueResult();
        
        if (isNull(operation)) {
            operation = new GOperation();
            operation.setOperationCode(operationCode);
//            operation.setRoutingSequenceId(routingSequenceId);
//            routing.setRouteNumber(routeNumber);
//            operation.setRouteRev(1);  // new route
            operation.setBusinessUnit(businessUnit);
            operation.setRStatus("A");
        }
        return operation;
    }

    public Boolean saveOperation(StgOperation stgOperation, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateOperation(stgOperation, logId, agentInfo);
            if (stgOperation.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgOperation);
                }
                else{
                    session.update(stgOperation);
                }

                tx.commit();
               
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Operation: " + stgOperation.getOperationId());

            }
            response = true;
        }
        catch (Exception e) {
            stgOperation.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Operation: " + stgOperation.getOperationId() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            logger.error("StgOperationDAO.saveOperation Exception", e);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    
    public void validateOperation(StgOperation stgOperation, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        stgOperation.setBusinessUnit(stgOperation.validate("BUSINESS_UNIT", stgOperation.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        stgOperation.setrStatus(stgOperation.validate("R_STATUS", stgOperation.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgOperation.setTransType(stgOperation.validate("TRANS_TYPE", stgOperation.getTransType(), 1, true, logId, agentInfo, agentLog));
        stgOperation.setOperationCode(stgOperation.validate("OPERATION_CODE", stgOperation.getOperationCode(), 15, true, logId, agentInfo, agentLog));
        stgOperation.setOperationDesc(stgOperation.validate("OPERATION_DESC", stgOperation.getOperationDesc(), 240, false, logId, agentInfo, agentLog));
        stgOperation.setDepartmentCode(stgOperation.validate("DEPARTMENT_CODE", stgOperation.getDepartmentCode(), 10, false, logId, agentInfo, agentLog));
        stgOperation.setHostMrpType(stgOperation.validate("HOST_MRP_TYPE", stgOperation.getHostMrpType(), 20, true, logId, agentInfo, agentLog));
    }
}
