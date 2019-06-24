// LINT_TAG CC57C02BA380877F8893D7370D37B46F809150AD445CA9467BD035ADBBF4756C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgRouting;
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
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgRoutingDAO")
@Transactional
public class StgRoutingDAO {
    final static Logger logger = LogManager.getLogger(StgCustomer.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;
    
    public List<StgRouting> getRoutingList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgRouting.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgRouting> response = (List<StgRouting>) cr.list();
        return response;
    }
    
    public GRouteCode getGRouting(String routeCode, Long routingSequenceId, long routeNumber,  String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRev = DetachedCriteria.forClass(GRouteCode.class)
                .setProjection(Projections.max("routeRev"));
        
        Criteria cr = session.createCriteria(GRouteCode.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("routeCode", routeCode));
        cr.add(Property.forName("routeRev").eq(maxRev));
        cr.add(Restrictions.eq("routingSequenceId", routingSequenceId)); 
        cr.add(Restrictions.eq("routeNumber", routeNumber)); 
        GRouteCode routing = (GRouteCode) cr.uniqueResult();
        
        if (Objects.isNull(routing)) {
            routing = new GRouteCode();
            routing.setRouteCode(routeCode);
            routing.setRoutingSequenceId(routingSequenceId);
            routing.setRouteNumber(routeNumber);
            routing.setRouteRev(1);  // new route
            routing.setBusinessUnit(businessUnit);
            routing.setRStatus("A");
        }
        return routing;
    }

    public Boolean saveRouting(StgRouting stgRouting,  Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateRouting(stgRouting, logId, agentInfo);
            if (stgRouting.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgRouting);
                }
                else{
                    session.update(stgRouting);
                }

                tx.commit();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Customer: " + stgRouting.getRouteCodeId());
            }
            response = true;
        }
        catch (Exception e) {
            stgRouting.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Customer: " +  stgRouting.getRouteCodeId() + "; Exception: " + e.getMessage());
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
    
    public List<GRouteOperationSteps> getRouteOperationStepsList (String routeCode, long routeNumber, Long stepOrder, long stepOrderSub, long hostItemId,  Long routingSequenceId, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRouteOperationSteps.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("routeCode", routeCode));
        cr.add(Restrictions.eq("routeNumber", routeNumber));
        cr.add(Restrictions.eq("stepOrder", stepOrder));
        cr.add(Restrictions.eq("stepOrderSub", stepOrderSub));
        cr.add(Restrictions.eq("hostItemid", hostItemId));
        cr.add(Restrictions.eq("routingSequenceId", routingSequenceId));
//        cr.add(Restrictions.eq("routeRev", routeRev));
        List<GRouteOperationSteps> RouteStepList = cr.list();   
        return RouteStepList;
    }
    
    public void validateRouting(StgRouting stgRouting, long logId, AgentInfoDTO agentInfo) {
        // pass
    }

    
}
