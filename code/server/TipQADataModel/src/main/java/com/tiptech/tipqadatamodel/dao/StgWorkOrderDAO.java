// LINT_TAG CF203EEC3F46D43C20EB10DE59D6D713F0E93A5A940D276C8911FB1F43B87363
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.transform.AliasToEntityMapResultTransformer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Arrays;

@Repository(value = "StgWorkOrderDAO")
@Transactional
public class StgWorkOrderDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public GWorkOrders getWorkOrder(String businessUnit, String workOrder){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GWorkOrders workOrderResult = querySingle(session, GWorkOrders.class, conditions);
        if (Objects.isNull(workOrderResult)) {
            workOrderResult = new GWorkOrders();
            workOrderResult.setWorkOrder(workOrder);
            workOrderResult.setBusinessUnit(businessUnit);

            //defaults for new record
            workOrderResult.setRStatus("A");
        }
        return workOrderResult;
    }

    public StgWorkOrder getStgWorkOrder(String businessUnit, String workOrder){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC,"hostLastImportDate"));
        List<StgWorkOrder> workOrderResult = queryList(StgWorkOrder.class, conditions, orders, session);
        if(workOrderResult != null && !workOrderResult.isEmpty()) {
            return workOrderResult.get(0);
        }
        return null;
    }

    public StgWorkOrder getStgWorkOrder(String businessUnit, String workOrder, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC,"hostLastImportDate"));
        List<StgWorkOrder> stgWorkOrderResult = queryList(StgWorkOrder.class, conditions, orders, session);
        if(stgWorkOrderResult != null && !stgWorkOrderResult.isEmpty()) {
            return stgWorkOrderResult.get(0);
        }
        return null;
    }

    public List<StgWorkOrder> getWorkOrders(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgWorkOrder.class, conditions, orders, session);
    }

    public List<GWorkOrderType> getWorkOrderType(String type, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrderType", type));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return queryList(GWorkOrderType.class, conditions, session);
    }

    public List<StgSerialAssign> getStgSnTransForWorkOrder(String workOrder, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        return queryList(StgSerialAssign.class, conditions, session);
    }

    public List<StgSerialAssign> getOrderedStgSnTransForWorkOrder(String workOrder, String businessUnit, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        if(workOrder != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"opdatetime"));
        return queryList(StgSerialAssign.class, conditions, session);
    }

    public Map<String, Object> getWoInfoForWoProcessSn(String businessUnit, String workOrder, String serialNumber, String partNumber, String partRev) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("select JOBDATE, CONFIG_EFF_DATE, ORDER_QTY, \n");
        sql.append(" (select count(*) from SN_UPPER_LEVEL ");
        sql.append("        where BUSINESS_UNIT = :businessUnit \n");
        if(serialNumber != null){
            sql.append("            and UL_SERIAL_NUMBER = :serialNumber \n");
        }else{
            sql.append("            and UL_SERIAL_NUMBER IS NULL \n");
        }
        sql.append("            and UL_PART_NUMBER = :partNumber \n");
        sql.append("            and (R_STATUS = 'A' or R_STATUS = 'D')) as DOES_CONFIG_EXIST, \n");
        sql.append(" (select count(ULSN) from SN_BOM_UPPER ");
        sql.append("        where BUSINESS_UNIT = :businessUnit and UL_PART_NUMBER = :partNumber \n");
        sql.append("            and R_STATUS = 'A' and WORK_ORDER = :workOrder and UL_PART_REV = :partRev) as DOES_BOM_UPPER_EXIST, \n");
        sql.append(" (select count(distinct LL_ULSN) from SN_BOM_LOWER \n");
        sql.append("            join SN_BOM_UPPER on SN_BOM_LOWER.LL_ULSN = SN_BOM_UPPER.ULSN and SN_BOM_LOWER.UL_REV = SN_BOM_UPPER.UL_REV \n");
        sql.append("            and SN_BOM_UPPER.BUSINESS_UNIT = :businessUnit and SN_BOM_UPPER.UL_PART_NUMBER = :partNumber and SN_BOM_UPPER.R_STATUS = 'A' \n");
        sql.append("            and SN_BOM_UPPER.WORK_ORDER = :workOrder and SN_BOM_UPPER.UL_PART_REV = :partRev \n");
        sql.append("	    where SN_BOM_LOWER.BUSINESS_UNIT = :businessUnit) as DOES_BOM_LOWER_EXIST \n ");
        sql.append("from G_WORK_ORDERS \n");
        sql.append("	where WORK_ORDER = :workOrder and BUSINESS_UNIT = :businessUnit ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        if(serialNumber != null){
           query.setParameter("serialNumber", serialNumber);
        }
        query.setParameter("partNumber", partNumber);
        query.setParameter("partRev", partRev);
        query.setResultTransformer(AliasToEntityMapResultTransformer.INSTANCE);

        try {
            Map<String, Object> woInfo = (Map<String, Object>) query.uniqueResult();
            return woInfo;
        } catch (Exception e) {
            return null;
        }
    }

    public Boolean saveWorkOrder(StgWorkOrder workOrder, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        return saveWorkOrder(workOrder, isNewRecord, logId, agentInfo, logs, null);
    }

    // Overloaded method with groupingId for thread-safe logging
    public Boolean saveWorkOrder(StgWorkOrder workOrder, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs, Long groupingId) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        logger.info("Before Session");
        Session session = sessionFactory.openSession();
        logger.info("After Session");
        try {
            logger.info("Before Validate WorkOrder");
            validateWorkOrder(workOrder, logId, agentInfo, logs, groupingId);
            logger.info("After Validate WorkOrder");
            if (workOrder.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    logger.info("Before save: NewRecord" + workOrder.toString());
                    session.save(workOrder);
                    logger.info("After save: NewRecord" + workOrder.toString());
                }
                else{
                    logger.info("Before update" + workOrder.toString());
                    session.update(workOrder);
                    logger.info("After update" + workOrder.toString());
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order: " + workOrder.getWorkOrder(), logs, groupingId);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + workOrder, logs, groupingId);
            }
            response = true;
        }
        catch (Exception e) {
            response = false;
            workOrder.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved work order: " + workOrder.getWorkOrder() + "; Exception: " + e.getMessage(), logs);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }

        return response;
    }

    public GItemMaster getRouteInfo(String partNumber, String currentBU, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GItemMaster> gItemMasters = queryList(GItemMaster.class, conditions, session);
        GItemMaster gItemMaster = null;
        if (gItemMasters != null && !gItemMasters.isEmpty()) {
            for(GItemMaster gIM : gItemMasters) {
                if(currentBU.equals(gIM.getBusinessUnit())) {
                    gItemMaster = gIM;
                    break;
                }
            }
            if (gItemMaster == null) {
                gItemMaster = gItemMasters.get(0);
            }
        }

        return gItemMaster;
    }

    public Long getTemplateRouteRev(String routeCodeSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GRouteCode> criteria = builder.createQuery(GRouteCode.class);
        Root<GRouteCode> root = criteria.from(GRouteCode.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<GRouteCode> subRoot = subquery.from(GRouteCode.class);
        subquery.select(builder.max(subRoot.get("routeRev")));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("routeCode"), routeCodeSn));
        predicates.add(builder.equal(root.get("routeRev"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        // END
        /*
        DetachedCriteria maxRev = DetachedCriteria.forClass(GRouteCode.class);
        maxRev.setProjection(Projections.max("routeRev"));

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCodeSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        //todo: DetachedCriteria
        //cr.add(Property.forName("routeRev").eq(maxRev));
        */
        GRouteCode routeCode = session.createQuery(criteria).uniqueResult();

        if (Objects.isNull(routeCode)) {
            return null;
        } else {
            return (Long) routeCode.getRouteRev();
        }
    }

    public Boolean checkIfExistsWarehouse(List<String> businessUnitList, String warehouseId) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", warehouseId));

        List<GWarehouse> warehouse = queryList(GWarehouse.class, conditions, session);

        if (!warehouse.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }


    public Boolean checkIfExistsWarehouse(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "reqBaanAutomation", "F"));
        conditions.add(new QueryCondition(ConditionType.EQ, "autoCompleteReceiver", "F"));
        conditions.add(new QueryCondition(ConditionType.EQ, "costpointLeftpadRisn", "F"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GWarehouse> warehouse = queryList(GWarehouse.class, conditions, session);

        if (!warehouse.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }

    public SnSetup getSnSetup(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSetup> criteria = builder.createQuery(SnSetup.class);
        Root<SnSetup> root = criteria.from(SnSetup.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<SnSetup> subRoot = subquery.from(SnSetup.class);
        subquery.select(builder.max(subRoot.get("snsetupSn"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("snsetupSn"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        //List<GBusinessUnit> gBusinessUnitList = session.createQuery(criteria).getResultList();

        /*
        DetachedCriteria maxSetupSn = DetachedCriteria.forClass(SnSetup.class);
        maxSetupSn.setProjection(Projections.max("snsetupSn"));
        maxSetupSn.add(Restrictions.eq("businessUnit", businessUnit));

        //todo: DetachedCriteria
        Criteria cr = session.createCriteria(SnSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Property.forName("snsetupSn").eq(maxSetupSn));
        */
        SnSetup snSetup = session.createQuery(criteria).uniqueResult();

        return snSetup;
    }

    private void validateWorkOrder (StgWorkOrder stgWorkOrder, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        validateWorkOrder(stgWorkOrder, logId, agentInfo, logs, null);
    }

    // Overloaded method with groupingId for thread-safe logging
    private void validateWorkOrder (StgWorkOrder stgWorkOrder, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs, Long groupingId) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgWorkOrder, logId, agentInfo, currentTime, logs);
        validationDto.setGroupingId(groupingId);
        stgWorkOrder.validateAllStringColumns(validationDto);
    }

    public String getContractFromGontract(String project, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "project", project));
        GProject contract = querySingle(session, GProject.class, conditions);
        if(contract != null) {
            return contract.getContract();
        }
        return null;
    }

    public List<String> getWorkOrders(List<String> workOrders, String businessUnit) {
        List<String> workOrderResponse = new ArrayList<>();
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<String> criteria = builder.createQuery(String.class);
            Root<StgWorkOrder> root = criteria.from(StgWorkOrder.class);
            List<Predicate> predicates = new ArrayList<>();
            List<String> temporaryWorkOrderList = new ArrayList<>();
            int totalWorkOrderCount = 0;
            for (String workOrder : workOrders) {
                temporaryWorkOrderList.add(workOrder);
                totalWorkOrderCount++;
                if (temporaryWorkOrderList.size() == 900 || totalWorkOrderCount == workOrders.size()) {
                    predicates.clear();
                    predicates.add(builder.in(root.get("workOrder")).value(temporaryWorkOrderList));
                    predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
                    criteria.select(root.get("workOrder"))
                            .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                            .distinct(true);
                    workOrderResponse.addAll(session.createQuery(criteria).list());
                    temporaryWorkOrderList.clear();
                }
            }
            tx.commit();
        } catch (Exception ex) {
            if(tx != null) {
                tx.rollback();
            }
            throw  ex;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return workOrderResponse;
    }
}
