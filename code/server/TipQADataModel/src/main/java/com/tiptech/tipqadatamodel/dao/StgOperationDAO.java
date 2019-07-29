// LINT_TAG D5DC3CEA28F85AC9376F8B0F26B76A9944AA248C65ED4068998686B9CB5E43CB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgOperation;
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
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgOperationDAO")
@Transactional
public class StgOperationDAO {
    final static Logger logger = LogManager.getLogger(StgCustomer.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;
    @Autowired
    private DateUtils dateUtils;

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
    
    public GOperation getGOperation(String operationCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
//        DetachedCriteria maxRev = DetachedCriteria.forClass(GOperation.class)
//                .setProjection(Projections.max("routeRev"));
        
        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("operationCode", operationCode));
//        cr.add(Property.forName("routeRev").eq(maxRev));
//        cr.add(Restrictions.eq("routingSequenceId", routingSequenceId)); 
//        cr.add(Restrictions.eq("routeNumber", routeNumber)); 
        GOperation operation = (GOperation) cr.uniqueResult();
        
        if (Objects.isNull(operation)) {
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
            validateOperation(stgOperation, logId, agentInfo, logs);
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
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Operation: " + stgOperation.getOperationId(), logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgOperation.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Operation: " + stgOperation.getOperationId() + "; Exception: " + e.getMessage(), logs);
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
    
    public void validateOperation(StgOperation stgOperation, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgOperation.setBusinessUnit(stgOperation.validate("BUSINESS_UNIT", stgOperation.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgOperation.setrStatus(stgOperation.validate("R_STATUS", stgOperation.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgOperation.setTransType(stgOperation.validate("TRANS_TYPE", stgOperation.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgOperation.setOperationCode(stgOperation.validate("OPERATION_CODE", stgOperation.getOperationCode(), 4, true, logId, agentInfo, agentLog, currentTime, logs));
        stgOperation.setOperationDesc(stgOperation.validate("OPERATION_DESC", stgOperation.getOperationDesc(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgOperation.setDepartmentCode(stgOperation.validate("DEPARTMENT_CODE", stgOperation.getDepartmentCode(), 10, true, logId, agentInfo, agentLog, currentTime, logs));
    }
}
