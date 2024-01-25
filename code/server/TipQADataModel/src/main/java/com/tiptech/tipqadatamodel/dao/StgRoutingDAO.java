// LINT_TAG 24152253E02780DDC21915DF72B0BC573A8CAFCC460027544FB816D64EEDA34F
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
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;

@Repository(value = "StgRoutingDAO")
@Transactional
public class StgRoutingDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgCustomer.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgRouting> getRoutingList(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        List<String> transType = new ArrayList<>(Arrays.asList("A", "U", "D"));

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "transType", transType));

        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "routeCode"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "routingSequenceId"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "routeNumber"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "businessUnit"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "mrpRouteRev"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "alternate"));

        List<StgRouting> response = queryList(StgRouting.class, conditions, orderConditions);
        return response;
    }

    public GRouteCode getGRouting(String routeCode, Long routingSequenceId, long routeNumber, String currentBu, String mrpRouteRev, String alternate, List<String> childParentBuList){
        Session session = sessionFactory.getCurrentSession();
//        DetachedCriteria maxRev = DetachedCriteria.forClass(GRouteCode.class)
//                .setProjection(Projections.max("routeRev"));

        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", childParentBuList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
//        cr.add(Property.forName("routeRev").eq(maxRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        if (!StringHelper.isNullorEmpty(mrpRouteRev)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "mrpRouteRev", mrpRouteRev));
        } else {
            // todo: test (passing field value where conditions type is NULL) it working or not.
            conditions.add(new QueryCondition(ConditionType.NULL, "mrpRouteRev", mrpRouteRev));
        }

        if (!StringHelper.isNullorEmpty(alternate)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            // todo: test (passing field value where conditions type is NULL) it working or not.
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", alternate));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"routeRev"));

        List<GRouteCode> routingList =  queryList(GRouteCode.class, conditions, orders, session);

        GRouteCode routing = null;
        if (!Objects.isNull(routingList) && !routingList.isEmpty()) {
            routing = routingList.get(0);
            for (GRouteCode gRoute: routingList) {
                if (currentBu.equals(gRoute.getBusinessUnit())) {
                    routing = gRoute;
                    break;
                }
            }
        }

        if (Objects.isNull(routing)) {
            routing = initializeRouting(routeCode, routingSequenceId,routeNumber, currentBu);
        }
        return routing;
    }

    public GRouteCode initializeRouting(String routeCode, Long routingSequenceId, long routeNumber,  String currentBu){
        GRouteCode   routing = new GRouteCode();
        routing.setRouteCode(routeCode);
        routing.setRoutingSequenceId(routingSequenceId);
        routing.setRouteNumber(routeNumber);
        routing.setRouteRev(1);  // new route
        routing.setBusinessUnit(currentBu);
        routing.setRStatus("A");
        routing.setPlanNumber(0L);
        routing.setPlanRevision(0L);
        routing.setRouteType("S");
        routing.setRouteReleased("T");

        return routing;
    }

    public Boolean saveRouting(StgRouting stgRouting, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateRouting(stgRouting, logId, agentInfo, logs);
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Routing: " + stgRouting.getRouteCode(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgRouting, logs);

            }
            response = true;
        }
        catch (Exception e) {
            stgRouting.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Routing: " + stgRouting.getRouteCode() + "; Exception: " + e.getMessage(), logs);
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

    public List<GRouteOperationSteps> getRouteOperationStepsList (String routeCode, long routeNumber,
                                                                  Long stepOrder, long stepOrderSub, long hostItemId,  Long routingSequenceId, String businessUnit,
                                                                  String mrpRouteRev, String alternate, Long routeRev ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostItemid", hostItemId));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        if(mrpRouteRev != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "mrpRouteRev", mrpRouteRev));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "mrpRouteRev", null));
        }
        if(alternate != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }
        if(routeRev != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routeRev", routeRev));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "routeRev", routeRev));
        List<GRouteOperationSteps> RouteStepList = queryList(GRouteOperationSteps.class, conditions, session);

        if (RouteStepList.size() == 0 ) {
            GRouteOperationSteps routeOperationSteps = new GRouteOperationSteps();
            routeOperationSteps.setBusinessUnit(businessUnit);
            routeOperationSteps.setRouteCode(routeCode);
            routeOperationSteps.setRouteNumber(routeNumber);
            routeOperationSteps.setStepOrder(stepOrder);
            routeOperationSteps.setStepOrderSub(stepOrderSub);
            routeOperationSteps.setHostItemid(hostItemId);
            routeOperationSteps.setRoutingSequenceId(routingSequenceId);
            routeOperationSteps.setPlanNumber(0L);
            routeOperationSteps.setPlanRevision(0L);
            routeOperationSteps.setMrpRouteRev(mrpRouteRev);
            routeOperationSteps.setAlternate(alternate);
            RouteStepList.add(routeOperationSteps);

        }
        return RouteStepList;
    }

    public void validateRouting(StgRouting stgRouting, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> list) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgRouting, logId, agentInfo, currentTime, list);
        stgRouting.validateAllStringColumns(validationDto);
    }


    @Transactional
    public Boolean saveOrUpdateObject(Object object) {
        Boolean isSuccess = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            session.saveOrUpdate(object);
            tx.commit();
            isSuccess = true;
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }


}
