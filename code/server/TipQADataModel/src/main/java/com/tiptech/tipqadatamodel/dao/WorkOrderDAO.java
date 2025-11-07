// LINT_TAG 570283F43EA45E198B83F4510B33ECB25D0B18FED7F59480E5AEAEFE801A93A1
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.enums.ShopFloorWorkOrderRouteColumns;
import com.tiptech.tipqadatamodel.enums.WorkOrderRecordColumns;
import com.tiptech.tipqadatamodel.util.*;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "WorkOrderDAO")
@Transactional
public class WorkOrderDAO extends BaseDAO {

    private static enum WorkOrderListColumns {
        workOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER", "dataType", "string")),
        partNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_NUMBER", "dataType", "string")),
        partRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_REVISION", "dataType", "string")),
        businessUnit(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
        subjobNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SUBJOB_NUM", "dataType", "string")),
        adddate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ADDDATE", "dataType", "date")),
        jobdate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "JOBDATE", "dataType", "date")),
        project(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT", "dataType", "string")),
        orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY", "dataType", "number")),
        planner(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNER", "dataType", "string")),
        rStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "R_STATUS", "dataType", "string")),
        schCompleteDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SCH_COMPLETE_DATE", "dataType", "date")),
        templateRouteCodeUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_CODE_USED", "dataType", "string")),
        templateRouteRevUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_REV_USED", "dataType", "number")),
        customerId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CUSTOMER_ID", "dataType", "string")),
        woPriority(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_PRIORITY", "dataType", "number")),
        woOffset(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_OFFSET", "dataType", "number")),
        snPattern(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SN_PATTERN", "dataType", "string")),
        partStdCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_STD_COST", "dataType", "number")),
        workOrderType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_TYPE", "dataType", "string")),
        configEffDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONFIG_EFF_DATE", "dataType", "date")),
        bomConfigId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BOM_CONFIG_ID", "dataType", "string")),
        productGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
        productSubgroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
        fracasIdentifier(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
        actualCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACTUAL_COST", "dataType", "number")),
        workSupervisor(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_SUPERVISOR", "dataType", "string")),
        mrpRouteRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "MRP_ROUTE_REV", "dataType", "string")),
        woRoutingTemplate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_ROUTING_TEMPLATE", "dataType", "string")),
        woRoutingTemplateRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_ROUTING_TEMPLATE_REV", "dataType", "number")),
        whoModifiedRouting(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WHO_MODIFIED_ROUTING", "dataType", "string")),
        dateModifiedRouting(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "DATE_MODIFIED_ROUTING", "dataType", "date")),
        routeRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_REV", "dataType", "number")),
        routingFromHost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTING_FROM_HOST", "dataType", "string")),
        acctClassCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACCT_CLASS_CODE", "dataType", "string")),
        totalIncurredCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TOTAL_INCURRED_COST", "dataType", "number")),
        repairNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "REPAIR_NUMBER", "dataType", "string")),
        hostMrpType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_MRP_TYPE", "dataType", "string")),
        hostOrganization(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_ORGANIZATION", "dataType", "string")),
        hostLastImportDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_LAST_IMPORT_DATE", "dataType", "date")),
        workOrderNoteMtsn(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_NOTE_MTSN", "dataType", "number")),
        attachmentGrp(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ATTACHMENT_GRP", "dataType", "number")),
        workOrderStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_STATUS", "dataType", "string")),
        routeType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_TYPE", "dataType", "string")),
        routeReleased(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_RELEASED", "dataType", "string")),
        templateRouteNumberUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_NUMBER_USED", "dataType", "number")),
        contract(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONTRACT", "dataType", "string")),
        factoryCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FACTORY_CODE", "dataType", "string")),
        templateRoutingSeqIdUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTING_SEQ_ID_USED", "dataType", "number")),
        warehouse(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WAREHOUSE", "dataType", "string")),
        proprietary(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PROPRIETARY", "dataType", "string")),
        countryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COUNTRY_CODE", "dataType", "string")),
        partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
        priority(Map.of("dbName", "SFE_PRIORITY", "columnName1", "PRIORITY", "dataType", "string")),
        gWorkOrdersPk(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "G_WORK_ORDERS_PK", "dataType", "number")),
        planNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_NUMBER", "dataType", "number")),
        planRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_REVISION", "dataType", "number")),
        alternate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ALTERNATE", "dataType", "string")),
        manufacturingPlanRequired(Map.of("dbName", "G_ITEM_MASTER_EXT", "columnName1", "MANUFACTURING_PLAN_REQUIRED", "dataType", "string")),
        planApprovalStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_APPROVAL_STATUS", "dataType", "string")),
        partCriticalityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_CRITICALITY_CODE", "dataType", "string")),
        planningApprovalType(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "PLANNING_APPROVAL_TYPE", "dataType", "string")),
        woPlanningApprovalType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNING_APPROVAL_TYPE", "dataType", "string")),
        taskName(Map.of("dbName", "G_PROJECT_TASK", "columnName1", "TASK_NAME", "dataType", "string")),
        planningGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNING_GROUP", "dataType", "string")),
        workOrderRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_REVISION", "dataType", "number")),
        changeEventNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CHANGE_EVENT_NUM", "dataType", "number")),
        lotCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "LOT_CODE", "dataType", "string")),
        projectPriorityRating(Map.of("dbName", "G_PROJECT", "columnName1", "PRIORITY_RATING", "dataType", "string")),
        prioritySequence(Map.of("dbName", "SFE_WORK_ORDER_PRIORITY", "columnName1", "PRIORITY_SEQUENCE", "dataType", "number")),
        hostWorkOrderPriority(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_WORK_ORDER_PRIORITY", "dataType", "number")),
        changeEventParentWorkOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CHANGE_EVENT_PARENT_WORK_ORDER", "dataType", "string")),
        holdStepOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOLD_STEP_ORDER", "dataType", "number")),
        holdStepOrderSub(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOLD_STEP_ORDER_SUB", "dataType", "number")),
        bldInvtAbbrv(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BLD_INVT_ABBRV", "dataType", "string")),
        sasyInvtAbbrv(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SASY_INVT_ABBRV", "dataType", "string")),
        rmInvtAbbrv(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "RM_INVT_ABBRV", "dataType", "string")),
        csInvtAbbrv(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CS_INVT_ABBRV", "dataType", "string")),
        bldProjAbbvr(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BLD_PROJ_ABBRV", "dataType", "string")),
        approvalMtsn(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "APPROVAL_MTSN", "dataType", "number")),
        attachGrpAppr(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ATTACH_GRP_APPR", "dataType", "number")),
        routeNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_NUMBER", "dataType", "number")),
        traceByInventoryItemNumber(Map.of("dbName", "G_ITEM_MASTER_EXT", "columnName1", "TRACE_BY_INVENTORY_ITEM_NUMBER", "dataType", "string")),
        changeCommentsMtsn(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CHANGE_COMMENTS_MTSN", "dataType", "number")),
        attachGrpChangeComments(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ATTACH_GRP_CHANGE_COMMENTS", "dataType", "number"));

        private Map<String, String> workOrderListColumnIndicator;

        private WorkOrderListColumns(Map<String, String> workOrderListColumnIndicator) {
            this.workOrderListColumnIndicator = workOrderListColumnIndicator;
        }

        public Map<String, String> getWorkOrderListColumnIndicator() {
            return workOrderListColumnIndicator;
        }

        public static Map<String, String> getMappedColumn(String key) {
            for (WorkOrderListColumns mapper : WorkOrderListColumns.values()) {
                if (mapper.name().equalsIgnoreCase(key)) {
                    return mapper.getWorkOrderListColumnIndicator();
                }
            }
            return null;
        }

        public static Map<String, Map<String, String>> toMap() {
            return Arrays.stream(values())
                    .collect(Collectors.toMap(
                            Enum::name,
                            WorkOrderListColumns::getWorkOrderListColumnIndicator
                    ));
        }
    }

    final static Logger logger = LogManager.getLogger(WorkOrderDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private GSetupDAO gSetupDao;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Autowired
    PaginationUtilDAO paginationUtilDAO;

    public GWorkOrders getGWorkOrder(Session session, String workOrder, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GWorkOrders gWorkOrders = (GWorkOrders) querySingle(session, GWorkOrders.class, conditions);
        return gWorkOrders;
    }

    public GWorkOrders getGWorkOrder(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGWorkOrder(session, workOrder, businessUnit);
    }

    public List<GWorkOrdersAudit> getGWorkOrderAuditChangeList(String workOrder, String businessUnit, long changeEventNum) {
        Session session = sessionFactory.getCurrentSession();
        return getGWorkOrderAuditChangeList(session, workOrder, businessUnit, changeEventNum);
    }

    public long getMaxWorkOrderRevision(String workOrder, String businessUnit) {
        StringBuilder sb = new StringBuilder(512);
        sb.append("SELECT MAX(WORK_ORDER_REVISION) FROM G_WORK_ORDERS_AUDIT");
        sb.append(" gwo WHERE gwo.WORK_ORDER = :workOrder");
        sb.append(" AND gwo.BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        Number result = (Number) query.uniqueResult();
        result = (result == null) ? 0L : result;
        return result.longValue();
    }

    public List<GWorkOrdersAudit> getGWorkOrderAuditChangeList(Session session, String workOrder, String businessUnit, long changeEventNum) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "changeEventNum", changeEventNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "workOrderRevision"));
        List<GWorkOrdersAudit> gWorkOrdersList = queryList(GWorkOrdersAudit.class, conditions, orders, session);
        return gWorkOrdersList;
    }

    public GWorkOrders getGWorkOrder(String workOrder, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getGWorkOrder(session, workOrder, businessUnits);
    }

    public GWorkOrders getGWorkOrder(Session session, String workOrder, List<String> buList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWorkOrders> criteria = builder.createQuery(GWorkOrders.class);
        Root<GWorkOrders> root = criteria.from(GWorkOrders.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GWorkOrders> rlist = session.createQuery(criteria).getResultList();

        GWorkOrders result = null;
        if (!rlist.isEmpty()) {
            result = rlist.get(0);
        }
        return result;
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationStepsWithoutFilteringAltOperation(String workOrder, String businessUnit, Long routeRev) {
        return getGWorkOrderOperationSteps(sessionFactory.getCurrentSession(), workOrder, businessUnit, routeRev, true);
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(String workOrder, String businessUnit, Long routeRev) {
        return getGWorkOrderOperationSteps(sessionFactory.getCurrentSession(), workOrder, businessUnit, routeRev, false);
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(String workOrder, String businessUnit, Long routeRev, boolean ignoreAltOperationFilter) {
        return getGWorkOrderOperationSteps(sessionFactory.getCurrentSession(), workOrder, businessUnit, routeRev, ignoreAltOperationFilter);
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(String workOrder, String businessUnit, Long routeRev,  List<String> operationStatusList, boolean ignoreParentOperation) {
        return getGWorkOrderOperationSteps(sessionFactory.getCurrentSession(), workOrder, businessUnit, routeRev, false, operationStatusList, ignoreParentOperation);
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(Session session, String workOrder, String businessUnit, Long routeRev, boolean ignoreAltOperationFilter) {
        return getGWorkOrderOperationSteps(session, workOrder, businessUnit, routeRev, ignoreAltOperationFilter, null, false);
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(Session session, String workOrder, String businessUnit, Long routeRev, boolean ignoreAltOperationFilter, List<String> operationStatusList, boolean ignoreParentOperation) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select op.* from G_WORK_ORDER_OPERATION_STEPS op " + getNolockString());
        sql.append("where STEP_SN in (select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos " + getNolockString());
        sql.append(" where (WORK_ORDER = :WORK_ORDER)");
        if (!ignoreAltOperationFilter) {
            sql.append(" and ((ALT_OPERATION IS NULL) or (ALT_OPERATION in ('N', '')))");
        }
        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
        sql.append(" and (ROUTE_REV <= :ROUTE_REV)");
        sql.append(" group by GROUP_ID) ");
        sql.append("and (BUSINESS_UNIT = :BUSINESS_UNIT) and (R_STATUS = 'A')");
        if (!ListUtils.isListNullOrEmpty(operationStatusList)) {
            sql.append(" and OPERATION_STATUS in :operationStatusList ");
        }
        if (ignoreParentOperation) {
            sql.append(" and LAUNCH_EXTERNAL_TYPE != 'P' ");
        }
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("ROUTE_REV", routeRev);
        if (!ListUtils.isListNullOrEmpty(operationStatusList)) {
            query.setParameter("operationStatusList", operationStatusList);
        }
        List<GWorkOrderOperationSteps> responseList = query.list();

        return responseList;
    }

    public List<GWorkOrderOperationSteps> getOldGWorkOrderOperationSteps(Session session, String workOrder, String businessUnit, long changeEventNum) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select op.* from G_WORK_ORDER_OPERATION_STEPS op " + getNolockString());
        sql.append("where STEP_SN in (select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos " + getNolockString());
        sql.append(" where (WORK_ORDER = :WORK_ORDER)");
        sql.append(" and ((ALT_OPERATION IS NULL) or (ALT_OPERATION in ('N', '')))");
        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
        sql.append(" and (CHANGE_EVENT_NUM <= :CHANGE_EVENT_NUM) ");
        sql.append(" group by GROUP_ID) ");
        sql.append("and (R_STATUS = 'A') ");
        sql.append("and (BUSINESS_UNIT = :BUSINESS_UNIT) ");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");


        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("CHANGE_EVENT_NUM", ((changeEventNum >= 0) ? changeEventNum : 0));
        List<GWorkOrderOperationSteps> responseList = query.list();

        return responseList;
    }

    public List<GWoOpStepSerialRel> getWoOpStepSerialRelList(Long minStepSn, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select G_WO_OP_STEP_SERIAL_REL.* from G_WO_OP_STEP_SERIAL_REL ");
        sql.append("where OP_MIN_STEP_SN =:minStepSn ");
        sql.append(" and BUSINESS_UNIT = :businessUnit ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWoOpStepSerialRel.class);
        query.setParameter("minStepSn", minStepSn);
        query.setParameter("businessUnit", businessUnit);
        List<GWoOpStepSerialRel> responseList = query.list();

        return responseList;
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationStepsAtChange(Session session, String workOrder, String businessUnit, long changeEventNum) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select op.* from G_WORK_ORDER_OPERATION_STEPS op " + getNolockString());
        sql.append("where WORK_ORDER = :WORK_ORDER \n");
        sql.append("and ((ALT_OPERATION IS NULL) or (ALT_OPERATION in ('N', ''))) \n");
        sql.append("and BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("and CHANGE_EVENT_NUM = :CHANGE_EVENT_NUM ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("CHANGE_EVENT_NUM",  ((changeEventNum >= 0) ? changeEventNum : 0));
        List<GWorkOrderOperationSteps> responseList = query.list();

        return responseList;
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationStepsPerChange(String workOrder, String businessUnit, long changeEventNum) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select op.* from G_WORK_ORDER_OPERATION_STEPS op " + getNolockString());
        sql.append("where STEP_SN in (select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos " + getNolockString());
        sql.append(" where (WORK_ORDER = :WORK_ORDER)");
        sql.append(" and ((ALT_OPERATION IS NULL) or (ALT_OPERATION in ('N', '')))");
        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
        sql.append(" and (CHANGE_EVENT_NUM <= :CHANGE_EVENT_NUM)");
        sql.append(" group by GROUP_ID) ");
        sql.append("and (BUSINESS_UNIT = :BUSINESS_UNIT) and (R_STATUS = 'A')");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("CHANGE_EVENT_NUM",  ((changeEventNum >= 0) ? changeEventNum : 0));
        List<GWorkOrderOperationSteps> responseList = query.list();

        return responseList;
    }

    public Long getMaxGWoOpStepsRouteRev(Session session, String workOrder, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select max(ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS op "+getNolockString());
        sql.append("where (WORK_ORDER = :WORK_ORDER) \n");
        sql.append("and (BUSINESS_UNIT = :BUSINESS_UNIT)");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        BigDecimal routeRev = (BigDecimal)query.uniqueResult();
        if(isNull(routeRev)) {
            return null;
        } else {
            return routeRev.longValue();
        }
    }

    public List<GWorkOrderOperationSteps> getHandheldWOOperationAndStepOrderSub(String workOrder, String businessUnit, long stepOrder) {
        StringBuilder sql = new StringBuilder(2048);
        //sql.append("select WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, ROUTE_REV ");
        sql.append("select W.* ");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS W " + getNolockString());
        sql.append("where WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT  and STEP_ORDER = :stepOrder ");
        sql.append(" and R_STATUS = :R_STATUS and ROUTE_REV = ");
        sql.append(" (select max(ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS " + getNolockString());
        sql.append("  where WORK_ORDER = W.WORK_ORDER and BUSINESS_UNIT = W.BUSINESS_UNIT ");
        sql.append("   and R_STATUS = W.R_STATUS and OPERATION_CODE = W.OPERATION_CODE ");
        sql.append("   and STEP_ORDER = W.STEP_ORDER and STEP_ORDER_SUB = W.STEP_ORDER_SUB) ");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("R_STATUS", "A");
        query.setParameter("stepOrder", stepOrder);
        List<GWorkOrderOperationSteps> responseList = query.list();
        return responseList;
    }

    public GWorkOrderOperationSteps getGWorkOrderOperationStep(String workOrder, String operationCode, String stepOrder, String stepOrderSub, String businessUnit, String masterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGWorkOrderOperationStep(workOrder, operationCode, stepOrder, stepOrderSub, businessUnit, masterBusinessUnit, session);
    }


    public GWorkOrderOperationSteps getGWorkOrderOperationStep(String workOrder, String operationCode, String stepOrder, String stepOrderSub, String businessUnit, String masterBusinessUnit, Session session) {
        GWorkOrderOperationSteps response = null;
        //Build the query string:
        StringBuilder sql = new StringBuilder(512);
        sql.append("Select WORK_ORDER, \n");
        sql.append("       STEP_SN, \n");
        sql.append("       GROUP_ID, \n");
        sql.append("       ROUTE_REV, \n");
        sql.append("       OPERATION_CODE, \n");
        sql.append("       STEP_ORDER, \n");
        sql.append("       ALT_OPERATION, \n");
        sql.append("       OPERATION_HOURS, \n");
        sql.append("       BUSINESS_UNIT, \n");
        sql.append("       WORK_CENTER, \n");
        sql.append("       OPERATION_STATUS, \n");
        sql.append("       DEPT_CODE, \n");
        sql.append("       REWORK_TYPE, \n");
        sql.append("       PROCESS_CODE, \n");
        sql.append("       TOOL_NUM, \n");
        sql.append("       PRIORITY_OVERRIDE_TYPE, \n");
        sql.append("       SKILL_LEVEL, \n");
        sql.append("       LAUNCH_EXTERNAL_TYPE, \n");
        sql.append("       STEP_ORDER_DESC, \n");
        sql.append("       R_STATUS, \n");
        sql.append("       WHO_MODIFIED_STEP, \n");
        sql.append("       DATE_MODIFIED_STEP, \n");
        sql.append("       HOST_MRP_TYPE, \n");
        sql.append("       HOST_ORGANIZATION, \n");
        sql.append("       HOST_LAST_IMPORT_DATE, \n");
        sql.append("       HOST_ITEMID, \n");
        sql.append("       STEP_ORDER_SUB, \n");
        sql.append("       FROM_HOST, \n");
        sql.append("       REWORK_STEP, \n");
        sql.append("       STEP_ORDER_MTSN, \n");
        sql.append("       STEP_ORDER_ATTACHMENT_GRP, \n");
        sql.append("       OP_CONTROL_INSPECTION, \n");
        sql.append("       OP_CONTROL_MANUFACTURING, \n");
        sql.append("       OP_CONTROL_OSP, \n");
        sql.append("       QTY_ACCEPTED, \n");
        sql.append("       QTY_SCRAP, \n");
        sql.append("       QTY_NCR, \n");
        sql.append("       QTY_MFG, \n");
        sql.append("       G_WORK_ORDER_OPER_STEPS_PK, \n");
        sql.append("       OPCODE_REVISION, \n");
        sql.append("       PLAN_NUMBER, \n");
        sql.append("       PLAN_REVISION, \n");
        sql.append("       PLAN_APPROVAL_STATUS, \n");
        sql.append("       CHANGE_EVENT_NUM, \n");
        sql.append("       G_OPERATION_HIST_PK, \n");
        sql.append("       IS_STEP_REVERSED_FROM_COMPLETE, \n");
        sql.append("       MFG_PCT_COMPLETE, \n");
        sql.append("       STEP_QTY \n");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sql.append("where STEP_SN = ( \n");
        sql.append("  Select Max(STEP_SN) \n");
        sql.append("  from G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sql.append("  where (WORK_ORDER = :workOrder) \n");
        sql.append("  and (OPERATION_CODE = :operation) \n");
        if( stepOrder != null) {
            sql.append("  and (STEP_ORDER = :stepOrder) \n");
        } else {
            sql.append("  and (STEP_ORDER IS NULL) \n");
        }
        if( stepOrderSub != null) {
            sql.append("  and (STEP_ORDER_SUB = :stepOrderSub) \n");
        } else {
            sql.append("  and (STEP_ORDER_SUB IS NULL) \n");
        }
        sql.append("  and business_unit in (:businessUnit, :masterBusinessUnit) \n");
        sql.append("  ) \n");
        sql.append("and business_unit in (:businessUnit, :masterBusinessUnit) \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("operation", operationCode);
        if( stepOrder != null) {
            query.setParameter("stepOrder", Long.parseLong(stepOrder));
        }
        if( stepOrderSub != null) {
            query.setParameter("stepOrderSub", Long.parseLong(stepOrderSub));
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);

        Object[] queryResponse = (Object[]) query.uniqueResult();
        if (queryResponse != null) {
            response = new GWorkOrderOperationSteps(queryResponse);
        }

        return response;
    }

    public List<GWorkOrderOperationSteps> getOrderedGWorkOrderOperationSteps(String workOrder, String operationCode, Long stepOrder, Long stepOrderSub, String businessUnit, String masterBusinessUnit) {
        return getOrderedGWorkOrderOperationSteps(sessionFactory.getCurrentSession(), workOrder, operationCode, stepOrder, stepOrderSub, businessUnit, masterBusinessUnit);
    }

    public List<GWorkOrderOperationSteps> getOrderedGWorkOrderOperationSteps(Session session, String workOrder, String operationCode, Long stepOrder, Long stepOrderSub, String businessUnit, String masterBusinessUnit) {
        //Build the query string:
        StringBuilder sql = new StringBuilder(512);
        sql.append("Select WORK_ORDER, \n");
        sql.append("       STEP_SN, \n");
        sql.append("       GROUP_ID, \n");
        sql.append("       ROUTE_REV, \n");
        sql.append("       OPERATION_CODE, \n");
        sql.append("       STEP_ORDER, \n");
        sql.append("       ALT_OPERATION, \n");
        sql.append("       OPERATION_HOURS, \n");
        sql.append("       BUSINESS_UNIT, \n");
        sql.append("       WORK_CENTER, \n");
        sql.append("       OPERATION_STATUS, \n");
        sql.append("       DEPT_CODE, \n");
        sql.append("       REWORK_TYPE, \n");
        sql.append("       PROCESS_CODE, \n");
        sql.append("       TOOL_NUM, \n");
        sql.append("       PRIORITY_OVERRIDE_TYPE, \n");
        sql.append("       SKILL_LEVEL, \n");
        sql.append("       LAUNCH_EXTERNAL_TYPE, \n");
        sql.append("       STEP_ORDER_DESC, \n");
        sql.append("       R_STATUS, \n");
        sql.append("       WHO_MODIFIED_STEP, \n");
        sql.append("       DATE_MODIFIED_STEP, \n");
        sql.append("       HOST_MRP_TYPE, \n");
        sql.append("       HOST_ORGANIZATION, \n");
        sql.append("       HOST_LAST_IMPORT_DATE, \n");
        sql.append("       HOST_ITEMID, \n");
        sql.append("       STEP_ORDER_SUB, \n");
        sql.append("       FROM_HOST, \n");
        sql.append("       REWORK_STEP, \n");
        sql.append("       STEP_ORDER_MTSN, \n");
        sql.append("       STEP_ORDER_ATTACHMENT_GRP, \n");
        sql.append("       OP_CONTROL_INSPECTION, \n");
        sql.append("       OP_CONTROL_MANUFACTURING, \n");
        sql.append("       OP_CONTROL_OSP, \n");
        sql.append("       QTY_ACCEPTED, \n");
        sql.append("       QTY_SCRAP, \n");
        sql.append("       QTY_NCR, \n");
        sql.append("       QTY_MFG, \n");
        sql.append("       G_WORK_ORDER_OPER_STEPS_PK, \n");
        sql.append("       OPCODE_REVISION, \n");
        sql.append("       PLAN_NUMBER, \n");
        sql.append("       PLAN_REVISION, \n");
        sql.append("       PLAN_APPROVAL_STATUS, \n");
        sql.append("       CHANGE_EVENT_NUM, \n");
        sql.append("       G_OPERATION_HIST_PK, \n");
        sql.append("       IS_STEP_REVERSED_FROM_COMPLETE, \n");
        sql.append("       MFG_PCT_COMPLETE, \n");
        sql.append("       STEP_QTY \n");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sql.append("where STEP_SN IN ( \n");
        sql.append("  Select Max(STEP_SN) \n");
        sql.append("  from G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sql.append("  where business_unit in (:businessUnit, :masterBusinessUnit) \n");
        if(!isNullorEmpty(workOrder)) {
            sql.append("  and (WORK_ORDER = :workOrder) \n");
        }
        if(!isNullorEmpty(operationCode)) {
            sql.append("  and (OPERATION_CODE = :operation) \n");
        }
        if(!isNull(stepOrder)) {
            sql.append("  and (STEP_ORDER = :stepOrder) \n");
        }
        if(!isNull(stepOrderSub)) {
            sql.append("  and (STEP_ORDER_SUB = :stepOrderSub) \n");
        }
        sql.append("  group by GROUP_ID \n");
        sql.append("  ) \n");
        sql.append("and business_unit in (:businessUnit, :masterBusinessUnit) \n");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!isNullorEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(operationCode)) {
            query.setParameter("operation", operationCode);
        }
        if(!isNull(stepOrder)) {
            query.setParameter("stepOrder", stepOrder);
        }
        if(!isNull(stepOrderSub)) {
            query.setParameter("stepOrderSub", stepOrderSub);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);

        List<Object[]> queryResponse = (List<Object[]>)query.list();
        List<GWorkOrderOperationSteps> response = new ArrayList<>();
        if (!isNull(queryResponse) && !queryResponse.isEmpty()) {
            for(Object[] item : queryResponse) {
                response.add(new GWorkOrderOperationSteps(item));
            }
        }

        return response;
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(String workOrder, String operationCode, Long stepOrder, Long stepOrderSub, String businessUnit, String masterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        //Build the query string:
        StringBuilder sql = new StringBuilder(512);
        sql.append("Select WORK_ORDER, \n");
        sql.append("       STEP_SN, \n");
        sql.append("       GROUP_ID, \n");
        sql.append("       ROUTE_REV, \n");
        sql.append("       OPERATION_CODE, \n");
        sql.append("       STEP_ORDER, \n");
        sql.append("       ALT_OPERATION, \n");
        sql.append("       OPERATION_HOURS, \n");
        sql.append("       BUSINESS_UNIT, \n");
        sql.append("       WORK_CENTER, \n");
        sql.append("       OPERATION_STATUS, \n");
        sql.append("       DEPT_CODE, \n");
        sql.append("       REWORK_TYPE, \n");
        sql.append("       PROCESS_CODE, \n");
        sql.append("       TOOL_NUM, \n");
        sql.append("       PRIORITY_OVERRIDE_TYPE, \n");
        sql.append("       SKILL_LEVEL, \n");
        sql.append("       LAUNCH_EXTERNAL_TYPE, \n");
        sql.append("       STEP_ORDER_DESC, \n");
        sql.append("       R_STATUS, \n");
        sql.append("       WHO_MODIFIED_STEP, \n");
        sql.append("       DATE_MODIFIED_STEP, \n");
        sql.append("       HOST_MRP_TYPE, \n");
        sql.append("       HOST_ORGANIZATION, \n");
        sql.append("       HOST_LAST_IMPORT_DATE, \n");
        sql.append("       HOST_ITEMID, \n");
        sql.append("       STEP_ORDER_SUB, \n");
        sql.append("       FROM_HOST, \n");
        sql.append("       REWORK_STEP, \n");
        sql.append("       STEP_ORDER_MTSN, \n");
        sql.append("       STEP_ORDER_ATTACHMENT_GRP, \n");
        sql.append("       OP_CONTROL_INSPECTION, \n");
        sql.append("       OP_CONTROL_MANUFACTURING, \n");
        sql.append("       OP_CONTROL_OSP, \n");
        sql.append("       QTY_ACCEPTED, \n");
        sql.append("       QTY_SCRAP, \n");
        sql.append("       QTY_NCR, \n");
        sql.append("       QTY_MFG, \n");
        sql.append("       G_WORK_ORDER_OPER_STEPS_PK, \n");
        sql.append("       OPCODE_REVISION, \n");
        sql.append("       PLAN_NUMBER, \n");
        sql.append("       PLAN_REVISION, \n");
        sql.append("       PLAN_APPROVAL_STATUS, \n");
        sql.append("       CHANGE_EVENT_NUM, \n");
        sql.append("       G_OPERATION_HIST_PK, \n");
        sql.append("       IS_STEP_REVERSED_FROM_COMPLETE, \n");
        sql.append("       MFG_PCT_COMPLETE, \n");
        sql.append("       STEP_QTY \n");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sql.append("where STEP_SN = ( \n");
        sql.append("  Select Max(STEP_SN) \n");
        sql.append("  from G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sql.append("  where business_unit in (:businessUnit, :masterBusinessUnit) \n");
        if(!isNullorEmpty(workOrder)) {
            sql.append("  and (WORK_ORDER = :workOrder) \n");
        }
        if(!isNullorEmpty(operationCode)) {
            sql.append("  and (OPERATION_CODE = :operation) \n");
        }
        if(!isNull(stepOrder)) {
            sql.append("  and (STEP_ORDER = :stepOrder) \n");
        }
        if(!isNull(stepOrderSub)) {
            sql.append("  and (STEP_ORDER_SUB = :stepOrderSub) \n");
        }
        sql.append("  ) \n");
        sql.append("and business_unit in (:businessUnit, :masterBusinessUnit) \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!isNullorEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(operationCode)) {
            query.setParameter("operation", operationCode);
        }
        if(!isNull(stepOrder)) {
            query.setParameter("stepOrder", stepOrder);
        }
        if(!isNull(stepOrderSub)) {
            query.setParameter("stepOrderSub", stepOrderSub);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);

        List<Object[]> queryResponse = (List<Object[]>)query.list();
        List<GWorkOrderOperationSteps> response = new ArrayList<>();
        if (!isNull(queryResponse) && !queryResponse.isEmpty()) {
            for(Object[] item : queryResponse) {
                response.add(new GWorkOrderOperationSteps(item));
            }
        }

        return response;
    }

    public void saveGWorkOrders(GWorkOrders gWorkOrders) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            saveGWorkOrders(session, gWorkOrders);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public void saveGWorkOrders(Session session, GWorkOrders gWorkOrders) {
        GWorkOrdersAudit gWorkOrdersAudit = new GWorkOrdersAudit();
        session.saveOrUpdate(gWorkOrders);
        copyProperties(gWorkOrders, gWorkOrdersAudit);
        session.saveOrUpdate(gWorkOrdersAudit);
    }

    public void reactivateGWorkOrders(GWorkOrders gWorkOrders) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
//            GWorkOrdersAudit gWorkOrdersAudit = new GWorkOrdersAudit();
            session.saveOrUpdate(gWorkOrders);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public void revertGWorkOrderOperationSteps(Session session, GWorkOrderOperationSteps record, long routeRev, String loginId) {
        record.setRStatus("A");
        record.setRouteRev(routeRev);
        record.setWhoModifiedStep(loginId);
        record.setDateModifiedStep(dateUtils.getCurrentUTCDate());
        session.update(record);
    }

    public void saveGWorkOrderOperationSteps(GWorkOrderOperationSteps gWorkOrderOperationSteps, boolean isNew) {
        Transaction tx = null;
        ZNextId zNextIdStepSn = null;
        if(gWorkOrderOperationSteps.getStepSn() == 0){
            zNextIdStepSn = getNext("G_WORK_ORDER_OPERATION_STEPS", gWorkOrderOperationSteps.getBusinessUnit(), "STEP_SN");
            gWorkOrderOperationSteps.setStepSn(zNextIdStepSn.getNextId());
        }
        ZNextId zNextIdGroupId = null;
        if(gWorkOrderOperationSteps.getGroupId()== 0){
            zNextIdGroupId = getNext("G_WORK_ORDER_OPERATION_STEPS", gWorkOrderOperationSteps.getBusinessUnit(), "GROUP_ID");
            gWorkOrderOperationSteps.setGroupId(zNextIdGroupId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNew) {
                session.save(gWorkOrderOperationSteps);
            } else {
                session.saveOrUpdate(gWorkOrderOperationSteps);
            }
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    /**
     * Saves or updates a custom data summary record using proper upsert logic.
     * This method queries for an existing record first, then merges with the PK if it exists.
     * This ensures no constraint violations occur when records already exist.
     *
     * @param session The Hibernate session to use
     * @param record The SnCustomDataSummary record to save or update
     */
    public void saveOrUpdateCustomDataSummaryRecord(Session session, SnCustomDataSummary record) {
        // Query for existing record with same unique key (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID)
        String findHql = "FROM SnCustomDataSummary " +
                         "WHERE businessUnit = :businessUnit " +
                         "AND snsn = :snsn " +
                         "AND elementId = :elementId " +
                         "AND (batchNumber = :batchNumber OR (batchNumber IS NULL AND :batchNumber IS NULL))";

        org.hibernate.query.Query<SnCustomDataSummary> findQuery = session.createQuery(findHql, SnCustomDataSummary.class);
        findQuery.setParameter("businessUnit", record.getBusinessUnit());
        findQuery.setParameter("snsn", record.getSnsn());
        findQuery.setParameter("elementId", record.getElementId());
        findQuery.setParameter("batchNumber", record.getBatchNumber());

        SnCustomDataSummary existing = findQuery.uniqueResult();

        // If exists, set PK for merge to update; otherwise merge will insert
        if (existing != null) {
            record.setSnCustomDataSummaryPk(existing.getSnCustomDataSummaryPk());
        }

        // Use merge for both insert and update
        session.merge(record);
    }

    /**
     * Upserts (inserts or updates) a custom data summary entry with batch-aware logic:
     * - If batchNumber is not null, removes NULL batch entries for this snsn and elementId
     * - Delegates to saveOrUpdateCustomDataSummaryRecord for the actual upsert logic
     *
     * @param businessUnit The business unit
     * @param snsn The serial number system number
     * @param batchNumber The batch number (can be null)
     * @param elementId The element ID
     * @param displayName The display name for the element
     * @param elementValue The element value
     * @param dataType The data type of the element
     */
    public void upsertCustomDataSummaryValue(String businessUnit, long snsn, String batchNumber,
                                               String elementId, String displayName, String elementValue, String dataType) {
        Session session = sessionFactory.getCurrentSession();

        // If saving a non-NULL batch, first remove NULL batch entries for this element
        if (batchNumber != null) {
            String deleteNullBatchHql = "DELETE FROM SnCustomDataSummary " +
                                         "WHERE businessUnit = :businessUnit " +
                                         "AND snsn = :snsn " +
                                         "AND elementId = :elementId " +
                                         "AND batchNumber IS NULL";

            session.createQuery(deleteNullBatchHql)
                    .setParameter("businessUnit", businessUnit)
                    .setParameter("snsn", snsn)
                    .setParameter("elementId", elementId)
                    .executeUpdate();
        }

        // Create the record with all fields set
        SnCustomDataSummary record = new SnCustomDataSummary();
        record.setBusinessUnit(businessUnit);
        record.setSnsn(snsn);
        record.setBatchNumber(batchNumber);
        record.setElementId(elementId);
        record.setDisplayName(displayName);
        record.setElementValue(elementValue);
        record.setDataType(dataType);

        // Delegate to core upsert method (which queries and merges)
        saveOrUpdateCustomDataSummaryRecord(session, record);
    }

    public List<GWorkOrderOperationSteps> getAllWorkOrderOperationSteps(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getAllWorkOrderOperationSteps(session, workOrder, businessUnit);
    }

    public List<GWorkOrderOperationSteps> getAllWorkOrderOperationSteps(Session session, String workOrder, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWorkOrderOperationSteps> criteria = builder.createQuery(GWorkOrderOperationSteps.class);
        Root<GWorkOrderOperationSteps> root = criteria.from(GWorkOrderOperationSteps.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.asc(root.get("changeEventNum")),
                builder.asc(root.get("stepOrder")),
                builder.asc(root.get("stepOrderSub")),
                builder.desc(root.get("stepSn"))
        );

        List<GWorkOrderOperationSteps> rlist = session.createQuery(criteria).getResultList();

        return rlist;
    }

    //This method fetches the list of Work Order Operations, Step order, and Sub Step
    //for a given Work Order and Business Unit from G_WORK_ORDER_OPERATIONS_STEPS using the latest ROUTE_REV
    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(String workOrder, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        //sql.append("select WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, ROUTE_REV ");
        sql.append("select W.* ");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS W " + getNolockString());
        sql.append("where WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" and R_STATUS = :R_STATUS and ROUTE_REV = ");
        sql.append(" (select max(ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS " + getNolockString());
        sql.append("  where WORK_ORDER = W.WORK_ORDER and BUSINESS_UNIT = W.BUSINESS_UNIT ");
        sql.append("   and R_STATUS = W.R_STATUS and OPERATION_CODE = W.OPERATION_CODE ");
        sql.append("   and STEP_ORDER = W.STEP_ORDER and STEP_ORDER_SUB = W.STEP_ORDER_SUB) ");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("R_STATUS", "A");
        List<GWorkOrderOperationSteps> responseList = query.list();
        return responseList;
    }

    public List<WorkListResults> getWoList(String partNumber,
            String workOrder,
            String workCenter,
            String factoryCode,
            String currentOperation,
            String warehouse,
            String lastOperation,
            String serialNumber,
            String dateReleased1,
            String workOrderStatus,
            List<String> businessUnits,
            long maxRecordCount,
            String projectAccess1,
            String activateProjAccs,
            Long sigNumOfPrjCh,
            String inclNullProjects,
            String loginId) throws ParseException {
        Date dateReleased = null;
        if ((dateReleased1 != null) && (!dateReleased1.isEmpty())) {
            String startDateString = dateReleased1;
            DateFormat df = new SimpleDateFormat("MM/dd/yyyy");

            try {
                dateReleased = df.parse(startDateString);
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }

        System.out.println("dateReleased " + dateReleased);
        System.out.println("projectAccess1 " + projectAccess1);
        System.out.println("activateProjAccs " + activateProjAccs);
        System.out.println("sigNumOfPrjCh " + sigNumOfPrjCh);
        System.out.println("inclNullProjects " + inclNullProjects);
        System.out.println("loginId " + loginId);
        System.out.println("workOrderStatus " + workOrderStatus);
        List<WorkListResults> response = new ArrayList();

        if (businessUnits != null) {
            StringBuilder rvSubQuery = new StringBuilder(200)
                    .append("WITH RV AS\n")
                    .append("  (SELECT BUSINESS_UNIT,\n")
                    .append("    WORK_ORDER,\n")
                    .append("    MAX(STEP_SN) AS STEP_SN\n")
                    .append("  FROM G_WORK_ORDER_OPERATION_STEPS A1 "+getNolockString())
                    .append("  WHERE R_STATUS    = 'A'\n")
                    .append("  AND BUSINESS_UNIT = :businessUnit\n")
                    .append("  AND ROUTE_REV    <=\n")
                    .append("    (SELECT MAX(ROUTE_REV)\n")
                    .append("    FROM G_WORK_ORDER_OPERATION_STEPS A2 "+getNolockString())
                    .append("    WHERE A1.WORK_ORDER   = A2.WORK_ORDER\n")
                    .append("    AND A1.BUSINESS_UNIT  = A2.BUSINESS_UNIT\n")
                    .append("    AND A1.STEP_ORDER     = A2.STEP_ORDER\n")
                    .append("    AND A1.STEP_ORDER_SUB = A2.STEP_ORDER_SUB\n")
                    .append("    )\n")
                    .append("  GROUP BY BUSINESS_UNIT,\n")
                    .append("    WORK_ORDER,\n")
                    .append("    GROUP_ID\n")
                    .append("  )");
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);

            if ((ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL))
                    && (workCenter != null || currentOperation != null || lastOperation != null)) {
                sql.append(rvSubQuery.toString());
            }

            sql.append("SELECT G.WORK_ORDER,\n"
                    + "  G.PART_NUMBER,\n"
                    + "  G.WORK_ORDER_STATUS,\n"
                    + "  G.PART_REVISION,\n"
                    + "  G.PROJECT,\n"
                    + "  G.ORDER_QTY,\n"
                    + "  G.SCH_COMPLETE_DATE,\n"
                    + "  G.ROUTE_REV,\n"
                    + //            "  count(G.WORK_ORDER) AS record_count,\n" +
                    "  COALESCE(\n"
                    + "  (SELECT H.PART_IS_ON_HOLD\n"
                    + "  FROM G_ITEM_MASTER_HOLD H\n"
                    + "  WHERE H.PART_NUMBER  = G.PART_NUMBER\n"
                    + "  AND H.BUSINESS_UNIT IN :businessUnits\n"
                    + "  AND H.HOLDSN         =\n"
                    + "    (SELECT MAX(HOLDSN)\n"
                    + "    FROM G_ITEM_MASTER_HOLD\n"
                    + "    WHERE PART_NUMBER = H.PART_NUMBER\n"
                    + "    AND BUSINESS_UNIT = H.BUSINESS_UNIT\n"
                    + "    )\n"
                    + "  ), 'F') AS PART_HELD,\n"
                    + "  COALESCE(\n"
                    + "  (SELECT DISTINCT 'T'\n"
                    + "  FROM NONCONFORM N\n"
                    + "  WHERE N.NC_PN        = G.PART_NUMBER\n"
                    + "  AND N.BUSINESS_UNIT  = G.BUSINESS_UNIT\n"
                    + "  AND N.NC_STATUS NOT IN ('VD','CLS')\n"
                    + "  ), 'F') AS OPEN_NC\n"
                    + "FROM g_work_orders G\n"
                    + "WHERE G.r_status    = 'A'\n"
                    + "AND G.BUSINESS_UNIT = :businessUnit\n");

            if (partNumber != null) {
                if (partNumber.contains("%") || partNumber.contains("_")) {
                    sql.append("AND G.PART_NUMBER like :partNumber\n");
                } else {
                    sql.append("AND G.PART_NUMBER = :partNumber\n");
                }
            }

            if (workOrder != null) {
                if (workOrder.contains("%") || workOrder.contains("_")) {
                    sql.append("AND G.WORK_ORDER like :workOrder\n");
                } else {
                    sql.append("AND G.WORK_ORDER = :workOrder\n");
                }
            }

            if (dateReleased != null) {
                sql.append("AND G.JOBDATE  = :dateReleased\n");
            }

            if (factoryCode != null) {
                if (factoryCode.contains("%") || factoryCode.contains("_")) {
                    sql.append("AND G.FACTORY_CODE like :factoryCode\n");
                } else {
                    sql.append("AND G.FACTORY_CODE = :factoryCode\n");
                }
            }

            if (warehouse != null) {
                if (warehouse.contains("%") || warehouse.contains("_")) {
                    sql.append("AND G.WAREHOUSE like :warehouse\n");
                } else {
                    sql.append("AND G.WAREHOUSE = :warehouse\n");
                }
            }

            if (serialNumber != null) {
                if (serialNumber.contains("%") || serialNumber.contains("_")) {
                    sql.append("AND (G.WORK_ORDER IN (SELECT WORK_ORDER FROM G_SERIAL_ASSIGN S WHERE S.SERIALNUM like :serialNumber AND S.BUSINESS_UNIT = :businessUnit))\n");
                } else {
                    sql.append("AND (G.WORK_ORDER IN (SELECT WORK_ORDER FROM G_SERIAL_ASSIGN S WHERE S.SERIALNUM = :serialNumber AND S.BUSINESS_UNIT = :businessUnit))\n");
                }
            }

            if (workOrderStatus != null) {
                if ("Both".equals(workOrderStatus)) {
                    sql.append("AND (G.WORK_ORDER_STATUS = 'REL' OR G.WORK_ORDER_STATUS = 'WIP')\n");
                } else {
                    sql.append("AND G.WORK_ORDER_STATUS = :workOrderStatus\n");
                }
            }

            if (workCenter != null || currentOperation != null || lastOperation != null) {
                sql.append("AND EXISTS\n (");

                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append(rvSubQuery.toString());
                }

                if (workCenter != null) {
                    sql.append(" SELECT 1\n"
                            + "FROM G_WORK_ORDER_OPERATION_STEPS R "+getNolockString()+",\n"
                            + "  RV\n"
                            + "WHERE R.BUSINESS_UNIT = :businessUnit\n"
                            + "AND RV.WORK_ORDER     = G.WORK_ORDER\n"
                            + "AND R.STEP_SN         = RV.STEP_SN\n");

                    if (workCenter.contains("%") || workCenter.contains("_")) {
                        sql.append("AND R.WORK_CENTER like :workCenter\n");
                    } else {
                        sql.append("AND R.WORK_CENTER = :workCenter\n");
                    }
                }

                if (lastOperation != null) {
                    if (workCenter != null) {
                        sql.append("INTERSECT\n");
                    }

                    sql.append("SELECT 1\n"
                            + "FROM G_WORK_ORDER_OPERATION_STEPS R0 "+getNolockString()+",\n"
                            + "  (SELECT MAX(R.STEP_ORDER) AS STEP_ORDER,\n"
                            + "    MAX(R.STEP_ORDER_SUB)   AS STEP_ORDER_SUB,\n"
                            + "    R.WORK_ORDER\n"
                            + "  FROM G_WORK_ORDER_OPERATION_STEPS R "+getNolockString()+",\n"
                            + "    RV\n"
                            + "  WHERE R.BUSINESS_UNIT   = :businessUnit\n"
                            + "  AND RV.WORK_ORDER       = R.WORK_ORDER\n"
                            + "  AND R.STEP_SN           = RV.STEP_SN\n"
                            + "  AND R.OPERATION_STATUS = 'C'\n"
                            + "  GROUP BY R.WORK_ORDER    \n"
                            + "  ) R1\n"
                            + "WHERE R0.STEP_ORDER      = R1.STEP_ORDER\n"
                            + "AND R0.STEP_ORDER_SUB    = R1.STEP_ORDER_SUB\n"
                            + "AND R0.WORK_ORDER        = R1.WORK_ORDER\n"
                            + "AND R0.BUSINESS_UNIT     = :businessUnit\n"
                            + "AND R0.WORK_ORDER        = G.WORK_ORDER\n"
                            + "AND R0.OPERATION_STATUS = 'C'\n");

                    if (lastOperation.contains("%") || lastOperation.contains("_")) {
                        sql.append("AND R0.OPERATION_CODE like :lastOperation\n");
                    } else {
                        sql.append("AND R0.OPERATION_CODE = :lastOperation\n");
                    }
                }

                if (currentOperation != null) {
                    if (workCenter != null || lastOperation != null) {
                        sql.append("INTERSECT\n");
                    }

                    sql.append("SELECT 1\n"
                            + "FROM G_WORK_ORDER_OPERATION_STEPS R0 "+getNolockString()+",\n"
                            + "  (SELECT MIN(R.STEP_ORDER) AS STEP_ORDER,\n"
                            + "    MIN(R.STEP_ORDER_SUB)   AS STEP_ORDER_SUB, R.WORK_ORDER\n"
                            + "  FROM G_WORK_ORDER_OPERATION_STEPS R "+getNolockString()+",\n"
                            + "    RV\n"
                            + "  WHERE R.BUSINESS_UNIT  = :businessUnit\n"
                            + "  AND RV.WORK_ORDER      = R.WORK_ORDER\n"
                            + "  AND R.STEP_SN          = RV.STEP_SN\n"
                            + "  AND R.OPERATION_STATUS <> 'C'\n"
                            + "  GROUP BY R.WORK_ORDER\n"
                            + "  ) R1\n"
                            + "WHERE R0.STEP_ORDER     = R1.STEP_ORDER\n"
                            + "AND R0.STEP_ORDER_SUB   = R1.STEP_ORDER_SUB\n"
                            + "AND R0.WORK_ORDER       = R1.WORK_ORDER\n"
                            + "AND R0.BUSINESS_UNIT    = :businessUnit\n"
                            + "AND R0.WORK_ORDER       = G.WORK_ORDER\n"
                            + "AND R0.OPERATION_STATUS <> 'C'\n");

                    if (currentOperation.contains("%") || currentOperation.contains("_")) {
                        sql.append("AND R0.OPERATION_CODE like :currentOperation\n");
                    } else {
                        sql.append("AND R0.OPERATION_CODE = :currentOperation\n");
                    }
                }

                sql.append(") \n");
            }

//            boolean inclNullProjs = Boolean.parseBoolean(inclNullProjects);
            String primaryBusinessUnit = businessUnits.get(0);

            ProjectAccess projAccess = new ProjectAccess();
            String projFilteredQuery = projAccess.CreateProjectSQL("G.PROJECT", projectAccess1, loginId, primaryBusinessUnit, sigNumOfPrjCh, inclNullProjects);
            sql.append(projFilteredQuery);

            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());

            query = projAccess.ProjAccessDataBind(query, loginId, primaryBusinessUnit);

            //Add parameters in:
            query.setParameterList("businessUnits", businessUnits);
            query.setParameter("businessUnit", primaryBusinessUnit);

            if (partNumber != null) {
                query.setParameter("partNumber", partNumber);
            }
            if (workOrder != null) {
                query.setParameter("workOrder", workOrder);
            }
            if (dateReleased != null) {
                query.setParameter("dateReleased", dateReleased);
            }
            if (factoryCode != null) {
                query.setParameter("factoryCode", factoryCode);
            }
            if (warehouse != null) {
                query.setParameter("warehouse", warehouse);
            }
            if (serialNumber != null) {
                query.setParameter("serialNumber", serialNumber);
            }
            if (workCenter != null) {
                query.setParameter("workCenter", workCenter);
            }
            if (lastOperation != null) {
                query.setParameter("lastOperation", lastOperation);
            }
            if (currentOperation != null) {
                query.setParameter("currentOperation", currentOperation);
            }
            if (workOrderStatus != null && !("Both".equals(workOrderStatus))) {
                query.setParameter("workOrderStatus", workOrderStatus);
            }
            if (maxRecordCount > 0) {
                query.setMaxResults((int) maxRecordCount);
            }
            logger.debug(sql.toString());
            //Get query response and convert it to required return object:
            List<Object[]> mainQueryResponse = query.list();
            WorkListResults woList;

            if (mainQueryResponse.size() > 1000) {
                WorkListResults woItem = new WorkListResults();
                woItem.setMessage("So many records");
                woItem.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.add(woItem);
                return response;
            }

            StringBuilder sql_sub_query = new StringBuilder(2048);
            sql_sub_query.append("SELECT OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB,OPERATION_STATUS, LAUNCH_EXTERNAL_TYPE, " +
                    "WORK_CENTER,WHO_MODIFIED_STEP,DATE_MODIFIED_STEP,OP_CONTROL_INSPECTION, " +
                    "OP_CONTROL_MANUFACTURING,OP_CONTROL_OSP, WORK_ORDER, STEP_QTY \n"
                    + "FROM G_WORK_ORDER_OPERATION_STEPS R "+getNolockString()
                    + "WHERE R.BUSINESS_UNIT = :businessUnit AND R.R_STATUS = 'A'\n"
                    + "AND R.STEP_SN        IN\n"
                    + "  (SELECT MAX(STEP_SN) AS STEP_SN\n"
                    + "  FROM G_WORK_ORDER_OPERATION_STEPS A1 "+getNolockString()
                    + "  WHERE WORK_ORDER = :workOrder\n"
                    + "  AND BUSINESS_UNIT = :businessUnit\n"
                    + "  AND ROUTE_REV    <= :route_rev\n"
                    + "  GROUP BY GROUP_ID) \n"
                    + "  ORDER by STEP_ORDER, STEP_ORDER_SUB");
            System.out.println("Subquery : " + sql_sub_query.toString());

            for (Object[] record : mainQueryResponse) {
                woList = new WorkListResults();

                woList.updateObject(record);

                NativeQuery query1 = session.createNativeQuery(sql_sub_query.toString());

                //Add parameters in:
                query1.setParameter("businessUnit", primaryBusinessUnit);
                query1.setParameter("workOrder", record[0]);
                query1.setParameter("route_rev", record[7]);

                List<WorkListRouting> woRouteResponse = new ArrayList();

                List<Object[]> subQueryResponse = query1.list();

                WorkListRouting woRoutingList = null;

                for (Object[] record1 : subQueryResponse) {
                    woRoutingList = new WorkListRouting();
                    woRoutingList.updateObject(
                            record1,
                            woList.getPartNumber(),
                            woList.getOrderQty());
                    woRouteResponse.add(woRoutingList);
                }

                Collections.sort(woRouteResponse, (Object o1, Object o2) -> {
                    WorkListRouting woListRouting1 = (WorkListRouting) o1;
                    WorkListRouting woListRouting2 = (WorkListRouting) o2;
                    int result = Long.compare(woListRouting1.getStepOrder(), woListRouting2.getStepOrder());
                    if (result == 0) {
                        result = Long.compare(woListRouting1.getStepOrderSub(), woListRouting2.getStepOrderSub());
                    }
                    return result;
                });
                if (!woRouteResponse.isEmpty()) {
                    woList.setWorkListRouting(woRouteResponse);
                    response.add(woList);
                }
            }

        }
        return response;
    }

    /**
     * This method fetches the list of Work Order Operations.
     *
     * @param workOrderList
     * @param businessUnit
     * @return
     */
    public List<String> getFilteredWorkOrderRecordsForManufacturedPart(List<String> workOrderList, String businessUnit) {
        String sql = " SELECT WORK_ORDER FROM G_WORK_ORDERS GWO "
                + " WHERE GWO.WORK_ORDER IN (:WORK_ORDER_LIST) "
                + " AND GWO.BUSINESS_UNIT = :BUSINESS_UNIT "
                + " AND NOT EXISTS "
                + " ( SELECT * FROM CFG_WORK_ORDERS_EXCLUSION CWOE WHERE "
                + " CWOE.WORK_ORDER_TYPE = GWO.WORK_ORDER_TYPE AND "
                + " CWOE.HOST_ORGANIZATION = GWO.HOST_ORGANIZATION AND "
                + " CWOE.BUSINESS_UNIT = GWO.BUSINESS_UNIT"
                + " ) ";

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        if (workOrderList.isEmpty()) {
            workOrderList.add("");
        }
        query.setParameterList("WORK_ORDER_LIST", workOrderList);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List<String> workOrders = query.list();
        return workOrders;
    }

    public List<Long> getGroupIdOfTheStepsThatAreChangedWithinChangeEventNum(List<Long> filterGroupIds,
                                                                             long changeEventNumber, String workOrder,
                                                                             String businessUnit) {
        String sql = " SELECT DISTINCT GROUP_ID " +
                " FROM G_WORK_ORDER_OPERATION_STEPS " + getNolockString() +
                " WHERE GROUP_ID IN (:filterGroupIds) " +
                " AND CHANGE_EVENT_NUM > 0 " +
                " AND CHANGE_EVENT_NUM <= :changeEventNumber " +
                " AND WORK_ORDER = :workOrder " +
                " AND BUSINESS_UNIT = :businessUnit ";
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        if (filterGroupIds.isEmpty()) {
            filterGroupIds.add(0L);
        }
        query.setParameterList("filterGroupIds", filterGroupIds);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("changeEventNumber",  ((changeEventNumber >= 0) ? changeEventNumber : 0));
        query.setParameter("workOrder", workOrder);
        List<Object> results = query.list();
        List<Long> groupIds = new ArrayList<>();
        for (Object groupId : results) {
            if (groupId != null) {
                groupIds.add(((BigDecimal) groupId).longValue());
            }
        }
        return groupIds;
    }
 public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsItems(WorkOrderOperationRequestDTO request, String businessUnit, List<String> businessUnitList, String showBatchOp) {
        boolean allowQueryLbu = "T".equals(request.getAllowQueryLbu());
        return getWorkOrderOperationsItems(
             request.getWorkOrder(), 
             businessUnit, 
             businessUnitList, 
             request.getRouteRev(), allowQueryLbu,
             0, showBatchOp,
             (request.isCheckChangeEventNumber() && request.getChangeEventNumber() != null) ? request.getChangeEventNumber(): null);
 }
    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsItems(
            String workOrder, 
            String businessUnit, 
            List<String> businessUnitList, 
            long routeRev, 
            boolean allowQueryLbu,
            long stepOrder,
            String showBatchOp) {
        return getWorkOrderOperationsItems(
                workOrder,
                businessUnit,
                businessUnitList,
                routeRev,
                allowQueryLbu,
                stepOrder, showBatchOp, null);
    }

    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsItems(
            String workOrder,
            String businessUnit,
            List<String> businessUnitList,
            long routeRev,
            boolean allowQueryLbu,
            long stepOrder,
            String showBatchOp,
            Long changeEventNumber,
            QueryOptionsDTO qOptions) {
        Session session = sessionFactory.getCurrentSession();
        return getWorkOrderOperationsItems(session, workOrder, businessUnit, businessUnitList, routeRev, allowQueryLbu, stepOrder, showBatchOp, changeEventNumber, qOptions);
    }
    //    TODO: remove this method
    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsItems(
            List<String> workOrderList,
            String businessUnit,
            List<String> businessUnitList,
            Long routeRev,
            boolean allowQueryLbu,
            long stepOrder,
            String showBatchOp,
            Long changeEventNumber,
            QueryOptionsDTO qOptions) {
        Session session = sessionFactory.getCurrentSession();
        return getWorkOrderOperationsItems(session, workOrderList, businessUnit, businessUnitList, routeRev, allowQueryLbu, stepOrder, showBatchOp, changeEventNumber, qOptions);
    }

    public List<Object[]> getWorkOrderOperationsItemsForPagination(
            String sfeWorkOrderPaginationCTE,
            String businessUnit,
            List<String> businessUnitList,
            Long routeRev,
            boolean allowQueryLbu,
            long stepOrder,
            String showBatchOp,
            Long changeEventNumber,
            QueryOptionsDTO qOptions,
            Map<String, String> loadOptions,
            Boolean exportingData,
            String loginId,
            String customer,
            String rStatus,
            Set<Long> stepSnSet) {
        Session session = sessionFactory.getCurrentSession();
        return getWorkOrderOperationsItemsForPagination(session, sfeWorkOrderPaginationCTE, businessUnit, businessUnitList,
                routeRev, allowQueryLbu, stepOrder, showBatchOp, changeEventNumber, qOptions, loadOptions, exportingData, loginId,
                customer, rStatus, stepSnSet);
    }

    public List<Object[]> getWorkOrderOperationsItemsForPagination( Session session,
                                                                             String sfeWorkOrderPaginationCTE,
                                                                             String businessUnit,
                                                                             List<String> businessUnitList,
                                                                             Long routeRev,
                                                                             boolean allowQueryLbu,
                                                                             long stepOrder,
                                                                             String showBatchOp,
                                                                             Long changeEventNumber,
                                                                             QueryOptionsDTO qOptions,
                                                                             Map<String, String> loadOptions,
                                                                             Boolean exportingData,
                                                                             String loginId,
                                                                             String customer,
                                                                             String rStatus,
                                                                             Set<Long> stepSnSet) {
        Long skipRows = 0L;
        Long takeRows = 0L;
        String filterString = "";
        String lockString = "";
        if(loadOptions == null) {
            loadOptions = new HashMap<>();
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }
        if (loadOptions.containsKey("filter")) {
            Map<String, Map<String,String>> columnMapping = ShopFloorWorkOrderRouteColumns.toMap();
            filterString = paginationUtilDAO.getFilterString(loadOptions.get("filter"), columnMapping);
            // Apply time calculation replacements to filter string (uses scds_* table aliases)
            filterString = applyTimeCalculationReplacementsForFilter(filterString);
        }

        // Extract all columns from filter and sort for custom data handling
        Set<String> allColumns = paginationUtilDAO.extractAllColumnsFromLoadOptions(loadOptions);
        Map<String, Map<String,String>> columnMapping = ShopFloorWorkOrderRouteColumns.toMap();
        Set<String> customDataColumns = paginationUtilDAO.identifyCustomDataColumns(allColumns, columnMapping);

        // Ensure time calculation columns are present when elapsedTime or remainingTime are requested
        ensureTimeCalculationColumnsPresent(allColumns, customDataColumns);

        logger.debug("SFE Pagination - Custom data columns identified: " + customDataColumns);

        if (loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
        }

        StringBuilder sb = new StringBuilder(11000);
        addWoOpStepItemsSubQueries(sb, lockString, allowQueryLbu);
        sb.append(COMMA_DELIMITER + NEW_LINE_SEPARATOR);
        sb.append(sfeWorkOrderPaginationCTE);
        sb.append(COMMA_DELIMITER + NEW_LINE_SEPARATOR);
        getWorkOrderOperationsItemsCTE(sb, filterString, "BaseWorkOperationCTE", lockString, allowQueryLbu,
                stepOrder, showBatchOp, changeEventNumber, qOptions, stepSnSet, customDataColumns);
        sb.append(COMMA_DELIMITER + NEW_LINE_SEPARATOR);
        CteQueryResponseDTO deduplicatedSFEListCTE = getDeduplicatedWorkOrderListCTE("finalSfeCTE", "BaseWorkOperationCTE");
        sb.append(deduplicatedSFEListCTE.getQueryString() + NEW_LINE_SEPARATOR);

        final String queryAlias = "PR";
        sb.append(paginationUtilDAO.getPaginatedResultsQueryString("finalSfeCTE", queryAlias));

        // Build sort clause
        StringBuilder sortQueryString = new StringBuilder();
        if (isListNullOrEmpty(sortOptions)) {
            sortQueryString.append("ORDER BY " + queryAlias + ".G_WORK_ORDERS_PK DESC ");
        } else {
            for (int i = 0; i< sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = ShopFloorWorkOrderRouteColumns.getMappedColumn(sortSelector);
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }

                if (columnInfo == null) {
                    // Column not found - use placeholder pattern (e.g., #elapsedTime, #remainingTime)
                    // Similar to PaginationUtilDAO.appendSortClause line 1013-1015
                    sortQueryString.append(i == 0 ? "ORDER BY " : ", ");
                    sortQueryString.append("#").append(sortSelector).append(" ").append(sortOrder);
                    sortQueryString.append("\n");
                } else {
                    sortQueryString.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, "PR", i == 0));
                    sortQueryString.append("\n");
                }
            }
        }

        // Apply time calculation replacements to sort clause (like sortClauseModifier pattern)
        // Uses PR.CD_* column aliases for final result set
        String finalSortClause = applyTimeCalculationReplacementsForSort(sortQueryString.toString());
        sb.append(finalSortClause);
        if(exportingData != null && !exportingData) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sb);
        }
        String sql = sb.toString();
        System.out.println("HABIB: TEST PASSED " + filterString);


        logger.debug("TWJ-8149: routeRev: " + routeRev);
        logger.debug("TWJ-8149: Step Order: " + stepOrder);
        logger.debug("TWJ-8149: BU: " + businessUnit);
        logger.debug("TWJ-8149: BU List: " + StringUtils.join(businessUnitList, ", "));
        logger.debug("TWJ-8149: End of Params Listing.");
        logger.debug("TWJ-8149: Query That is being performed: " + sql);

        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameterList( "buList", businessUnitList );
        if ( org.apache.maven.shared.utils.StringUtils.isNotEmpty( customer ) ) {
            query.setParameter( "customerId", customer );
        }
        if ( !isNullorEmpty( rStatus ) ) {
            query.setParameter( "rStatus", rStatus );
        }
        query.setParameter( "loginId", loginId );
        if(stepOrder != 0) {
            query.setParameter("stepOrder", stepOrder);
        }
        if(changeEventNumber != null && changeEventNumber >= 0) {
            query.setParameter("changeEventNumber", changeEventNumber);
        }
        if(!isNull(qOptions)) {
            Map<String, List> vars = qOptions.getLists();
            for (String key : vars.keySet()) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for ( String key : dates.keySet() ) {
                query.setParameter( key, dates.get( key ) );
            }
        }
        query.setParameter("loginId", loginId);
        if(exportingData != null && !exportingData) {
            query.setParameter("skipRows", skipRows);
            if(takeRows != null && takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        List<Object[]> queryResult = query.list();

        if(queryResult != null) {
            logger.debug("TWJ-8149: Total Record Found So Far: " + queryResult.size());
        } else {
            logger.debug("TWJ-8149: No Records Found");
        }
        return queryResult;
    }

    public CteQueryResponseDTO getDeduplicatedWorkOrderListCTE(String cteName, String sourceCte) {
        StringBuilder sql = new StringBuilder(512);
        sql.append(" ").append(cteName).append(" AS (\n");
        sql.append("    SELECT PR.* FROM (\n");
        sql.append("        SELECT t.*, \n");

        // Use ROW_NUMBER() to identify duplicates based on RI_RECORD_PK and RI_TRANSACT_SN
        sql.append("            ROW_NUMBER() OVER (PARTITION BY t.WORK_ORDER, t.STEP_ORDER, t.STEP_ORDER_SUB, t.BATCH_NUMBER \n");
        sql.append("                ORDER BY t.STEP_SN DESC) AS RN \n");

        sql.append("        FROM ").append(sourceCte).append(" t \n");
        sql.append("    ) PR \n");
        sql.append("    WHERE PR.RN = 1 \n");
        sql.append(")\n");

        CteQueryResponseDTO response = new CteQueryResponseDTO();
        response.setCteName(cteName);
        response.setQueryString(sql.toString());
        return response;
    }


    public void getWorkOrderOperationsItemsCTE(StringBuilder sb,
                                              String filterString,
                                              String cteName,
                                              String lockString,
                                              boolean allowQueryLbu,
                                              long stepOrder,
                                              String showBatchOp,
                                              Long changeEventNumber,
                                              QueryOptionsDTO qOptions,
                                              Set<Long> stepSnSet,
                                              Set<String> customDataColumns) {
        sb.append(" " + cteName + " AS (\n");
        sb.append("SELECT DISTINCT\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER,\n"); //0
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_SN,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.GROUP_ID,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER,\n"); // 5
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALT_OPERATION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS,\n"); // 10
        sb.append("G_WORK_ORDER_OPERATION_STEPS.DEPT_CODE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_TYPE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PROCESS_CODE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.TOOL_NUM,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PRIORITY_OVERRIDE_TYPE,\n"); // 15
        sb.append("G_WORK_ORDER_OPERATION_STEPS.SKILL_LEVEL,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.R_STATUS,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP,\n");  // 20
        sb.append("G_WORK_ORDER_OPERATION_STEPS.DATE_MODIFIED_STEP,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_MRP_TYPE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_ORGANIZATION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_LAST_IMPORT_DATE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_ITEMID,\n");   // 25
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.FROM_HOST,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_STEP,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_MTSN,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_ATTACHMENT_GRP,\n");  // 30
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_INSPECTION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_MANUFACTURING,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_OSP,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_ACCEPTED,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_SCRAP,\n");  // 35
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_NCR,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_MFG,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER,\n");   // 40
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_APPROVAL_STATUS,\n");
        sb.append("G_OPERATION_HIST.OPERATION_DESC,\n");  // 43
        sb.append("G_WORK_ORDERS.ORDER_QTY as WORK_ORDER_QTY,\n");  // 44
        sb.append("ipq.COMPLETED_QTY as IP_COMPLETED_QTY,\n");
        sb.append("pfc.FAILED_COUNT as PREV_FAILED_COUNT,\n");
        sb.append("onc.OPEN_COUNT as OPEN_NC_COUNT,\n");
        sb.append("nc.CLOSED_COUNT as CLOSED_NC_COUNT,\n");
        sb.append("nc.OPEN_FAILCHAIN_COUNT as OPEN_FAILCHAIN_NC_COUNT,\n");
        sb.append("G_OPERATION_EXT.REQ_SFE_WITNESS,\n");
        sb.append("G_OPERATION_HIST.G_OPERATION_PK,\n");
        sb.append("G_OPERATION_HIST.PREVENT_IF_PRIOR_INCOMPLETE,\n");
        sb.append("G_OPERATION_HIST.REQ_TOOL_USAGE,\n");
        sb.append("G_OPERATION_HIST.MIN_TOOLS_REQUIRED,\n");
        sb.append("G_OPERATION_EXT.ALLOW_PROCESS_PRERELEASE_TCM,\n");
        sb.append("msn.MIN_SN as MIN_STEP_SN,\n");    // 56
        sb.append("G_OPERATION_EXT.ALLOW_GROUP_OP_COMPLETION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALTERNATE_GRP,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.CHANGE_EVENT_NUM,\n");  // 59
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK,\n"); // 60
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATOR,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.IS_STEP_REVERSED_FROM_COMPLETE,\n");  // 62
        sb.append("G_WORK_ORDER_OPERATION_STEPS.TOTAL_RUN_HOURS,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.MFG_PCT_COMPLETE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_QTY,\n");  // 65
        sb.append("br.totalQuantity as TOTAL_QUANTITY,\n");  // 66
        sb.append("SN_TRANS_CURR.NEXT_WORK_CENTER, \n");
        sb.append("G_WORK_ORDERS.G_WORK_ORDERS_PK, \n");
        sb.append(getStepCompositeKey()).append(" AS compositeKey, \n");
        sb.append("sbr.BATCH_NUMBER, \n");  // 70

        // Add custom data columns dynamically for filtering/sorting
        if (customDataColumns != null && !customDataColumns.isEmpty()) {
            for (String elementId : customDataColumns) {
                Map<String, String> properties = DynamicColumnManager.getDynamicColumnProperties(elementId);
                if (properties != null && properties.containsKey("dbName")) {
                    String tableAlias = properties.get("dbName");
                    String aliasName = properties.getOrDefault("aliasName1", elementId);
                    sb.append(tableAlias).append(".ELEMENT_VALUE AS ").append(aliasName).append(", \n");
                }
            }
        }

        getQueryStringWorkOrder("WO", sb);


        sb.append("FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS " + lockString + "\n");
        sb.append(" INNER JOIN WO ON G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = WO.WORK_ORDER AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = WO.BUSINESS_UNIT ");
        sb.append(" INNER JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = WO.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = WO.BUSINESS_UNIT ");
        sb.append("LEFT JOIN G_OPERATION_HIST G_OPERATION_HIST ON G_OPERATION_HIST.G_OPERATION_HIST_PK = G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK \n");
        //operation extension table
        sb.append("LEFT JOIN G_OPERATION_EXT ON (G_OPERATION_EXT.OPERATION_CODE = G_OPERATION_HIST.OPERATION_CODE AND G_OPERATION_HIST.BUSINESS_UNIT = G_OPERATION_EXT.BUSINESS_UNIT AND G_OPERATION_HIST.REVISION = G_OPERATION_EXT.REVISION \n");
        sb.append("      AND G_OPERATION_HIST.PLAN_NUMBER = G_OPERATION_EXT.PLAN_NUMBER  AND G_OPERATION_HIST.PLAN_REVISION = G_OPERATION_EXT.PLAN_REVISION) \n");
        sb.append( "LEFT JOIN SFE_PRIORITY ON SFE_PRIORITY.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER " +
                "AND SFE_PRIORITY.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n" );
        sb.append(" LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = G_WORK_ORDERS.PROJECT AND G_PROJECT.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append(" LEFT JOIN SFE_WORK_ORDER_PRIORITY ON SFE_WORK_ORDER_PRIORITY.PRIORITY = SFE_PRIORITY.PRIORITY " +
                "AND SFE_WORK_ORDER_PRIORITY.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append( "LEFT JOIN SN_TRANS_CURR ON SN_TRANS_CURR.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER " +
                "AND SN_TRANS_CURR.BUSINESS_UNIT IN (:businessUnitList) \n" );
        addWoOpStepItemsSubQueriesJoin(sb);
        sb.append("LEFT JOIN SFE_BATCH_RECORDS sbr \n" +
                "ON sbr.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n" +
                "AND sbr.SNSN = G_WORK_ORDER_OPERATION_STEPS.STEP_SN \n");

        // Add dynamic joins for filtering/sorting custom columns
        if (customDataColumns != null && !customDataColumns.isEmpty()) {
            for (String elementId : customDataColumns) {
                Map<String, String> properties = DynamicColumnManager.getDynamicColumnProperties(elementId);
                if (properties != null && properties.containsKey("dbName")) {
                    String tableAlias = properties.get("dbName");
                    sb.append("LEFT JOIN SN_CUSTOM_DATA_SUMMARY ").append(tableAlias).append(" ").append(lockString).append("\n");
                    sb.append("    ON ").append(tableAlias).append(".SNSN = G_WORK_ORDER_OPERATION_STEPS.STEP_SN \n");
                    sb.append("    AND ").append(tableAlias).append(".BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n");
                    sb.append("    AND COALESCE(").append(tableAlias).append(".BATCH_NUMBER, '###') = COALESCE(sbr.BATCH_NUMBER, '###') \n");
                    sb.append("    AND ").append(tableAlias).append(".ELEMENT_ID = '").append(elementId).append("' \n");
                }
            }
        }

        if(!isNull(qOptions)) {
            for ( String crit : qOptions.getJoins() ) {
                if(!crit.contains("G_WORK_ORDER_OPERATION_STEPS")) {
                    sb.append(crit);
                    sb.append("\n");
                } else if (crit.contains("G_WORK_ORDER_OPERATION_STEPS") && crit.contains("gwoplwc")) {
                    sb.append(crit);
                    sb.append("\n");
                }
            }
        }
        sb.append("WHERE  ");
        sb.append(" (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A') \n");
        sb.append("AND G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN \n");
        sb.append("     (SELECT MAX(STEP_SN) \n");
        sb.append("     FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS_1 " + lockString + "\n");
        sb.append("     INNER JOIN G_WORK_ORDERS G_WORK_ORDERS_1 ON G_WORK_ORDER_OPERATION_STEPS_1.WORK_ORDER = G_WORK_ORDERS_1.WORK_ORDER AND G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT = G_WORK_ORDERS_1.BUSINESS_UNIT ");
        sb.append("     AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS_1.WORK_ORDER\n");
        sb.append("     WHERE  ");
        sb.append("     G_WORK_ORDER_OPERATION_STEPS_1.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n");
        sb.append("     AND G_WORK_ORDER_OPERATION_STEPS_1.ROUTE_REV <= G_WORK_ORDERS_1.ROUTE_REV\n");

        if (allowQueryLbu) {
            sb.append("            AND ((G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT = :businessUnit) OR \n");
            sb.append("                 (G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT IN \n");
            sb.append("                  (SELECT GBU.BUSINESS_UNIT FROM G_BUSINESS_UNIT GBU " + lockString + "WHERE GBU.PARENT_BU = :businessUnit and GBU.BU_IS_MASTER_BU = 'F'))) \n");
        } else {
            sb.append("            AND G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT IN (:businessUnitList)\n");
        }

        logger.debug("TWJ-8149: Start of Params Listing.");
        logger.debug("TWJ-8149: changeEventNumber " + changeEventNumber);
        if(changeEventNumber != null && changeEventNumber >= 0) {
            sb.append("            AND G_WORK_ORDER_OPERATION_STEPS_1.CHANGE_EVENT_NUM <= :changeEventNumber \n");
        }
        sb.append("            GROUP BY GROUP_ID) \n");

        logger.debug("TWJ-8149: allowQueryLbu: " + allowQueryLbu);
        if (allowQueryLbu) {
            sb.append("            AND ((G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit) OR \n");
            sb.append("                 (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN \n");
            sb.append("                  (SELECT GBU.BUSINESS_UNIT FROM G_BUSINESS_UNIT GBU " + lockString + " WHERE GBU.PARENT_BU = :businessUnit and GBU.BU_IS_MASTER_BU = 'F'))) \n");
        } else {
            sb.append("AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList)) \n");
        }

        logger.debug("TWJ-8149: showBatchOp: " + showBatchOp);
        if("T".equals(showBatchOp)) {
            sb.append("AND ("+ getWorkOrderOperationExtConditionForOpGroup() +") \n");
            sb.append("AND ("+ getWorkOrderOperationStepConditionForOpGroup() + ")\n");
        }

        if(stepOrder != 0) {
            sb.append("AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder \n");
        }
        if(!isNull(qOptions)) {
            for ( String crit : qOptions.getCriteria() ) {
                sb.append( crit );
                sb.append( "\n" );
            }
        }
        
        // Add stepSnSet filtering for dashboard queries to maintain proper pagination
        if(stepSnSet != null && !stepSnSet.isEmpty()) {
            sb.append("AND ");
            sb.append(getInClause("G_WORK_ORDER_OPERATION_STEPS.STEP_SN", new ArrayList<>(stepSnSet)));
        }
        
        if(!filterString.isEmpty()){
            String adjustFilterString = adjustFilterStringTableAlias("WO", filterString);
            sb.append(" AND ( \n");
            sb.append(adjustFilterString);
            sb.append(" )\n");
        }
        sb.append(")");
    }


    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsItems(
            String workOrder,
            String businessUnit,
            List<String> businessUnitList,
            long routeRev,
            boolean allowQueryLbu,
            long stepOrder,
            String showBatchOp,
            Long changeEventNumber) {
        Session session = sessionFactory.getCurrentSession();
        return getWorkOrderOperationsItems(session, workOrder, businessUnit, businessUnitList, routeRev, allowQueryLbu, stepOrder, showBatchOp, changeEventNumber, null);
    }
    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsItems( Session session,
                                                                             String workOrder,
                                                                             String businessUnit,
                                                                             List<String> businessUnitList,
                                                                             long routeRev,
                                                                             boolean allowQueryLbu,
                                                                             long stepOrder,
                                                                             String showBatchOp,
                                                                             Long changeEventNumber,
                                                                             QueryOptionsDTO qOptions) {
        return getWorkOrderOperationsItems(session, Arrays.asList(workOrder), businessUnit, businessUnitList, routeRev,
                allowQueryLbu, stepOrder, showBatchOp, changeEventNumber, qOptions);
    }

        public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsItems( Session session,
            List<String> workOrderList,
            String businessUnit,
            List<String> businessUnitList,
            Long routeRev,
            boolean allowQueryLbu,
            long stepOrder,
            String showBatchOp,
            Long changeEventNumber,
            QueryOptionsDTO qOptions) {
        String lockString = "";
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = " WITH (NOLOCK) ";
        }
        List<String> workOrdersWithQuote = new ArrayList<>();
        for (String workOrder : workOrderList) {
            workOrdersWithQuote.add(StringHelper.stringToSQLString(workOrder));
        }
        StringBuilder sb = new StringBuilder(11000);
        addWoOpStepItemsSubQueries(sb, lockString, allowQueryLbu);
        sb.append("SELECT DISTINCT\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER,\n"); //0
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_SN,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.GROUP_ID,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER,\n"); // 5
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALT_OPERATION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS,\n"); // 10
        sb.append("G_WORK_ORDER_OPERATION_STEPS.DEPT_CODE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_TYPE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PROCESS_CODE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.TOOL_NUM,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PRIORITY_OVERRIDE_TYPE,\n"); // 15
        sb.append("G_WORK_ORDER_OPERATION_STEPS.SKILL_LEVEL,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.R_STATUS,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP,\n");  // 20
        sb.append("G_WORK_ORDER_OPERATION_STEPS.DATE_MODIFIED_STEP,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_MRP_TYPE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_ORGANIZATION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_LAST_IMPORT_DATE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_ITEMID,\n");   // 25
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.FROM_HOST,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_STEP,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_MTSN,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_ATTACHMENT_GRP,\n");  // 30
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_INSPECTION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_MANUFACTURING,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_OSP,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_ACCEPTED,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_SCRAP,\n");  // 35
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_NCR,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_MFG,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER,\n");   // 40
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_APPROVAL_STATUS,\n");
        sb.append("G_OPERATION_HIST.OPERATION_DESC,\n");  // 43
        sb.append("G_WORK_ORDERS.ORDER_QTY as WORK_ORDER_QTY,\n");  // 44
        sb.append("ipq.COMPLETED_QTY as IP_COMPLETED_QTY,\n");
        sb.append("pfc.FAILED_COUNT as PREV_FAILED_COUNT,\n");
        sb.append("onc.OPEN_COUNT as OPEN_NC_COUNT,\n");
        sb.append("nc.CLOSED_COUNT as CLOSED_NC_COUNT,\n");
        sb.append("nc.OPEN_FAILCHAIN_COUNT as OPEN_FAILCHAIN_NC_COUNT,\n");
        sb.append("G_OPERATION_EXT.REQ_SFE_WITNESS,\n");
        sb.append("G_OPERATION_HIST.G_OPERATION_PK,\n");
        sb.append("G_OPERATION_HIST.PREVENT_IF_PRIOR_INCOMPLETE,\n");
        sb.append("G_OPERATION_HIST.REQ_TOOL_USAGE,\n");
        sb.append("G_OPERATION_HIST.MIN_TOOLS_REQUIRED,\n");
        sb.append("G_OPERATION_EXT.ALLOW_PROCESS_PRERELEASE_TCM,\n");
        sb.append("msn.MIN_SN as MIN_STEP_SN,\n");    // 56
        sb.append("G_OPERATION_EXT.ALLOW_GROUP_OP_COMPLETION,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALTERNATE_GRP,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.CHANGE_EVENT_NUM,\n");  // 59
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK,\n"); // 60
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATOR,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.IS_STEP_REVERSED_FROM_COMPLETE,\n");  // 62
        sb.append("G_WORK_ORDER_OPERATION_STEPS.TOTAL_RUN_HOURS,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.MFG_PCT_COMPLETE,\n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_QTY,\n");  // 65
        sb.append("br.totalQuantity as TOTAL_QUANTITY,\n");  // 66
        sb.append("SN_TRANS_CURR.NEXT_WORK_CENTER\n");
        sb.append("FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS " + lockString + "\n");
        sb.append(" LEFT JOIN G_WORK_ORDERS ON G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT ");
        sb.append("LEFT JOIN G_OPERATION_HIST G_OPERATION_HIST ON G_OPERATION_HIST.G_OPERATION_HIST_PK = G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK \n");
        //operation extension table
        sb.append("LEFT JOIN G_OPERATION_EXT ON (G_OPERATION_EXT.OPERATION_CODE = G_OPERATION_HIST.OPERATION_CODE AND G_OPERATION_HIST.BUSINESS_UNIT = G_OPERATION_EXT.BUSINESS_UNIT AND G_OPERATION_HIST.REVISION = G_OPERATION_EXT.REVISION \n");
	    sb.append("      AND G_OPERATION_HIST.PLAN_NUMBER = G_OPERATION_EXT.PLAN_NUMBER  AND G_OPERATION_HIST.PLAN_REVISION = G_OPERATION_EXT.PLAN_REVISION) \n");
        sb.append( "LEFT JOIN SFE_PRIORITY ON SFE_PRIORITY.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER " +
                "AND SFE_PRIORITY.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n" );
        sb.append(" LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = G_WORK_ORDERS.PROJECT AND G_PROJECT.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append(" LEFT JOIN SFE_WORK_ORDER_PRIORITY ON SFE_WORK_ORDER_PRIORITY.PRIORITY = SFE_PRIORITY.PRIORITY " +
                "AND SFE_WORK_ORDER_PRIORITY.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append( "LEFT JOIN SN_TRANS_CURR ON SN_TRANS_CURR.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER " +
                "AND SN_TRANS_CURR.BUSINESS_UNIT IN (:businessUnitList) \n" );
        addWoOpStepItemsSubQueriesJoin(sb);

        boolean nextOrLastWorkCenterQuery = false;
        if(!isNull(qOptions)) {
            for ( String crit : qOptions.getJoins() ) {
                if(!crit.contains("G_WORK_ORDER_OPERATION_STEPS")) {
                    sb.append(crit);
                    sb.append("\n");
                } else if (crit.contains("G_WORK_ORDER_OPERATION_STEPS") && crit.contains("gwoplwc")) {
                    sb.append(crit);
                    sb.append("\n");
                    nextOrLastWorkCenterQuery = true;
                }
            }
        }
        sb.append("WHERE  ");
        sb.append(getInClause("G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER", workOrdersWithQuote));
        sb.append("AND (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A') \n");
        sb.append("AND G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN \n");
        if (workOrderList.size() > 1) {
            sb.append("     (SELECT MAX(STEP_SN) \n");
            sb.append("     FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS_1 " + lockString + "\n");
            sb.append("     INNER JOIN G_WORK_ORDERS G_WORK_ORDERS_1 ON G_WORK_ORDER_OPERATION_STEPS_1.WORK_ORDER = G_WORK_ORDERS_1.WORK_ORDER AND G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT = G_WORK_ORDERS_1.BUSINESS_UNIT ");
            sb.append("     AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS_1.WORK_ORDER\n");
            sb.append("     WHERE  ");
            sb.append("     G_WORK_ORDER_OPERATION_STEPS_1.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n");
            sb.append("     AND G_WORK_ORDER_OPERATION_STEPS_1.ROUTE_REV <= G_WORK_ORDERS_1.ROUTE_REV\n");
        } else {
            sb.append("     (SELECT MAX(STEP_SN) \n");
            sb.append("     FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS_1 " + lockString + "\n");
            sb.append("     WHERE  ");
            sb.append(      getInClause("WORK_ORDER", workOrdersWithQuote));
            sb.append("     AND ROUTE_REV <= :routeRev \n");
        }
        sb.append("AND G_WORK_ORDER_OPERATION_STEPS_1.PLAN_APPROVAL_STATUS = 'APPROVED' \n");

        if (allowQueryLbu) {
            sb.append("            AND ((G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT = :businessUnit) OR \n");
            sb.append("                 (G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT IN \n");
            sb.append("                  (SELECT GBU.BUSINESS_UNIT FROM G_BUSINESS_UNIT GBU " + lockString + "WHERE GBU.PARENT_BU = :businessUnit and GBU.BU_IS_MASTER_BU = 'F'))) \n");
        } else {
            sb.append("            AND G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT IN (:businessUnitList)\n");
        }

        logger.debug("TWJ-8149: Start of Params Listing.");
        logger.debug("TWJ-8149: changeEventNumber " + changeEventNumber);
        if(changeEventNumber != null && changeEventNumber >= 0) {
            sb.append("            AND G_WORK_ORDER_OPERATION_STEPS_1.CHANGE_EVENT_NUM <= :changeEventNumber \n");
        }
        sb.append("            GROUP BY GROUP_ID) \n");

        logger.debug("TWJ-8149: allowQueryLbu: " + allowQueryLbu);
        if (allowQueryLbu) {
            sb.append("            AND ((G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit) OR \n");
            sb.append("                 (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN \n");
            sb.append("                  (SELECT GBU.BUSINESS_UNIT FROM G_BUSINESS_UNIT GBU " + lockString + " WHERE GBU.PARENT_BU = :businessUnit and GBU.BU_IS_MASTER_BU = 'F'))) \n");
        } else {
            sb.append("AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList)) \n");
        }

        logger.debug("TWJ-8149: showBatchOp: " + showBatchOp);
        if("T".equals(showBatchOp)) {
            sb.append("AND ("+ getWorkOrderOperationExtConditionForOpGroup() +") \n");
            sb.append("AND ("+ getWorkOrderOperationStepConditionForOpGroup() + ")\n");
        }

        if(stepOrder != 0) {
            sb.append("AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder \n");
        }
        if(!isNull(qOptions)) {
            for ( String crit : qOptions.getCriteria() ) {
                sb.append( crit );
                sb.append( "\n" );
            }
        }
        sb.append("ORDER BY STEP_ORDER ASC, STEP_ORDER_SUB ASC, STEP_SN DESC ");
        String sql = sb.toString();

        //logger.debug(sql);
        logger.debug("TWJ-8149: workOrder: " + workOrderList);
        logger.debug("TWJ-8149: routeRev: " + routeRev);
//        logger.debug("TWJ-8149: planNumber: " + planNumber);
//        logger.debug("TWJ-8149: planRevision: " + planRevision);
        logger.debug("TWJ-8149: Step Order: " + stepOrder);
        logger.debug("TWJ-8149: BU: " + businessUnit);
        logger.debug("TWJ-8149: BU List: " + StringUtils.join(businessUnitList, ", "));
        logger.debug("TWJ-8149: End of Params Listing.");
        logger.debug("TWJ-8149: Query That is being performed: " + sql);

        NativeQuery query = session.createNativeQuery(sql);
        if (allowQueryLbu) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (nextOrLastWorkCenterQuery) {
            query.setParameter("buList", businessUnitList);
        }
        query.setParameter("businessUnitList", businessUnitList);

        if (workOrderList.size() <= 1) {
            query.setParameter("routeRev", routeRev);
        }

//        query.setParameter("planNumber", planNumber);
//        query.setParameter("planRevision", planRevision);
        if(stepOrder != 0) {
            query.setParameter("stepOrder", stepOrder);
        }
        if(changeEventNumber != null && changeEventNumber >= 0) {
            query.setParameter("changeEventNumber", changeEventNumber);
        }
        if(!isNull(qOptions)) {
            Map<String, List> vars = qOptions.getLists();
            for (String key : vars.keySet()) {
                query.setParameterList(key, vars.get(key));
            }
        }
        
        List<Object[]> queryResult = query.list();

        if(queryResult != null) {
            logger.debug("TWJ-8149: Total Record Found So Far: " + queryResult.size());
        } else {
            logger.debug("TWJ-8149: No Records Found");
        }
        List<WorkOrderOperationsResponseDTO> resultList = new ArrayList<>();
        // The records are sorted in ascending order of step combination. In case of same step combination latest record i.e record with max step sn will come first
        WorkOrderOperationsResponseDTO lastRecord = null;
        for (Object[] element : queryResult) {
            WorkOrderOperationsResponseDTO record = new WorkOrderOperationsResponseDTO(element);
            if(lastRecord == null || lastRecord.getStepOrder() != record.getStepOrder() || lastRecord.getStepOrderSub() != record.getStepOrderSub()
        ||  !lastRecord.getWorkOrder().equals(record.getWorkOrder())) {
                logger.debug("TWJ-8149: Adding Record - step: " + record.getStepOrder() + " Sub Step: " + record.getStepOrderSub());
                resultList.add(record);
            } else {
                logger.debug("TWJ-8149: Rejecting Record - step: " + record.getStepOrder() + " Sub Step: " + record.getStepOrderSub());
            }
            lastRecord = record;
        }

        if(resultList != null) {
            logger.debug("TWJ-8149: Total Record Sending from WorkOrderDAO so far: " + resultList.size());
        }
        return resultList;
    }

    public String getWorkOrderOperationExtConditionForOpGroup() {
        return "G_OPERATION_EXT.ALLOW_GROUP_OP_COMPLETION = 'T'";
    }

    public String getWorkOrderOperationStepConditionForOpGroup() {
        return "G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN ('W', 'S', 'A')";
    }

    public WorkOrderOperationsListResponseDTO getWorkOrderOperationsList(String workOrder, String businessUnit, List<String> businessUnitList, long routeRev, boolean allowQueryLbu) {
        WorkOrderOperationsListResponseDTO response = new WorkOrderOperationsListResponseDTO();
        List<WorkOrderOperationsResponseDTO> resultList = getWorkOrderOperationsItems(workOrder, businessUnit, businessUnitList, routeRev, allowQueryLbu,  0, "F");
        response.setWorkOrderOperationsList(resultList);
        return response;
    }
    
    public List<WorkOrderOperationStepDTO> getWorkOrderOperationsList(String workOrder, long routeRev, List<String> buList ) {
        StringBuffer sb = new StringBuffer(2048);
        sb.append("SELECT GWOOS.OPERATION_CODE, GWOOS.STEP_ORDER, GWOOS.STEP_ORDER_SUB, \n");
        sb.append("    GWOOS.OPERATION_STATUS, GOPHIST.PREVENT_IF_PRIOR_INCOMPLETE, GWOOS.LAUNCH_EXTERNAL_TYPE,  \n");
        sb.append("    GWOOS.ALT_OPERATION, GWOOS.ALTERNATE_GRP, GWOOS.STEP_QTY \n");
        sb.append("FROM G_WORK_ORDER_OPERATION_STEPS GWOOS "+getNolockString());
        sb.append(" LEFT JOIN G_WORK_ORDERS ");
        sb.append(" ON G_WORK_ORDERS.WORK_ORDER = GWOOS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = GWOOS.BUSINESS_UNIT ");
        sb.append(" LEFT JOIN G_OPERATION_HIST GOPHIST ON (GOPHIST.G_OPERATION_HIST_PK = GWOOS.G_OPERATION_HIST_PK) \n");
        sb.append("WHERE GWOOS.WORK_ORDER = :workOrder \n");
        sb.append("      AND GWOOS.BUSINESS_UNIT IN ( :businessUnits ) \n");
        sb.append("      AND GWOOS.ROUTE_REV = :rrev \n");
        sb.append(" AND (GWOOS.R_STATUS = 'A') \n ");
        sb.append("ORDER BY STEP_ORDER, STEP_ORDER_SUB");

        logger.debug( sb.toString() );
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", buList);
        query.setParameter("workOrder", workOrder);
        query.setParameter("rrev", routeRev);

        List<Object[]> queryResult = query.list();

        List<WorkOrderOperationStepDTO> response = new ArrayList<>();

        for (Object[] element : queryResult) {
            WorkOrderOperationStepDTO dto = new WorkOrderOperationStepDTO();
            dto.setOperationCode( (String) element[0] );
            if (element[1] != null) {
                dto.setStepOrder(((BigDecimal) element[1]).longValueExact());
            }
            if (element[2] != null) {
                dto.setStepOrderSub(((BigDecimal) element[2]).longValueExact());
            }
            dto.setOperationStatus( (String) element[3] );
            dto.setPreventIfPriorIncomplete( (String) element[4] );
            dto.setLaunchExternalType((String) element[5]);
            dto.setAltOperation((String) element[6]);
            dto.setAlternateGrp(element[7] == null ? null : ((BigDecimal) element[7]).longValue());
            dto.setStepQty((BigDecimal) element[8]);

            response.add(dto);
        }

        return response;
    }

    public List<WorkOrderOperationStepDTO> getWorkOrderOperationsList(String workOrder, List<String> businessUnitList) {
        StringBuffer sb = new StringBuffer(512);
        sb.append("SELECT G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, \n");
        sb.append("       G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, \n");
        sb.append("       G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB \n");
        sb.append("FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append("WHERE G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = :workOrder \n");
        sb.append("      AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN ( :businessUnits ) \n");
        sb.append("      AND G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A' \n");
        sb.append("ORDER BY ROUTE_REV DESC, STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnitList);
        query.setParameter("workOrder", workOrder);

        List<Object[]> queryResult = query.list();

        List<WorkOrderOperationStepDTO> response = new ArrayList<>();

        for (Object[] element : queryResult) {
            WorkOrderOperationStepDTO dto = new WorkOrderOperationStepDTO();
            dto.setOperationCode((String) element[0]);
            if (element[1] != null) {
                dto.setStepOrder(((BigDecimal) element[1]).longValueExact());
            }
            if (element[2] != null) {
                dto.setStepOrderSub(((BigDecimal) element[2]).longValueExact());
            }

            response.add(dto);
        }

        return response;
    }

    public synchronized boolean updateGWorkOrderOperationStep(String updateField, UpdateWorkOrderOperationStepsRequestDTO request, Session session) throws SQLException {
        //TODO change to use StringBuffer for sql creation
        StringBuilder sql = new StringBuilder();
        sql.append(" UPDATE G_WORK_ORDER_OPERATION_STEPS SET WHO_MODIFIED_STEP = :modifiedBy, DATE_MODIFIED_STEP = :currentDate, \n");
        switch (updateField) {
            case "OPERATION_STATUS":
                sql.append("  OPERATION_STATUS = :operationStatus ");
                if("W".equals(request.getOperationStatus())) {
                    sql.append(", MFG_PCT_COMPLETE = :mfgPercentageCmplt");
                }
                sql.append(" \n");
                break;
            case "QTY_MFG":
                sql.append("  QTY_MFG = :mfgQty \n");
                break;
            case "QTY_AND_STATUS":
                sql.append("  QTY_MFG = :mfgQty, OPERATION_STATUS = :operationStatus");
                if(!isNull(request.getMfgPercentageCmplt())) {
                    sql.append(",  MFG_PCT_COMPLETE = :mfgPercentageCmplt");
                }
                sql.append(" \n");
                break;
            case "STATUS_AND_REVERSED_COMPLETE":
                sql.append("  IS_STEP_REVERSED_FROM_COMPLETE = :isStepReversedFromComplete, OPERATION_STATUS = :operationStatus \n");
                break;
            case "MFG_PCT":
                sql.append("  MFG_PCT_COMPLETE = :mfgPercentageCmplt");
                break;
            default:
                break;
        }

        sql.append(" WHERE     (WORK_ORDER = :workOrder)\n"
                + "       AND (STEP_ORDER = :stepOrder)\n"
                + "       AND (STEP_ORDER_SUB = :stepOrderSub)\n"
                + "       AND (BUSINESS_UNIT = :businessUnit)\n"
                + "       AND (R_STATUS = 'A')\n"
                + "       AND STEP_SN IN\n"
                + "               (SELECT MAX (STEP_SN)\n"
                + "                  FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString()
                + "                 WHERE     WORK_ORDER = :workOrder\n"
                + "                       AND STEP_ORDER = :stepOrder\n"
                + "                       AND STEP_ORDER_SUB = :stepOrderSub\n"
                + "                       AND BUSINESS_UNIT = :businessUnit\n)");

        boolean success = false;
        
        if ( session == null ) {
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
        switch (updateField) {
            case "OPERATION_STATUS":
                query.setParameter("operationStatus", request.getOperationStatus());
                if("W".equals(request.getOperationStatus())) {
                    query.setParameter("mfgPercentageCmplt", 0L);
                }
                break;
            case "QTY_MFG":
                query.setParameter("mfgQty", request.getMfgQty());
                break;
            case "QTY_AND_STATUS":
                query.setParameter("mfgQty", request.getMfgQty());
                query.setParameter("operationStatus", request.getOperationStatus());
                if(!isNull(request.getMfgPercentageCmplt())) {
                    query.setParameter("mfgPercentageCmplt", request.getMfgPercentageCmplt());
                }
                break;
            case "STATUS_AND_REVERSED_COMPLETE":
                query.setParameter("isStepReversedFromComplete", request.getIsStepReversedFromComplete());
                query.setParameter("operationStatus", request.getOperationStatus());
                break;
            case "MFG_PCT":
                query.setParameter("mfgPercentageCmplt", request.getMfgPercentageCmplt());
            default:
                break;
        }
        query.setParameter("businessUnit", request.getBusinessUnit());
        query.setParameter("workOrder", request.getWorkOrder());
        query.setParameter("stepOrder", request.getStepOrder());
        query.setParameter("stepOrderSub", request.getStepOrderSub());
        query.setParameter("modifiedBy", request.getWhoModifiedStep());
        query.setParameter("currentDate", dateUtils.getCurrentUTCDate());
        success = query.executeUpdate() > 0;
        return success;
    }

    public boolean startOperationStep(UpdateWorkOrderOperationStepsRequestDTO request, Session session) throws SQLException {
        boolean success = false;
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        success = updateGWorkOrderOperationStep("OPERATION_STATUS", request, session);
        return success;
    }

    public boolean updateMfgQtyForWOCompletion(UpdateWorkOrderOperationStepsRequestDTO request, Session session) throws SQLException {
        boolean success = false;
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        logger.error("TCS-2246: Work order operation step is updating with new mfgQty and status");
        logger.error("TCS-2246: Work order: " +  request.getWorkOrder() + ", step order: " + request.getStepOrder() +", step order sub: " + request.getStepOrderSub() 
            + ", record business unit: " + request.getBusinessUnit() + ", route rev: " + request.getRouteRev());
        logger.error("TCS-2246: Updated mfg qty: " + request.getMfgQty() + ", Updated status: " + request.getOperationStatus());
        success = updateGWorkOrderOperationStep("QTY_AND_STATUS", request, session);
        if(success) {
            logger.error("TCS-2246: work order operation step status and quantity updated");
        } else {
            logger.error("TCS-2246: Work order operation step update failed");
        }
        return success;
    }

    public boolean updateMfgPctForWOOpStep(UpdateWorkOrderOperationStepsRequestDTO request, Session session) throws SQLException {
        boolean success = false;
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        success = updateGWorkOrderOperationStep("MFG_PCT", request, session);
        return success;
    }

    public boolean updateWORouteRev(String workOrder, long routeRev, long workOrderRevision, String businessUnit) {
        String sql = " UPDATE G_WORK_ORDERS\n"
                + "   SET ROUTE_REV = :newRouteRev, \n"
                + "   WORK_ORDER_REVISION = :newWorkOrderRevision \n"
                + " WHERE     (WORK_ORDER = :workOrder )\n"
                + "       AND (ROUTE_REV = :routeRev)\n"
                + "       AND (WORK_ORDER_REVISION = :workOrderRevision)\n"
                + "       AND (BUSINESS_UNIT = :businessUnit )\n"
                + "       AND (R_STATUS = 'A') ";
//                + "INSERT INTO G_WORK_ORDERS_AUDIT"
//                + " SELECT * FROM G_WORK_ORDERS"
//                + " WHERE WORK_ORDER = :workOrder"
//                + " AND BUSINESS_UNIT = :businessUnit"
//                + " AND R_STATUS = 'A'"
//                + " AND ROUTE_REV = :newRouteRev";


        boolean success = true;
        long newRouteRev = routeRev + 1L;
        long newWorkOrderRevision = workOrderRevision + 1L;
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("routeRev", routeRev);
        query.setParameter("newRouteRev", newRouteRev);
        query.setParameter("workOrderRevision", workOrderRevision);
        query.setParameter("newWorkOrderRevision", newWorkOrderRevision);
        query.executeUpdate();
        return success;
    }
    
    public void insertGWorkOrdersAudit(GWorkOrders gWO) throws SQLException {
        Transaction tx = null;
        GWorkOrdersAudit gWoAud = new GWorkOrdersAudit();
        copyProperties(gWO, gWoAud);
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(gWoAud);
            tx.commit();
            session.close();
        } catch (Exception e) {
            System.err.println(gWoAud);
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public List<String> getWorkOrderSerialForOp(String workOrder, String businessUnit, String operation, Long step, Long substep) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("SELECT SERIALNUM ");
        sb.append("FROM SN_TRANS_CURR \n ");
        sb.append("WHERE BUSINESS_UNIT = :busUnit \n ");
        sb.append("AND WORK_ORDER = :wo \n ");
        if (StringUtils.isNotEmpty(operation)) {
            sb.append("AND LAST_OPERATION = :op \n ");
        }
        if (step != null) {
            sb.append("AND STEP_ORDER = :stepOrder \n ");
        }
        if (substep != null) {
            sb.append("AND STEP_ORDER_SUB = :stepOrderSub \n ");
        }
        sb.append("ORDER BY SERIALNUM ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("busUnit", businessUnit);
        query.setParameter("wo", workOrder);
        if (StringUtils.isNotEmpty(operation)) {
            query.setParameter("op", operation);
        }
        if (step != null) {
            query.setParameter("stepOrder", step);
        }
        if (substep != null) {
            query.setParameter("stepOrderSub", substep);
        }

        List<String> list = query.list();

        if (list == null) {
            list = new ArrayList<>();
        }
        return list;
    }

    public GWorkOrderType getGWorkOrderType(String woType, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrderType", woType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GWorkOrderType> workOrderTypes = queryList(GWorkOrderType.class, conditions);
        return workOrderTypes.isEmpty()? null : workOrderTypes.get(0);
    }
    
    public List<GWorkOrderType> getGWorkOrderTypeList(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GWorkOrderType> list = queryList(GWorkOrderType.class, conditions);
        return list;
    }

    public List<WorkOrderQueryResult> getWorkOrderQueryList(WorkOrderQueryRequestDTO req, List<String> buList, List<String> approvalGroup, boolean ignorWildCard, int limit) {
        return getWorkOrderQueryList(req, buList, approvalGroup, ignorWildCard, limit, "");
    }

    public List<WorkOrderQueryResult> getWorkOrderQueryList(WorkOrderQueryRequestDTO req, List<String> buList, List<String> approvalGroup, boolean ignorWildCard, int limit, String projectAccessCondition) {
        StringBuilder sb = new StringBuilder(2048);
        Session session = sessionFactory.getCurrentSession();
        sb.append("SELECT DISTINCT  ");
        if(limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sb.append("TOP(:maxRecordCount) ");
        }
        sb.append("G_WORK_ORDERS.WORK_ORDER, \n ");
        sb.append("G_WORK_ORDERS.PART_NUMBER, \n ");
        sb.append("G_WORK_ORDERS.SUBJOB_NUM, \n ");
        sb.append("G_WORK_ORDERS.ADDDATE, \n ");
        sb.append("G_WORK_ORDERS.JOBDATE, \n ");
        sb.append("G_WORK_ORDERS.PROJECT, \n ");
        sb.append("G_WORK_ORDERS.ORDER_QTY, \n ");
        sb.append("G_WORK_ORDERS.PART_REVISION, \n ");
        sb.append("G_WORK_ORDERS.PLANNER, \n ");
        sb.append("G_WORK_ORDERS.R_STATUS, \n ");
        sb.append("G_WORK_ORDERS.SCH_COMPLETE_DATE, \n ");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n ");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED, \n ");
        sb.append("G_WORK_ORDERS.CUSTOMER_ID, \n ");
        sb.append("G_WORK_ORDERS.WO_PRIORITY, \n ");
        sb.append("G_WORK_ORDERS.WO_OFFSET, \n ");
        sb.append("G_WORK_ORDERS.SN_PATTERN, \n ");
        sb.append("G_WORK_ORDERS.BUSINESS_UNIT, \n ");
        sb.append("G_WORK_ORDERS.PART_STD_COST, \n ");
        sb.append("G_WORK_ORDERS.WORK_ORDER_TYPE, \n ");
        sb.append("G_WORK_ORDERS.CONFIG_EFF_DATE, \n ");
        sb.append("G_WORK_ORDERS.BOM_CONFIG_ID, \n ");
        sb.append("G_WORK_ORDERS.PRODUCT_GROUP, \n ");
        sb.append("G_WORK_ORDERS.PRODUCT_SUBGROUP, \n ");
        sb.append("G_WORK_ORDERS.FRACAS_IDENTIFIER, \n ");
        sb.append("G_WORK_ORDERS.ACTUAL_COST, \n ");
        sb.append("G_WORK_ORDERS.WORK_SUPERVISOR, \n ");
        sb.append("G_WORK_ORDERS.MRP_ROUTE_REV, \n ");
        sb.append("G_WORK_ORDERS.WO_ROUTING_TEMPLATE, \n ");
        sb.append("G_WORK_ORDERS.WO_ROUTING_TEMPLATE_REV, \n ");
        sb.append("G_WORK_ORDERS.WHO_MODIFIED_ROUTING, \n ");
        sb.append("G_WORK_ORDERS.DATE_MODIFIED_ROUTING, \n ");
        sb.append("G_WORK_ORDERS.ROUTE_REV, \n ");
        sb.append("G_WORK_ORDERS.ROUTING_FROM_HOST, \n ");
        sb.append("G_WORK_ORDERS.ACCT_CLASS_CODE, \n ");
        sb.append("G_WORK_ORDERS.TOTAL_INCURRED_COST, \n ");
        sb.append("G_WORK_ORDERS.REPAIR_NUMBER, \n ");
        sb.append("G_WORK_ORDERS.HOST_MRP_TYPE, \n ");
        sb.append("G_WORK_ORDERS.HOST_ORGANIZATION, \n ");
        sb.append("G_WORK_ORDERS.HOST_LAST_IMPORT_DATE, \n ");
        sb.append("G_WORK_ORDERS.WORK_ORDER_NOTE_MTSN, \n ");
        sb.append("G_WORK_ORDERS.ATTACHMENT_GRP, \n ");
        sb.append("G_WORK_ORDERS.WORK_ORDER_STATUS, \n ");
        sb.append("G_WORK_ORDERS.ROUTE_TYPE, \n ");
        sb.append("G_WORK_ORDERS.ROUTE_RELEASED, \n ");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_NUMBER_USED, \n ");
        sb.append("G_WORK_ORDERS.CONTRACT, \n ");
        sb.append("G_WORK_ORDERS.FACTORY_CODE, \n ");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTING_SEQ_ID_USED, \n ");
        sb.append("G_WORK_ORDERS.WAREHOUSE, \n ");
        sb.append("G_ITEM_MASTER.PROPRIETARY, \n ");
        sb.append("G_ITEM_MASTER.COUNTRY_CODE, \n ");
        sb.append("G_ITEM_MASTER.PART_DESC, \n ");
        sb.append("SFE_PRIORITY.PRIORITY, \n ");
        sb.append("G_WORK_ORDERS.G_WORK_ORDERS_PK, \n ");
        sb.append("G_WORK_ORDERS.PLAN_NUMBER, \n ");
        sb.append("G_WORK_ORDERS.PLAN_REVISION, \n ");
        sb.append("G_WORK_ORDERS.ALTERNATE, \n ");
        sb.append("G_ITEM_MASTER_EXT.MANUFACTURING_PLAN_REQUIRED, \n ");
        sb.append("G_WORK_ORDERS.PLAN_APPROVAL_STATUS, \n ");
        sb.append("G_ITEM_MASTER.PART_CRITICALITY_CODE, \n ");
        sb.append("G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE, \n ");
        sb.append("G_WORK_ORDERS.PLANNING_APPROVAL_TYPE as A, \n ");
        sb.append("G_PROJECT_TASK.TASK_NAME, \n ");
        sb.append("G_WORK_ORDERS.PLANNING_GROUP, \n ");
        sb.append("G_WORK_ORDERS.WORK_ORDER_REVISION, \n ");
        sb.append("G_WORK_ORDERS.CHANGE_EVENT_NUM, \n ");
        sb.append("G_WORK_ORDERS.LOT_CODE, \n ");
        sb.append("G_PROJECT.PRIORITY_RATING, \n ");
        sb.append("SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE ,\n ");
        sb.append("G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY, \n ");
        sb.append("G_WORK_ORDERS.CHANGE_EVENT_PARENT_WORK_ORDER, \n");
        sb.append("G_WORK_ORDERS.HOLD_STEP_ORDER, \n");
        sb.append("G_WORK_ORDERS.HOLD_STEP_ORDER_SUB, \n");
        sb.append("G_WORK_ORDERS.BLD_INVT_ABBRV, \n");
        sb.append("G_WORK_ORDERS.SASY_INVT_ABBRV, \n");
        sb.append("G_WORK_ORDERS.RM_INVT_ABBRV, \n");
        sb.append("G_WORK_ORDERS.CS_INVT_ABBRV, \n");
        sb.append("G_WORK_ORDERS.BLD_PROJ_ABBRV, \n");
        sb.append("G_WORK_ORDERS.APPROVAL_MTSN, \n");
        sb.append("G_WORK_ORDERS.ATTACH_GRP_APPR, \n");
        sb.append("G_WORK_ORDERS.ROUTE_NUMBER, \n");
        sb.append("G_ITEM_MASTER_EXT.TRACE_BY_INVENTORY_ITEM_NUMBER, \n");
        sb.append("G_WORK_ORDERS.CHANGE_COMMENTS_MTSN, \n");
        sb.append("G_WORK_ORDERS.ATTACH_GRP_CHANGE_COMMENTS \n");
        sb.append("FROM G_WORK_ORDERS \n ");
        sb.append("LEFT JOIN G_ITEM_MASTER ON (G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER) \n ");
        sb.append("      AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("LEFT JOIN SFE_PRIORITY SFE_PRIORITY ON (G_WORK_ORDERS.WORK_ORDER = SFE_PRIORITY.WORK_ORDER) \n ");
        sb.append("      AND SFE_PRIORITY.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("LEFT JOIN G_ITEM_MASTER_EXT ON(G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER) \n ");
        sb.append("      AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("LEFT JOIN G_MANUFACTURING_PLAN ON G_MANUFACTURING_PLAN.PLAN_NUMBER = G_WORK_ORDERS.PLAN_NUMBER \n");
        sb.append(" 	 AND G_MANUFACTURING_PLAN.PLAN_REVISION = G_WORK_ORDERS.PLAN_REVISION \n");
        sb.append(" 	 AND G_MANUFACTURING_PLAN.BUSINESS_UNIT IN ( :businessUnitList )  \n");
        sb.append("LEFT JOIN G_PROJECT_TASK ON G_WORK_ORDERS.PROJECT = G_PROJECT_TASK.PROJECT \n");
        sb.append(" 	 AND G_WORK_ORDERS.TASK_ID = G_PROJECT_TASK.TASK_ID \n");
        sb.append(" 	 AND G_PROJECT_TASK.BUSINESS_UNIT IN ( :businessUnitList )  \n");
        sb.append("LEFT JOIN G_PROJECT ON  G_WORK_ORDERS.PROJECT = G_PROJECT.PROJECT \n");
        sb.append("      AND G_PROJECT.BUSINESS_UNIT IN ( :businessUnitList )  \n");
        sb.append("LEFT JOIN SFE_WORK_ORDER_PRIORITY ON ( SFE_PRIORITY.PRIORITY =  SFE_WORK_ORDER_PRIORITY.PRIORITY )  \n");
        sb.append("      AND SFE_WORK_ORDER_PRIORITY.BUSINESS_UNIT IN ( :businessUnitList )  \n");
        getQueryForSerialAssign(req, sb, ignorWildCard);

        sb.append("LEFT JOIN SN_TRANS_CURR ON ( G_WORK_ORDERS.WORK_ORDER =  SN_TRANS_CURR.WORK_ORDER )  \n");
        sb.append("      AND SN_TRANS_CURR.BUSINESS_UNIT IN ( :businessUnitList )  \n");

        if(!isNullorEmpty(req.getGroupNumber())) {
            sb.append("INNER JOIN G_WORK_ORDER_OPERATION_STEPS WOS "+getNolockString());
            sb.append("      ON G_WORK_ORDERS.WORK_ORDER = WOS.WORK_ORDER \n ");
            sb.append("         AND G_WORK_ORDERS.BUSINESS_UNIT = WOS.BUSINESS_UNIT \n ");
            sb.append("INNER JOIN SFE_WORK_ORDER_GROUPS \n ");
            sb.append("       ON SFE_WORK_ORDER_GROUPS.SNSN = (SELECT MIN(STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS WOS_B "+getNolockString());
            sb.append("                                         WHERE WOS_B.OPERATION_CODE = WOS.OPERATION_CODE \n ");
            sb.append("                                             AND WOS_B.STEP_ORDER = WOS.STEP_ORDER \n ");
            sb.append("                                             AND WOS_B.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB \n ");
            sb.append("                                             AND WOS_B.BUSINESS_UNIT = WOS.BUSINESS_UNIT \n ");
            sb.append("                                             AND WOS_B.WORK_ORDER = WOS.WORK_ORDER) \n ");
        }
        
        if(req.isIsFromDashboard()) {
            sb.append("        INNER JOIN (SELECT Count(ITEM_VALUE) CNT, ITEM_VALUE, BUSINESS_UNIT, PLAN_ITEM\n" +
                        "FROM G_PLAN_APPR WHERE PLAN_APPROVAL_STATUS IS NULL AND APPROVEDBY ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sb.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sb.append("  IN (:approvalGroup)\n" +
                        "GROUP BY ITEM_VALUE, BUSINESS_UNIT, PLAN_ITEM ) APPR ");
            sb.append("        ON G_WORK_ORDERS.WORK_ORDER = APPR.ITEM_VALUE");
            sb.append("        AND G_WORK_ORDERS.BUSINESS_UNIT = APPR.BUSINESS_UNIT");
            sb.append("        AND APPR.PLAN_ITEM = 'WORK ORDER'");
            sb.append("        AND APPR.BUSINESS_UNIT = :businessUnit ");
        }
        
        sb.append("WHERE G_WORK_ORDERS.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        
        if(req.getWorkOrderStatus() != null && req.getWorkOrderStatus().size() > 0 ){
            sb.append(" AND (G_WORK_ORDERS.WORK_ORDER_STATUS IN (:workOrderStatus)) \n ");
        }
        if(!isNullorEmpty( req.getPriority()) ){
            sb.append(" AND (SFE_PRIORITY.PRIORITY = :priority) \n ");
        }
        if(!isNullorEmpty(req.getRStatus())){
            sb.append("AND G_WORK_ORDERS.R_STATUS = :rStatus \n ");
        }
        if (!isNullorEmpty( req.getWorkOrder() ) ) {
            sb.append("AND G_WORK_ORDERS.WORK_ORDER ");
            sb.append( ( (req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :workOrder \n ");
        }
        if ( !(isNull(req.getPartStdCost()))) {
            sb.append("AND G_WORK_ORDERS.PART_STD_COST = :partStdCost \n ");
        }
        if ( !isNullorEmpty( req.getPartNumber() ) ) {
            sb.append("AND G_WORK_ORDERS.PART_NUMBER ");
            sb.append( (( req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :partNumber \n ");
        }
        if ( !isNullorEmpty( req.getPartRevision() ) ) {
            sb.append("AND G_WORK_ORDERS.PART_REVISION ");
            sb.append( (( req.getPartRevision().contains("%") || req.getPartRevision().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :partRevision \n ");
        } // These params for report
        if ( !isNullorEmpty( req.getProject() ) ) {
            sb.append("AND G_WORK_ORDERS.PROJECT ");
            sb.append( (( req.getProject().contains("%") || req.getProject().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :project \n ");
        }
        if ( !isNullorEmpty( req.getWoRoutingTemplate() ) ) {
            sb.append("AND G_WORK_ORDERS.WO_ROUTING_TEMPLATE ");
            sb.append( (( req.getWoRoutingTemplate().contains("%") || req.getWoRoutingTemplate().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :woRoutingTemplate \n ");
        }
        if ( req.getWoRoutingTemplateRev() != null ) {
            sb.append("AND G_WORK_ORDERS.WO_ROUTING_TEMPLATE_REV = :woRoutingTemplateRev ");
        }
        if ( !isNullorEmpty( req.getTemplateRouteCodeUsed() ) ) {
            sb.append("AND G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED ");
            sb.append( (( req.getTemplateRouteCodeUsed().contains("%") || req.getTemplateRouteCodeUsed().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :templateRouteCodeUsed \n ");
        }

        if (0L != req.getPlanNumber()) {
            sb.append("AND G_WORK_ORDERS.PLAN_NUMBER = :planNumber \n");
        }

        if (0L != req.getPlanRevision()) {
            sb.append("AND G_WORK_ORDERS.PLAN_REVISION = :planRevision \n ");
        }


        if (Strings.isNotBlank(req.getAlternate())) {
            sb.append("AND G_WORK_ORDERS.ALTERNATE = :alternate \n ");
        }
        if ( !isNullorEmpty( req.getWorkOrderType() ) ) {
            sb.append("AND G_WORK_ORDERS.WORK_ORDER_TYPE ");
            sb.append( (( req.getWorkOrderType().contains("%") || req.getWorkOrderType().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :workOrderType \n ");
        }
        if ( !isNullorEmpty( req.getMrpRouteRev()) ) {
            sb.append("AND G_WORK_ORDERS.MRP_ROUTE_REV ");
            sb.append( (( req.getMrpRouteRev().contains("%") || req.getMrpRouteRev().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :mrpRouteRev \n ");
        }
        if ( !isNullorEmpty( req.getAcctClassCode()) ) {
            sb.append("AND G_WORK_ORDERS.ACCT_CLASS_CODE ");
            sb.append( (( req.getAcctClassCode().contains("%") || req.getAcctClassCode().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :acctClassCode \n ");
        }
        if ( !isNullorEmpty( req.getFracasIdentifier()) ) {
            sb.append("AND G_WORK_ORDERS.FRACAS_IDENTIFIER ");
            sb.append( (( req.getFracasIdentifier().contains("%") || req.getFracasIdentifier().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :fracasIdentifier \n ");
        }
        if ( !isNullorEmpty( req.getContract()) ) {
            sb.append("AND G_WORK_ORDERS.CONTRACT ");
            sb.append( (( req.getContract().contains("%") || req.getContract().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :contract \n ");
        }
        if ( !isNullorEmpty( req.getPlanner()) ) {
            sb.append("AND G_WORK_ORDERS.PLANNER ");
            sb.append( (( req.getPlanner().contains("%") || req.getPlanner().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :planner \n ");
        }
        if ( !isNullorEmpty( req.getWarehouse()) ) {
            sb.append("AND G_WORK_ORDERS.WAREHOUSE ");
            sb.append( (( req.getWarehouse().contains("%") || req.getWarehouse().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :warehouse \n ");
        }
        if ( !isNullorEmpty( req.getSubjobNum()) ) {
            sb.append("AND G_WORK_ORDERS.SUBJOB_NUM ");
            sb.append( (( req.getSubjobNum().contains("%") || req.getSubjobNum().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :subjobNum \n ");
        }
        if ( !isNullorEmpty( req.getProductSubgroup()) ) {
            sb.append("AND G_WORK_ORDERS.PRODUCT_SUBGROUP ");
            sb.append( (( req.getProductSubgroup().contains("%") || req.getProductSubgroup().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :productSubgroup \n ");
        }
        if ( !isNullorEmpty( req.getWorkSupervisor()) ) {
            sb.append("AND G_WORK_ORDERS.WORK_SUPERVISOR ");
            sb.append( (( req.getWorkSupervisor().contains("%") || req.getWorkSupervisor().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :workSupervisor \n ");
        }
        if ( !isNullorEmpty( req.getSnPattern()) ) {
            sb.append("AND G_WORK_ORDERS.SN_PATTERN ");
            sb.append( (( req.getSnPattern().contains("%") || req.getSnPattern().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :snPattern \n ");
        }
        if ( !isNullorEmpty( req.getRouteType()) ) {
            sb.append("AND G_WORK_ORDERS.ROUTE_TYPE ");
            sb.append( (( req.getRouteType().contains("%") || req.getRouteType().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :routeType \n ");
        }
        if ( req.getWoOffset() != null ) {
            sb.append("AND G_WORK_ORDERS.WO_OFFSET = :woOffset ");
        }
        if ( !isNullorEmpty( req.getBomConfigId()) ) {
            sb.append("AND G_WORK_ORDERS.BOM_CONFIG_ID ");
            sb.append( (( req.getBomConfigId().contains("%") || req.getBomConfigId().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :bomConfigId \n ");
        }
        if ( req.getTotalIncurredCost() != null ) {
            sb.append("AND G_WORK_ORDERS.TOTAL_INCURRED_COST = :totalIncurredCost ");
        }
        if ( req.getOrderQty()!= null ) {
            sb.append("AND G_WORK_ORDERS.ORDER_QTY = :orderQty ");
        }
        if ( !isNullorEmpty( req.getRoutingFromHost()) ) {
            if("T".equals(req.getRoutingFromHost())) {
                sb.append("AND G_WORK_ORDERS.ROUTING_FROM_HOST = :routingFromHost ");
            } else if("F".equals(req.getRoutingFromHost())){
                sb.append("AND G_WORK_ORDERS.ROUTING_FROM_HOST = :routingFromHost ");
            }
        }
        if ( !isNullorEmpty( req.getRouteReleased()) ) {
            if("T".equals(req.getRouteReleased())) {
                sb.append("AND G_WORK_ORDERS.ROUTE_RELEASED = :routeReleased ");
            } else if("F".equals(req.getRouteReleased())){
                sb.append("AND G_WORK_ORDERS.ROUTE_RELEASED = :routeReleased ");
            }
        }
        if ( req.getWoPriority() != null ) {
            sb.append("AND G_WORK_ORDERS.WO_PRIORITY = :woPriority ");
        }
        if (req.getSchCompleteDateFrom()!= null) {
            sb.append(" AND G_WORK_ORDERS.SCH_COMPLETE_DATE >= :schCompleteDateFrom \n");
        }
        if (req.getSchCompleteDateTo()!= null) {
            sb.append(" AND G_WORK_ORDERS.SCH_COMPLETE_DATE <= :schCompleteDateTo \n");
        }
        if (req.getAdddateFrom()!= null) {
            sb.append(" AND G_WORK_ORDERS.ADDDATE >= :adddateFrom \n");
        }
        if (req.getAdddateTo()!= null) {
            sb.append(" AND G_WORK_ORDERS.ADDDATE <= :adddateTo \n");
        }
        if (req.getDateReleasedFrom()!= null) {
            sb.append(" AND G_WORK_ORDERS.JOBDATE >= :dateReleasedFrom \n");
        }
        if (req.getDateReleasedTo()!= null) {
            sb.append(" AND G_WORK_ORDERS.JOBDATE <= :dateReleasedTo \n");
        }
        if(!isNullorEmpty(req.getTaskName())) {
            if(req.getTaskName().contains("%")){
                sb.append(" AND G_PROJECT_TASK.TASK_NAME LIKE :taskName \n");
            } else {
                sb.append(" AND G_PROJECT_TASK.TASK_NAME = :taskName \n");
            }
        }
        if(!isNullorEmpty(req.getPlanningGroup())) {
            if(req.getPlanningGroup().contains("%")){
                sb.append(" AND G_WORK_ORDERS.PLANNING_GROUP LIKE :planningGroup \n");
            } else {
                sb.append(" AND G_WORK_ORDERS.PLANNING_GROUP = :planningGroup \n");
            }
        }
        if(!isNullorEmpty(req.getLotCode())) {
            if(req.getLotCode().contains("%")) {
                sb.append(" AND G_WORK_ORDERS.LOT_CODE LIKE :lotCode \n");
            } else {
                sb.append(" AND G_WORK_ORDERS.LOT_CODE = :lotCode \n");
            }
        }

        if(!isNullorEmpty(req.getProjectPriorityRating())) {
            if(req.getProjectPriorityRating().contains("%")) {
                sb.append(" AND G_PROJECT.PRIORITY_RATING Like :projectPriorityRating ");
            } else {
                sb.append(" AND G_PROJECT.PRIORITY_RATING = :projectPriorityRating ");
            }
        }

        if(req.getPrioritySequence() != null && req.getPrioritySequence() != 0L) {
            sb.append(" AND SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE = :prioritySequence ");
        }

        if(req.getHostWorkOrderPriority() != null) {
            sb.append(" AND G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY = :hostWorkOrderPriority ");
        }

        if (!isNullorEmpty( req.getDefaultBuildTo())) {
            sb.append("AND G_WORK_ORDERS.BLD_INVT_ABBRV ");
            sb.append( ( (req.getDefaultBuildTo().contains("%") || req.getDefaultBuildTo().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :defaultBuildTo \n ");
        }

        if (!isNullorEmpty( req.getSubassembly())) {
            sb.append("AND G_WORK_ORDERS.SASY_INVT_ABBRV ");
            sb.append( ( (req.getSubassembly().contains("%") || req.getSubassembly().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :subassembly \n ");
        }

        if (!isNullorEmpty( req.getRawMaterial())) {
            sb.append("AND G_WORK_ORDERS.RM_INVT_ABBRV ");
            sb.append( ( (req.getRawMaterial().contains("%") || req.getRawMaterial().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :rawMaterial \n ");
        }

        if (!isNullorEmpty( req.getCommonStock())) {
            sb.append("AND G_WORK_ORDERS.CS_INVT_ABBRV ");
            sb.append( ( (req.getCommonStock().contains("%") || req.getCommonStock().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :commonStock \n ");
        }

        if (!isNullorEmpty( req.getProjAbbrev())) {
            sb.append("AND G_WORK_ORDERS.BLD_PROJ_ABBRV ");
            sb.append( ( (req.getProjAbbrev().contains("%") || req.getProjAbbrev().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :projAbbrev \n ");
        }

        if (limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sb.append("AND ROWNUM <= :maxRecordCount \n ");
        }

        if ( !isNullorEmpty( req.getGroupNumber() ) ) {
            sb.append("AND SFE_WORK_ORDER_GROUPS.GROUP_NUMBER ");
            sb.append( (( !ignorWildCard && req.getGroupNumber().contains("%") || req.getGroupNumber().contains("_")) ) ? "LIKE" : "=" );
            sb.append(" :groupNumber \n ");
        }

        if (!isNullorEmpty(req.getChangeEventParent())) {
            if ("T".equals(req.getChangeEventParent())) {
                sb.append("AND (G_WORK_ORDERS.WORK_ORDER IN (SELECT x.CHANGE_EVENT_PARENT_WORK_ORDER FROM G_WORK_ORDERS x WHERE x.CHANGE_EVENT_PARENT_WORK_ORDER IS NOT NULL AND x.BUSINESS_UNIT IN (:businessUnitList)) \n");
                sb.append("OR G_WORK_ORDERS.WORK_ORDER IN (SELECT y.WORK_ORDER FROM G_WORK_ORDERS y WHERE y.CHANGE_EVENT_PARENT_WORK_ORDER IS NOT NULL AND y.BUSINESS_UNIT IN (:businessUnitList) ))");
            } else {
                sb.append("AND G_WORK_ORDERS.CHANGE_EVENT_PARENT_WORK_ORDER IS NULL \n");
                sb.append("AND G_WORK_ORDERS.WORK_ORDER NOT IN (SELECT x.CHANGE_EVENT_PARENT_WORK_ORDER FROM G_WORK_ORDERS x WHERE x.CHANGE_EVENT_PARENT_WORK_ORDER IS NOT NULL AND x.BUSINESS_UNIT IN (:businessUnitList)) \n");
            }
        }

        if ( !isNullorEmpty( req.getCustomerId() ) ) {
            sb.append(" AND G_WORK_ORDERS.CUSTOMER_ID ");
            sb.append( (( req.getCustomerId().contains("%") || req.getCustomerId().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :customerId \n ");
        }

        if ( !isNullorEmpty( req.getProductGroup() ) ) {
            sb.append(" AND G_WORK_ORDERS.PRODUCT_GROUP ");
            sb.append( (( req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :productGroup \n ");
        }

        if ( !isNullorEmpty( req.getRepairNumber() ) ) {
            sb.append(" AND G_WORK_ORDERS.REPAIR_NUMBER ");
            sb.append( (( req.getRepairNumber().contains("%") || req.getRepairNumber().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :repairNumber \n ");
        }

        if(req.getActualCost() != null) {
            sb.append(" AND G_WORK_ORDERS.ACTUAL_COST = :actualCost ");
        }

        if ( req.getTemplateRouteRevUsed() != null ) {
            sb.append(" AND G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED = :templateRouteRevUsed ");
        }

        if( req.getTemplateRouteNumberUsed() > 0) {
            sb.append(" AND G_WORK_ORDERS.TEMPLATE_ROUTE_NUMBER_USED = :templateRouteNumberUsed ");
        }

        if(!isNullorEmpty( req.getWorkCenter()) ){
            sb.append(" AND (SN_TRANS_CURR.WORK_CENTER = :workCenter) \n ");
        }

        sb.append(projectAccessCondition);
        sb.append("\n");

        sb.append("ORDER BY G_WORK_ORDERS.WORK_ORDER");
        
        logger.debug( sb.toString() );
        //Get current session and create query:
        NativeQuery query = session.createNativeQuery(sb.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", buList);
        //query.setParameter("businessUnit", req.getBusinessUnit());
        if(req.getWorkOrderStatus() != null && req.getWorkOrderStatus().size() > 0){
            query.setParameterList("workOrderStatus", req.getWorkOrderStatus());
        }
        if(!isNullorEmpty(req.getRStatus())){
            query.setParameter("rStatus", req.getRStatus());
        }
        if (!isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());
        }
        if (!isNullorEmpty(req.getWorkOrderType())) {
            query.setParameter("workOrderType", req.getWorkOrderType());
        }
        if (!isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        if (!isNullorEmpty(req.getPartRevision())) {
            query.setParameter("partRevision", req.getPartRevision());
        }
        if (!isNull(req.getPartStdCost())) {
            query.setParameter("partStdCost", req.getPartStdCost());
        } // These params for report
        if (!isNullorEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());
        }
        if (!isNullorEmpty(req.getWoRoutingTemplate())) {
            query.setParameter("woRoutingTemplate", req.getWoRoutingTemplate());
        }
        if (!isNull(req.getSchCompleteDateFrom())) {
            query.setParameter("schCompleteDateFrom", req.getSchCompleteDateFrom());
        }
        
        if (!isNull(req.getSchCompleteDateTo())) {
            query.setParameter("schCompleteDateTo", req.getSchCompleteDateTo());
        }

        if (0L != req.getPlanNumber()) {
            query.setParameter("planNumber", req.getPlanNumber());
        }

        if (0L != req.getPlanRevision()) {
            query.setParameter("planRevision", req.getPlanRevision());
        }

        if (Strings.isNotBlank(req.getAlternate())) {
            query.setParameter("alternate", req.getAlternate());
        }
        if (!isNull(req.getSchCompleteDateTo())) {
            query.setParameter("schCompleteDateTo", dateUtils.addDay(req.getSchCompleteDateTo(), 1));
        }
        if (!isNull(req.getAdddateFrom())) {
            query.setParameter("adddateFrom", req.getAdddateFrom());
        }
        if (!isNull(req.getAdddateTo())) {
            query.setParameter("adddateTo", dateUtils.addDay(req.getAdddateTo(), 1));
        }
        if (!isNull(req.getDateReleasedFrom())) {
            query.setParameter("dateReleasedFrom", req.getDateReleasedFrom());
        }
        if (!isNull(req.getDateReleasedTo())) {
            query.setParameter("dateReleasedTo", dateUtils.addDay(req.getDateReleasedTo(), 1));
        }
        if ( !isNullorEmpty( req.getWoRoutingTemplate() ) ) {
            query.setParameter("woRoutingTemplate", req.getWoRoutingTemplate());
        }
        if ( req.getWoRoutingTemplateRev() != null ) {
            query.setParameter("woRoutingTemplateRev", req.getWoRoutingTemplateRev());
        }
        if ( !isNullorEmpty( req.getTemplateRouteCodeUsed() ) ) {
            query.setParameter("templateRouteCodeUsed", req.getTemplateRouteCodeUsed());
        }
        if ( !isNullorEmpty( req.getMrpRouteRev()) ) {
            query.setParameter("mrpRouteRev", req.getMrpRouteRev());
        }
        if ( !isNullorEmpty( req.getAcctClassCode()) ) {
            query.setParameter("acctClassCode", req.getAcctClassCode());
        }
        if ( !isNullorEmpty( req.getFracasIdentifier()) ) {
            query.setParameter("fracasIdentifier", req.getFracasIdentifier());
        }
        if ( !isNullorEmpty( req.getContract()) ) {
            query.setParameter("contract", req.getContract());
        }
        if ( !isNullorEmpty( req.getPlanner()) ) {
            query.setParameter("planner", req.getPlanner());
        }
        if ( !isNullorEmpty( req.getWarehouse()) ) {
            query.setParameter("warehouse", req.getWarehouse());
        }
        if ( !isNullorEmpty( req.getSubjobNum()) ) {
            query.setParameter("subjobNum", req.getSubjobNum());
        }
        if ( !isNullorEmpty( req.getProductSubgroup()) ) {
            query.setParameter("productSubgroup", req.getProductSubgroup());
        }
        if ( !isNullorEmpty( req.getWorkSupervisor()) ) {
            query.setParameter("workSupervisor", req.getWorkSupervisor());
        }
        if ( !isNullorEmpty( req.getSnPattern()) ) {
            query.setParameter("snPattern", req.getSnPattern());
        }
        if ( req.getWoOffset() != null ) {
            query.setParameter("woOffset", req.getWoOffset());
        }
        if ( !isNullorEmpty( req.getBomConfigId()) ) {
            query.setParameter("bomConfigId", req.getBomConfigId());
        }
        if ( req.getTotalIncurredCost() != null ) {
            query.setParameter("totalIncurredCost", req.getTotalIncurredCost());
        }
        if ( req.getOrderQty()!= null ) {
            query.setParameter("orderQty", req.getOrderQty());
        }
        if ( !isNullorEmpty( req.getRoutingFromHost())&& ("T".equals(req.getRoutingFromHost()) || "F".equals(req.getRoutingFromHost()))) {
            query.setParameter("routingFromHost", req.getRoutingFromHost());
        }
        if ( !isNullorEmpty( req.getRouteReleased()) && ("T".equals(req.getRouteReleased()) || "F".equals(req.getRouteReleased()))) {
            query.setParameter("routeReleased", req.getRouteReleased());
        }
        if ( req.getWoPriority() != null ) {
            query.setParameter("woPriority", req.getWoPriority());
        }
        if ( !isNullorEmpty( req.getRouteType()) ) {
            query.setParameter("routeType", req.getRouteType());
        }
        if(!isNullorEmpty(req.getSerialNmber())) {
            query.setParameter("serialNumber", req.getSerialNmber());
        }
        if(!isNullorEmpty(req.getPriority())) {
            query.setParameter("priority", req.getPriority());
        }
        if(!isNullorEmpty(req.getTaskName())) {
            query.setParameter("taskName", req.getTaskName());
        }
        if(!isNullorEmpty(req.getPlanningGroup())) {
            query.setParameter("planningGroup", req.getPlanningGroup());
        }
        if(!isNullorEmpty(req.getLotCode())) {
            query.setParameter("lotCode", req.getLotCode());
        }

        if(!isNullorEmpty(req.getProjectPriorityRating())) {
            query.setParameter("projectPriorityRating", req.getProjectPriorityRating());
        }

        if(req.getPrioritySequence() != null && req.getPrioritySequence() != 0L) {
            query.setParameter("prioritySequence", req.getPrioritySequence());
        }

        if(req.getHostWorkOrderPriority() != null) {
            query.setParameter("hostWorkOrderPriority", req.getHostWorkOrderPriority());
        }

        if(req.isIsFromDashboard()) {
            query.setParameter("businessUnit", req.getBusinessUnit());
            query.setParameterList("approvalGroup", approvalGroup);
        }

        if(!isNullorEmpty(req.getGroupNumber())) {
            query.setParameter("groupNumber", req.getGroupNumber());
        }

        if(!isNullorEmpty(req.getDefaultBuildTo())) {
            query.setParameter("defaultBuildTo", req.getDefaultBuildTo());
        }

        if(!isNullorEmpty(req.getSubassembly())) {
            query.setParameter("subassembly", req.getSubassembly());
        }

        if(!isNullorEmpty(req.getRawMaterial())) {
            query.setParameter("rawMaterial", req.getRawMaterial());
        }

        if(!isNullorEmpty(req.getCommonStock())) {
            query.setParameter("commonStock", req.getCommonStock());
        }

        if(!isNullorEmpty(req.getProjAbbrev())) {
            query.setParameter("projAbbrev", req.getProjAbbrev());
        }

        if (limit > 0) {
            query.setParameter("maxRecordCount", limit);
        }


        if(!isNullorEmpty(req.getCustomerId())){
            query.setParameter("customerId", req.getCustomerId());
        }

        if(!isNullorEmpty(req.getProductGroup())){
            query.setParameter("productGroup", req.getProductGroup());
        }

        if(!isNullorEmpty(req.getRepairNumber())){
            query.setParameter("repairNumber", req.getRepairNumber());
        }

        if(req.getActualCost() != null){
            query.setParameter("actualCost", req.getActualCost());
        }

        if(req.getTemplateRouteRevUsed() != null) {
            query.setParameter("templateRouteRevUsed", req.getTemplateRouteRevUsed());
        }

        if(req.getTemplateRouteNumberUsed() > 0) {
            query.setParameter("templateRouteNumberUsed", req.getTemplateRouteNumberUsed());
        }

        if (!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<WorkOrderQueryResult> response = new ArrayList<>();
        for (Object[] element : queryResponseList) {
            WorkOrderQueryResult record = new WorkOrderQueryResult();
            record.setWorkOrder((String) element[0]);
            record.setPartNumber((String) element[1]);
            record.setSubjobNum((String) element[2]);
            record.setAdddate((element[3] != null) ? (Date) element[3] : null);
            record.setJobdate((element[4] != null) ? (Date) element[4] : null);
            record.setProject((String) element[5]);
            //record.setOrderQty(((BigDecimal) element[6]));
            record.setOrderQty((element[6] != null) ? new BigDecimal(((Number)element[6]).toString()) : BigDecimal.ZERO);
            record.setPartRevision((String) element[7]);
            record.setPlanner((String) element[8]);
            record.setRStatus((String) element[9]);
            record.setSchCompleteDate((element[10] != null) ? (Date) element[10] : null);
            record.setTemplateRouteCodeUsed((String) element[11]);
            record.setTemplateRouteRevUsed((element[12] != null) ? ((BigDecimal) element[12]).longValue() : 0);
            record.setCustomerId((String) element[13]);
            record.setWoPriority((element[14] != null) ? ((BigDecimal) element[14]).longValue() : 0);
            record.setWoOffset(((BigDecimal) element[15]));
            record.setSnPattern((String) element[16]);
            record.setBusinessUnit((String) element[17]);
            record.setPartStdCost(((BigDecimal) element[18]));
            record.setWorkOrderType((String) element[19]);
            record.setConfigEffDate((element[20] != null) ? (Date) element[20] : null);
            record.setBomConfigId((String) element[21]);
            record.setProductGroup((String) element[22]);
            record.setProductSubgroup((String) element[23]);
            record.setFracasIdentifier((String) element[24]);
            record.setActualCost(((BigDecimal) element[25]));
            record.setWorkSupervisor((String) element[26]);
            record.setMrpRouteRev((String) element[27]);
            record.setWoRoutingTemplate((String) element[28]);
            record.setWoRoutingTemplateRev((element[29] != null) ? ((BigDecimal) element[29]).longValue() : 0);
            record.setWhoModifiedRouting((String) element[30]);
            record.setDateModifiedRouting((element[31] != null) ? (Date) element[31] : null);
            record.setRouteRev((element[32] != null) ? ((BigDecimal) element[32]).longValue() : 0);
            record.setRoutingFromHost((String) element[33]);
            record.setAcctClassCode((String) element[34]);
            record.setTotalIncurredCost(((BigDecimal) element[35]));
            record.setRepairNumber((String) element[36]);
            record.setHostMrpType((String) element[37]);
            record.setHostOrganization((String) element[38]);
            record.setHostLastImportDate((element[39] != null) ? (Date) element[39] : null);
            record.setWorkOrderNoteMtsn((element[40] != null) ? ((BigDecimal) element[40]).longValue() : 0);
            record.setAttachmentGrp((element[41] != null) ? ((BigDecimal) element[41]).longValue() : 0);
            record.setWorkOrderStatus((String) element[42]);
            record.setRouteType((String) element[43]);
            record.setRouteReleased((String) element[44]);
            record.setTemplateRouteNumberUsed((element[45] != null) ? ((BigDecimal) element[45]).longValue() : 0);
            record.setContract((String) element[46]);
            record.setFactoryCode((String) element[47]);
            record.setTemplateRoutingSeqIdUsed((element[48] != null) ? ((BigDecimal) element[48]).longValue() : 0);
            record.setWarehouse((String) element[49]);
            record.setProprietary((String) element[50]);
            record.setCountryCode((String) element[51]);
            record.setPartDesc((String) element[52]);
            record.setPriority((String) element[53]);
            record.setGWorkOrdersPk((element[54] != null) ? ((BigDecimal) element[54]).longValue() : 0);
            record.setPlanNumber(element[55] == null ? null : ((Number) element[55]).longValue()); 
            record.setPlanRevision(element[56] == null ? null : ((Number) element[56]).longValue());
            record.setAlternate((String)element[57]);
            record.setManufacturingPlanRequired((String)element[58]);
            record.setPlanApprovalStatus((String)element[59]);
            record.setPartCriticalityCode((String) element[60]);
            record.setPlanningApprovalType((String) element[61]);
            record.setWoPlanningApprovalType((String) element[62]);
            record.setTaskName((String) element[63]);
            record.setPlanningGroup((String) element[64]);
			record.setWorkOrderRevision((element[65] != null) ? ((BigDecimal) element[65]).longValue() : 0L);
			record.setChangeEventNum((element[66] != null) ? ((BigDecimal) element[66]).longValue() : 0L);
			record.setLotCode((String) element[67]);
			record.setProjectPriorityRating((String) element[68]);
			record.setPrioritySequence((element[69] != null) ? ((BigDecimal) element[69]).longValue() : 0L);
			record.setHostWorkOrderPriority((element[70] != null) ? ((BigDecimal) element[70]).longValue() : null);
            record.setChangeEventParentWorkOrder((String) element[71]);
            record.setHoldStepOrder((element[72] != null) ? ((BigDecimal) element[72]).longValue() : null);
            record.setHoldStepOrderSub((element[73] != null) ? ((BigDecimal) element[73]).longValue() : null);
            record.setBldInvtAbbrv((String) element[74]);
            record.setSasyInvtAbbrv((String) element[75]);
            record.setRmInvtAbbrv((String) element[76]);
            record.setCsInvtAbbrv((String) element[77]);
            record.setBldProjAbbvr((String) element[78]);
            record.setApprovalMtsn((element[79] != null) ? ((BigDecimal) element[79]).longValue() : null);
            record.setAttachGrpAppr((element[80] != null) ? ((BigDecimal) element[80]).longValue() : null);
            record.setRouteNumber((element[81] != null) ? ((BigDecimal) element[81]).longValue() : 0);
            record.setTraceByInventoryItemNumber((String) element[82]);
            record.setChangeCommentsMtsn((element[83] != null) ? ((BigDecimal) element[83]).longValue() : null);
            record.setAttachGrpChangeComments((element[84] != null) ? ((BigDecimal) element[84]).longValue() : null);
			response.add(record);
        }
        return response;
    }

    @Transactional
    public Map<Long, List<WorkOrderQueryResult>> getWOQueryResultWithPagination(WorkOrderQueryRequestDTO req, List<String> buList, List<String>
            approvalGroup, boolean ignorWildCard, String projectAccessCondition) {
        StringBuilder sb = new StringBuilder(2048);
        ObjectMapper objectMapper = new ObjectMapper();
        Long skipRows = 0L;
        Long takeRows = 0L;
        Long totalCount = 0L;
        String lockString = "";
        String filterString = "";
        String currentDate = "";
        Map<String, String> loadOptions = req.getLoadOptions();
        if (loadOptions == null) {
            loadOptions = new HashMap<>();
        }

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        }else{
            currentDate = "SYSDATE";
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }

        if(loadOptions.containsKey("filter")){
                String filterOptions = loadOptions.get("filter");
                Map<String, Map<String,String>> columnMapping = WorkOrderListColumns.toMap();
                filterString = paginationUtilDAO.getFilterString(filterOptions, columnMapping);
        }

        if (loadOptions.containsKey("take")) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }

        if (loadOptions.containsKey("skip")) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        if(req.getExportingData() != null && !req.getExportingData())
        {
            if (req.getLoadOptions() != null && req.getLoadOptions().size() > 0 && !isNull(req.getLoadOptions().get("skip"))) {
                skipRows = Long.parseLong(req.getLoadOptions().get("skip"));
            }
            if (req.getLoadOptions() != null && req.getLoadOptions().size() > 0 && !isNull(req.getLoadOptions().get("take"))) {
                takeRows = Long.parseLong(req.getLoadOptions().get("take"));
            }
        }

        Session session = sessionFactory.getCurrentSession();

        sb.append("WITH FinalResults AS (");
        sb.append("SELECT DISTINCT ");
        sb.append("G_WORK_ORDERS.WORK_ORDER, \n ");
        sb.append("G_WORK_ORDERS.PART_NUMBER, \n ");
        sb.append("G_WORK_ORDERS.SUBJOB_NUM, \n ");
        sb.append("G_WORK_ORDERS.ADDDATE, \n ");
        sb.append("G_WORK_ORDERS.JOBDATE, \n ");
        sb.append("G_WORK_ORDERS.PROJECT, \n ");
        sb.append("G_WORK_ORDERS.ORDER_QTY, \n ");
        sb.append("G_WORK_ORDERS.PART_REVISION, \n ");
        sb.append("G_WORK_ORDERS.PLANNER, \n ");
        sb.append("G_WORK_ORDERS.R_STATUS, \n ");
        sb.append("G_WORK_ORDERS.SCH_COMPLETE_DATE, \n ");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n ");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED, \n ");
        sb.append("G_WORK_ORDERS.CUSTOMER_ID, \n ");
        sb.append("G_WORK_ORDERS.WO_PRIORITY, \n ");
        sb.append("G_WORK_ORDERS.WO_OFFSET, \n ");
        sb.append("G_WORK_ORDERS.SN_PATTERN, \n ");
        sb.append("G_WORK_ORDERS.BUSINESS_UNIT, \n ");
        sb.append("G_WORK_ORDERS.PART_STD_COST, \n ");
        sb.append("G_WORK_ORDERS.WORK_ORDER_TYPE, \n ");
        sb.append("G_WORK_ORDERS.CONFIG_EFF_DATE, \n ");
        sb.append("G_WORK_ORDERS.BOM_CONFIG_ID, \n ");
        sb.append("G_WORK_ORDERS.PRODUCT_GROUP, \n ");
        sb.append("G_WORK_ORDERS.PRODUCT_SUBGROUP, \n ");
        sb.append("G_WORK_ORDERS.FRACAS_IDENTIFIER, \n ");
        sb.append("G_WORK_ORDERS.ACTUAL_COST, \n ");
        sb.append("G_WORK_ORDERS.WORK_SUPERVISOR, \n ");
        sb.append("G_WORK_ORDERS.MRP_ROUTE_REV, \n ");
        sb.append("G_WORK_ORDERS.WO_ROUTING_TEMPLATE, \n ");
        sb.append("G_WORK_ORDERS.WO_ROUTING_TEMPLATE_REV, \n ");
        sb.append("G_WORK_ORDERS.WHO_MODIFIED_ROUTING, \n ");
        sb.append("G_WORK_ORDERS.DATE_MODIFIED_ROUTING, \n ");
        sb.append("G_WORK_ORDERS.ROUTE_REV, \n ");
        sb.append("G_WORK_ORDERS.ROUTING_FROM_HOST, \n ");
        sb.append("G_WORK_ORDERS.ACCT_CLASS_CODE, \n ");
        sb.append("G_WORK_ORDERS.TOTAL_INCURRED_COST, \n ");
        sb.append("G_WORK_ORDERS.REPAIR_NUMBER, \n ");
        sb.append("G_WORK_ORDERS.HOST_MRP_TYPE, \n ");
        sb.append("G_WORK_ORDERS.HOST_ORGANIZATION, \n ");
        sb.append("G_WORK_ORDERS.HOST_LAST_IMPORT_DATE, \n ");
        sb.append("G_WORK_ORDERS.WORK_ORDER_NOTE_MTSN, \n ");
        sb.append("G_WORK_ORDERS.ATTACHMENT_GRP, \n ");
        sb.append("G_WORK_ORDERS.WORK_ORDER_STATUS, \n ");
        sb.append("G_WORK_ORDERS.ROUTE_TYPE, \n ");
        sb.append("G_WORK_ORDERS.ROUTE_RELEASED, \n ");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_NUMBER_USED, \n ");
        sb.append("G_WORK_ORDERS.CONTRACT, \n ");
        sb.append("G_WORK_ORDERS.FACTORY_CODE, \n ");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTING_SEQ_ID_USED, \n ");
        sb.append("G_WORK_ORDERS.WAREHOUSE, \n ");
        sb.append("G_ITEM_MASTER.PROPRIETARY, \n ");
        sb.append("G_ITEM_MASTER.COUNTRY_CODE, \n ");
        sb.append("G_ITEM_MASTER.PART_DESC, \n ");
        sb.append("SFE_PRIORITY.PRIORITY, \n ");
        sb.append("G_WORK_ORDERS.G_WORK_ORDERS_PK, \n ");
        sb.append("G_WORK_ORDERS.PLAN_NUMBER, \n ");
        sb.append("G_WORK_ORDERS.PLAN_REVISION, \n ");
        sb.append("G_WORK_ORDERS.ALTERNATE, \n ");
        sb.append("G_ITEM_MASTER_EXT.MANUFACTURING_PLAN_REQUIRED, \n ");
        sb.append("G_WORK_ORDERS.PLAN_APPROVAL_STATUS, \n ");
        sb.append("G_ITEM_MASTER.PART_CRITICALITY_CODE, \n ");
        sb.append("G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE, \n ");
        sb.append("G_WORK_ORDERS.PLANNING_APPROVAL_TYPE as A, \n ");
        sb.append("G_PROJECT_TASK.TASK_NAME, \n ");
        sb.append("G_WORK_ORDERS.PLANNING_GROUP, \n ");
        sb.append("G_WORK_ORDERS.WORK_ORDER_REVISION, \n ");
        sb.append("G_WORK_ORDERS.CHANGE_EVENT_NUM, \n ");
        sb.append("G_WORK_ORDERS.LOT_CODE, \n ");
        sb.append("G_PROJECT.PRIORITY_RATING, \n ");
        sb.append("SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE ,\n ");
        sb.append("G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY, \n ");
        sb.append("G_WORK_ORDERS.CHANGE_EVENT_PARENT_WORK_ORDER, \n");
        sb.append("G_WORK_ORDERS.HOLD_STEP_ORDER, \n");
        sb.append("G_WORK_ORDERS.HOLD_STEP_ORDER_SUB, \n");
        sb.append("G_WORK_ORDERS.BLD_INVT_ABBRV, \n");
        sb.append("G_WORK_ORDERS.SASY_INVT_ABBRV, \n");
        sb.append("G_WORK_ORDERS.RM_INVT_ABBRV, \n");
        sb.append("G_WORK_ORDERS.CS_INVT_ABBRV, \n");
        sb.append("G_WORK_ORDERS.BLD_PROJ_ABBRV, \n");
        sb.append("G_WORK_ORDERS.APPROVAL_MTSN, \n");
        sb.append("G_WORK_ORDERS.ATTACH_GRP_APPR, \n");
        sb.append("G_WORK_ORDERS.ROUTE_NUMBER, \n");
        sb.append("G_ITEM_MASTER_EXT.TRACE_BY_INVENTORY_ITEM_NUMBER, \n");
        sb.append("G_WORK_ORDERS.CHANGE_COMMENTS_MTSN, \n");
        sb.append("G_WORK_ORDERS.ATTACH_GRP_CHANGE_COMMENTS \n");
        sb.append("FROM G_WORK_ORDERS "+lockString+" \n ");
        sb.append("LEFT JOIN G_ITEM_MASTER "+lockString+" ON (G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER) \n ");
        sb.append("      AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("LEFT JOIN SFE_PRIORITY SFE_PRIORITY "+lockString+" ON (G_WORK_ORDERS.WORK_ORDER = SFE_PRIORITY.WORK_ORDER) \n ");
        sb.append("      AND SFE_PRIORITY.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("LEFT JOIN G_ITEM_MASTER_EXT "+lockString+" ON(G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER) \n ");
        sb.append("      AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("LEFT JOIN G_MANUFACTURING_PLAN "+lockString+" ON G_MANUFACTURING_PLAN.PLAN_NUMBER = G_WORK_ORDERS.PLAN_NUMBER \n");
        sb.append("      AND G_MANUFACTURING_PLAN.PLAN_REVISION = G_WORK_ORDERS.PLAN_REVISION \n");
        sb.append("      AND G_MANUFACTURING_PLAN.BUSINESS_UNIT IN ( :businessUnitList )  \n");
        sb.append("LEFT JOIN G_PROJECT_TASK "+lockString+" ON G_WORK_ORDERS.PROJECT = G_PROJECT_TASK.PROJECT \n");
        sb.append("      AND G_WORK_ORDERS.TASK_ID = G_PROJECT_TASK.TASK_ID \n");
        sb.append("      AND G_PROJECT_TASK.BUSINESS_UNIT IN ( :businessUnitList )  \n");
        sb.append("LEFT JOIN G_PROJECT "+lockString+" ON  G_WORK_ORDERS.PROJECT = G_PROJECT.PROJECT \n");
        sb.append("      AND G_PROJECT.BUSINESS_UNIT IN ( :businessUnitList )  \n");
        sb.append("LEFT JOIN SFE_WORK_ORDER_PRIORITY "+lockString+" ON ( SFE_PRIORITY.PRIORITY =  SFE_WORK_ORDER_PRIORITY.PRIORITY )  \n");
        sb.append("      AND SFE_WORK_ORDER_PRIORITY.BUSINESS_UNIT IN ( :businessUnitList )  \n");
        getQueryForSerialAssign(req, sb, ignorWildCard);

        sb.append("LEFT JOIN SN_TRANS_CURR "+lockString+" ON ( G_WORK_ORDERS.WORK_ORDER =  SN_TRANS_CURR.WORK_ORDER )  \n");
        sb.append("      AND SN_TRANS_CURR.BUSINESS_UNIT IN ( :businessUnitList )  \n");

        if(!isNullorEmpty(req.getGroupNumber())) {
            sb.append("INNER JOIN G_WORK_ORDER_OPERATION_STEPS WOS "+getNolockString()+"\n ");
            sb.append("      ON G_WORK_ORDERS.WORK_ORDER = WOS.WORK_ORDER \n ");
            sb.append("         AND G_WORK_ORDERS.BUSINESS_UNIT = WOS.BUSINESS_UNIT \n ");
            sb.append("INNER JOIN SFE_WORK_ORDER_GROUPS \n ");
            sb.append("       ON SFE_WORK_ORDER_GROUPS.SNSN = (SELECT MIN(STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS WOS_B "+getNolockString()+"\n ");
            sb.append("                                         WHERE WOS_B.OPERATION_CODE = WOS.OPERATION_CODE \n ");
            sb.append("                                             AND WOS_B.STEP_ORDER = WOS.STEP_ORDER \n ");
            sb.append("                                             AND WOS_B.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB \n ");
            sb.append("                                             AND WOS_B.BUSINESS_UNIT = WOS.BUSINESS_UNIT \n ");
            sb.append("                                             AND WOS_B.WORK_ORDER = WOS.WORK_ORDER) \n ");
        }

        if(req.isIsFromDashboard()) {
            sb.append("        INNER JOIN (SELECT Count(ITEM_VALUE) CNT, ITEM_VALUE, BUSINESS_UNIT, PLAN_ITEM\n" +
                    "FROM G_PLAN_APPR WHERE PLAN_APPROVAL_STATUS IS NULL AND APPROVEDBY ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sb.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sb.append("  IN (:approvalGroup)\n" +
                    "GROUP BY ITEM_VALUE, BUSINESS_UNIT, PLAN_ITEM ) APPR ");
            sb.append("        ON G_WORK_ORDERS.WORK_ORDER = APPR.ITEM_VALUE");
            sb.append("        AND G_WORK_ORDERS.BUSINESS_UNIT = APPR.BUSINESS_UNIT");
            sb.append("        AND APPR.PLAN_ITEM = 'WORK ORDER'");
            sb.append("        AND APPR.BUSINESS_UNIT = :businessUnit ");
        }

        sb.append("WHERE G_WORK_ORDERS.BUSINESS_UNIT IN ( :businessUnitList ) \n ");

        if(req.getWorkOrderStatus() != null && req.getWorkOrderStatus().size() > 0 ){
            sb.append(" AND (G_WORK_ORDERS.WORK_ORDER_STATUS IN (:workOrderStatus)) \n ");
        }
        if(!isNullorEmpty( req.getPriority()) ){
            sb.append(" AND (SFE_PRIORITY.PRIORITY = :priority) \n ");
        }
        if(!isNullorEmpty(req.getRStatus())){
            sb.append("AND G_WORK_ORDERS.R_STATUS = :rStatus \n ");
        }
        if (!isNullorEmpty( req.getWorkOrder() ) ) {
            sb.append("AND G_WORK_ORDERS.WORK_ORDER ");
            sb.append( ( (req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :workOrder \n ");
        }
        if ( !(isNull(req.getPartStdCost()))) {
            sb.append("AND G_WORK_ORDERS.PART_STD_COST = :partStdCost \n ");
        }
        if ( !isNullorEmpty( req.getPartNumber() ) ) {
            sb.append("AND G_WORK_ORDERS.PART_NUMBER ");
            sb.append( (( req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :partNumber \n ");
        }
        if ( !isNullorEmpty( req.getPartRevision() ) ) {
            sb.append("AND G_WORK_ORDERS.PART_REVISION ");
            sb.append( (( req.getPartRevision().contains("%") || req.getPartRevision().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :partRevision \n ");
        } // These params for report
        if ( !isNullorEmpty( req.getProject() ) ) {
            sb.append("AND G_WORK_ORDERS.PROJECT ");
            sb.append( (( req.getProject().contains("%") || req.getProject().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :project \n ");
        }
        if ( !isNullorEmpty( req.getWoRoutingTemplate() ) ) {
            sb.append("AND G_WORK_ORDERS.WO_ROUTING_TEMPLATE ");
            sb.append( (( req.getWoRoutingTemplate().contains("%") || req.getWoRoutingTemplate().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :woRoutingTemplate \n ");
        }
        if ( req.getWoRoutingTemplateRev() != null ) {
            sb.append("AND G_WORK_ORDERS.WO_ROUTING_TEMPLATE_REV = :woRoutingTemplateRev ");
        }
        if ( !isNullorEmpty( req.getTemplateRouteCodeUsed() ) ) {
            sb.append("AND G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED ");
            sb.append( (( req.getTemplateRouteCodeUsed().contains("%") || req.getTemplateRouteCodeUsed().contains("_")) && !ignorWildCard ) ? "LIKE" :
                    "=" );
            sb.append(" :templateRouteCodeUsed \n ");
        }

        if (0L != req.getPlanNumber()) {
            sb.append("AND G_WORK_ORDERS.PLAN_NUMBER = :planNumber \n");
        }

        if (0L != req.getPlanRevision()) {
            sb.append("AND G_WORK_ORDERS.PLAN_REVISION = :planRevision \n ");
        }


        if (Strings.isNotBlank(req.getAlternate())) {
            sb.append("AND G_WORK_ORDERS.ALTERNATE = :alternate \n ");
        }
        if ( !isNullorEmpty( req.getWorkOrderType() ) ) {
            sb.append("AND G_WORK_ORDERS.WORK_ORDER_TYPE ");
            sb.append( (( req.getWorkOrderType().contains("%") || req.getWorkOrderType().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :workOrderType \n ");
        }
        if ( !isNullorEmpty( req.getMrpRouteRev()) ) {
            sb.append("AND G_WORK_ORDERS.MRP_ROUTE_REV ");
            sb.append( (( req.getMrpRouteRev().contains("%") || req.getMrpRouteRev().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :mrpRouteRev \n ");
        }
        if ( !isNullorEmpty( req.getAcctClassCode()) ) {
            sb.append("AND G_WORK_ORDERS.ACCT_CLASS_CODE ");
            sb.append( (( req.getAcctClassCode().contains("%") || req.getAcctClassCode().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :acctClassCode \n ");
        }
        if ( !isNullorEmpty( req.getFracasIdentifier()) ) {
            sb.append("AND G_WORK_ORDERS.FRACAS_IDENTIFIER ");
            sb.append( (( req.getFracasIdentifier().contains("%") || req.getFracasIdentifier().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :fracasIdentifier \n ");
        }
        if ( !isNullorEmpty( req.getContract()) ) {
            sb.append("AND G_WORK_ORDERS.CONTRACT ");
            sb.append( (( req.getContract().contains("%") || req.getContract().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :contract \n ");
        }
        if ( !isNullorEmpty( req.getPlanner()) ) {
            sb.append("AND G_WORK_ORDERS.PLANNER ");
            sb.append( (( req.getPlanner().contains("%") || req.getPlanner().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :planner \n ");
        }
        if ( !isNullorEmpty( req.getWarehouse()) ) {
            sb.append("AND G_WORK_ORDERS.WAREHOUSE ");
            sb.append( (( req.getWarehouse().contains("%") || req.getWarehouse().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :warehouse \n ");
        }
        if ( !isNullorEmpty( req.getSubjobNum()) ) {
            sb.append("AND G_WORK_ORDERS.SUBJOB_NUM ");
            sb.append( (( req.getSubjobNum().contains("%") || req.getSubjobNum().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :subjobNum \n ");
        }
        if ( !isNullorEmpty( req.getProductSubgroup()) ) {
            sb.append("AND G_WORK_ORDERS.PRODUCT_SUBGROUP ");
            sb.append( (( req.getProductSubgroup().contains("%") || req.getProductSubgroup().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :productSubgroup \n ");
        }
        if ( !isNullorEmpty( req.getWorkSupervisor()) ) {
            sb.append("AND G_WORK_ORDERS.WORK_SUPERVISOR ");
            sb.append( (( req.getWorkSupervisor().contains("%") || req.getWorkSupervisor().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :workSupervisor \n ");
        }
        if ( !isNullorEmpty( req.getSnPattern()) ) {
            sb.append("AND G_WORK_ORDERS.SN_PATTERN ");
            sb.append( (( req.getSnPattern().contains("%") || req.getSnPattern().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :snPattern \n ");
        }
        if ( !isNullorEmpty( req.getRouteType()) ) {
            sb.append("AND G_WORK_ORDERS.ROUTE_TYPE ");
            sb.append( (( req.getRouteType().contains("%") || req.getRouteType().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :routeType \n ");
        }
        if ( req.getWoOffset() != null ) {
            sb.append("AND G_WORK_ORDERS.WO_OFFSET = :woOffset ");
        }
        if ( !isNullorEmpty( req.getBomConfigId()) ) {
            sb.append("AND G_WORK_ORDERS.BOM_CONFIG_ID ");
            sb.append( (( req.getBomConfigId().contains("%") || req.getBomConfigId().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :bomConfigId \n ");
        }
        if ( req.getTotalIncurredCost() != null ) {
            sb.append("AND G_WORK_ORDERS.TOTAL_INCURRED_COST = :totalIncurredCost ");
        }
        if ( req.getOrderQty()!= null ) {
            sb.append("AND G_WORK_ORDERS.ORDER_QTY = :orderQty ");
        }
        if ( !isNullorEmpty( req.getRoutingFromHost()) ) {
            if("T".equals(req.getRoutingFromHost())) {
                sb.append("AND G_WORK_ORDERS.ROUTING_FROM_HOST = :routingFromHost ");
            } else if("F".equals(req.getRoutingFromHost())){
                sb.append("AND G_WORK_ORDERS.ROUTING_FROM_HOST = :routingFromHost ");
            }
        }
        if ( !isNullorEmpty( req.getRouteReleased()) ) {
            if("T".equals(req.getRouteReleased())) {
                sb.append("AND G_WORK_ORDERS.ROUTE_RELEASED = :routeReleased ");
            } else if("F".equals(req.getRouteReleased())){
                sb.append("AND G_WORK_ORDERS.ROUTE_RELEASED = :routeReleased ");
            }
        }
        if ( req.getWoPriority() != null ) {
            sb.append("AND G_WORK_ORDERS.WO_PRIORITY = :woPriority ");
        }
        if (req.getSchCompleteDateFrom()!= null) {
            sb.append(" AND G_WORK_ORDERS.SCH_COMPLETE_DATE >= :schCompleteDateFrom \n");
        }
        if (req.getSchCompleteDateTo()!= null) {
            sb.append(" AND G_WORK_ORDERS.SCH_COMPLETE_DATE <= :schCompleteDateTo \n");
        }
        if (req.getAdddateFrom()!= null) {
            sb.append(" AND G_WORK_ORDERS.ADDDATE >= :adddateFrom \n");
        }
        if (req.getAdddateTo()!= null) {
            sb.append(" AND G_WORK_ORDERS.ADDDATE <= :adddateTo \n");
        }
        if (req.getDateReleasedFrom()!= null) {
            sb.append(" AND G_WORK_ORDERS.JOBDATE >= :dateReleasedFrom \n");
        }
        if (req.getDateReleasedTo()!= null) {
            sb.append(" AND G_WORK_ORDERS.JOBDATE <= :dateReleasedTo \n");
        }
        if(!isNullorEmpty(req.getTaskName())) {
            if(req.getTaskName().contains("%")){
                sb.append(" AND G_PROJECT_TASK.TASK_NAME LIKE :taskName \n");
            } else {
                sb.append(" AND G_PROJECT_TASK.TASK_NAME = :taskName \n");
            }
        }
        if(!isNullorEmpty(req.getPlanningGroup())) {
            if(req.getPlanningGroup().contains("%")){
                sb.append(" AND G_WORK_ORDERS.PLANNING_GROUP LIKE :planningGroup \n");
            } else {
                sb.append(" AND G_WORK_ORDERS.PLANNING_GROUP = :planningGroup \n");
            }
        }
        if(!isNullorEmpty(req.getLotCode())) {
            if(req.getLotCode().contains("%")) {
                sb.append(" AND G_WORK_ORDERS.LOT_CODE LIKE :lotCode \n");
            } else {
                sb.append(" AND G_WORK_ORDERS.LOT_CODE = :lotCode \n");
            }
        }

        if(!isNullorEmpty(req.getProjectPriorityRating())) {
            if(req.getProjectPriorityRating().contains("%")) {
                sb.append(" AND G_PROJECT.PRIORITY_RATING Like :projectPriorityRating ");
            } else {
                sb.append(" AND G_PROJECT.PRIORITY_RATING = :projectPriorityRating ");
            }
        }

        if(req.getPrioritySequence() != null && req.getPrioritySequence() != 0L) {
            sb.append(" AND SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE = :prioritySequence ");
        }

        if(req.getHostWorkOrderPriority() != null) {
            sb.append(" AND G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY = :hostWorkOrderPriority ");
        }

        if (!isNullorEmpty( req.getDefaultBuildTo())) {
            sb.append("AND G_WORK_ORDERS.BLD_INVT_ABBRV ");
            sb.append( ( (req.getDefaultBuildTo().contains("%") || req.getDefaultBuildTo().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :defaultBuildTo \n ");
        }

        if (!isNullorEmpty( req.getSubassembly())) {
            sb.append("AND G_WORK_ORDERS.SASY_INVT_ABBRV ");
            sb.append( ( (req.getSubassembly().contains("%") || req.getSubassembly().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :subassembly \n ");
        }

        if (!isNullorEmpty( req.getRawMaterial())) {
            sb.append("AND G_WORK_ORDERS.RM_INVT_ABBRV ");
            sb.append( ( (req.getRawMaterial().contains("%") || req.getRawMaterial().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :rawMaterial \n ");
        }

        if (!isNullorEmpty( req.getCommonStock())) {
            sb.append("AND G_WORK_ORDERS.CS_INVT_ABBRV ");
            sb.append( ( (req.getCommonStock().contains("%") || req.getCommonStock().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :commonStock \n ");
        }

        if (!isNullorEmpty( req.getProjAbbrev())) {
            sb.append("AND G_WORK_ORDERS.BLD_PROJ_ABBRV ");
            sb.append( ( (req.getProjAbbrev().contains("%") || req.getProjAbbrev().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :projAbbrev \n ");
        }

        if ( !isNullorEmpty( req.getGroupNumber() ) ) {
            sb.append("AND SFE_WORK_ORDER_GROUPS.GROUP_NUMBER ");
            sb.append( (( !ignorWildCard && req.getGroupNumber().contains("%") || req.getGroupNumber().contains("_")) ) ? "LIKE" : "=" );
            sb.append(" :groupNumber \n ");
        }

        if (!isNullorEmpty(req.getChangeEventParent())) {
            if ("T".equals(req.getChangeEventParent())) {
                sb.append("AND (G_WORK_ORDERS.WORK_ORDER IN (SELECT x.CHANGE_EVENT_PARENT_WORK_ORDER FROM G_WORK_ORDERS x WHERE x.CHANGE_EVENT_PARENT_WORK_ORDER IS NOT NULL AND x.BUSINESS_UNIT IN (:businessUnitList)) \n");
                sb.append("OR G_WORK_ORDERS.WORK_ORDER IN (SELECT y.WORK_ORDER FROM G_WORK_ORDERS y WHERE y.CHANGE_EVENT_PARENT_WORK_ORDER IS NOT NULL AND y.BUSINESS_UNIT IN (:businessUnitList) ))");
            } else {
                sb.append("AND G_WORK_ORDERS.CHANGE_EVENT_PARENT_WORK_ORDER IS NULL \n");
                sb.append("AND G_WORK_ORDERS.WORK_ORDER NOT IN (SELECT x.CHANGE_EVENT_PARENT_WORK_ORDER FROM G_WORK_ORDERS x WHERE x.CHANGE_EVENT_PARENT_WORK_ORDER IS NOT NULL AND x.BUSINESS_UNIT IN (:businessUnitList)) \n");
            }
        }

        if ( !isNullorEmpty( req.getCustomerId() ) ) {
            sb.append(" AND G_WORK_ORDERS.CUSTOMER_ID ");
            sb.append( (( req.getCustomerId().contains("%") || req.getCustomerId().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :customerId \n ");
        }

        if ( !isNullorEmpty( req.getProductGroup() ) ) {
            sb.append(" AND G_WORK_ORDERS.PRODUCT_GROUP ");
            sb.append( (( req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :productGroup \n ");
        }

        if ( !isNullorEmpty( req.getRepairNumber() ) ) {
            sb.append(" AND G_WORK_ORDERS.REPAIR_NUMBER ");
            sb.append( (( req.getRepairNumber().contains("%") || req.getRepairNumber().contains("_")) && !ignorWildCard ) ? "LIKE" : "=" );
            sb.append(" :repairNumber \n ");
        }

        if(req.getActualCost() != null) {
            sb.append(" AND G_WORK_ORDERS.ACTUAL_COST = :actualCost ");
        }

        if ( req.getTemplateRouteRevUsed() != null ) {
            sb.append(" AND G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED = :templateRouteRevUsed ");
        }

        if( req.getTemplateRouteNumberUsed() > 0) {
            sb.append(" AND G_WORK_ORDERS.TEMPLATE_ROUTE_NUMBER_USED = :templateRouteNumberUsed ");
        }

        if(!isNullorEmpty( req.getWorkCenter()) ){
            sb.append(" AND (SN_TRANS_CURR.WORK_CENTER = :workCenter) \n ");
        }
        if(!isNullorEmpty(filterString)) {
            sb.append(" AND ").append(filterString);
        }

        sb.append(projectAccessCondition);
        sb.append("\n");
        sb.append(")");

        // Add the main query with pagination
        sb.append(" SELECT FinalResults.*, COUNT(*) OVER() as TOTAL_COUNT FROM FinalResults ");

        // Add sorting logic
        logger.debug("SORT DEBUG: sortOptions.size() = " + sortOptions.size());
        
        if (!sortOptions.isEmpty()) {
            sb.append(" ORDER BY ");
            for (int i = 0; i < sortOptions.size(); i++) {
                logger.debug("SORT DEBUG: Loop iteration " + i + " of " + sortOptions.size());
                if (i > 0) {
                    sb.append(", ");
                }
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String,String> mappedColumn = WorkOrderListColumns.getMappedColumn(sortSelector);
                String selectoString = mappedColumn != null ?
                    mappedColumn.get("columnName1") :
                    sortSelector.toUpperCase();
                // Bug 2441819: Apply case-insensitive sorting for string columns when dataType is available
                if (mappedColumn != null && "string".equals(mappedColumn.get("dataType"))) {
                    selectoString = "UPPER(COALESCE(" + selectoString + ", ''))";
                }
                sb.append(selectoString).append(" ").append(sortOrder);
                
                // Add Oracle-specific NULL handling to match SQL Server behavior
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    if ("ASC".equalsIgnoreCase(sortOrder)) {
                        sb.append(" NULLS FIRST");  // Blanks first in ascending
                    } else {
                        sb.append(" NULLS LAST");   // Blanks last in descending  
                    }
                }
            }
        } else {
            sb.append(" ORDER BY G_WORK_ORDERS_PK DESC ");
        }

            sb.append(" OFFSET :skipRows ROWS ");
            if(takeRows > 0) {
                sb.append(" FETCH NEXT :takeRows ROWS ONLY ");
            }
        

        logger.debug(sb.toString());
        NativeQuery query = session.createNativeQuery(sb.toString());

        // Set parameters
        query.setParameterList("businessUnitList", buList);

        if(req.getWorkOrderStatus() != null && req.getWorkOrderStatus().size() > 0){
            query.setParameterList("workOrderStatus", req.getWorkOrderStatus());
        }
        if(!isNullorEmpty(req.getRStatus())){
            query.setParameter("rStatus", req.getRStatus());
        }
        if (!isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());
        }
        if (!isNullorEmpty(req.getWorkOrderType())) {
            query.setParameter("workOrderType", req.getWorkOrderType());
        }
        if (!isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        if (!isNullorEmpty(req.getPartRevision())) {
            query.setParameter("partRevision", req.getPartRevision());
        }
        if (!isNull(req.getPartStdCost())) {
            query.setParameter("partStdCost", req.getPartStdCost());
        } // These params for report
        if (!isNullorEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());
        }
        if (!isNullorEmpty(req.getWoRoutingTemplate())) {
            query.setParameter("woRoutingTemplate", req.getWoRoutingTemplate());
        }
        if (!isNull(req.getSchCompleteDateFrom())) {
            query.setParameter("schCompleteDateFrom", req.getSchCompleteDateFrom());
        }

        if (!isNull(req.getSchCompleteDateTo())) {
            query.setParameter("schCompleteDateTo", req.getSchCompleteDateTo());
        }

        if (0L != req.getPlanNumber()) {
            query.setParameter("planNumber", req.getPlanNumber());
        }

        if (0L != req.getPlanRevision()) {
            query.setParameter("planRevision", req.getPlanRevision());
        }

        if (Strings.isNotBlank(req.getAlternate())) {
            query.setParameter("alternate", req.getAlternate());
        }
        if (!isNull(req.getSchCompleteDateTo())) {
            query.setParameter("schCompleteDateTo", dateUtils.addDay(req.getSchCompleteDateTo(), 1));
        }
        if (!isNull(req.getAdddateFrom())) {
            query.setParameter("adddateFrom", req.getAdddateFrom());
        }
        if (!isNull(req.getAdddateTo())) {
            query.setParameter("adddateTo", dateUtils.addDay(req.getAdddateTo(), 1));
        }
        if (!isNull(req.getDateReleasedFrom())) {
            query.setParameter("dateReleasedFrom", req.getDateReleasedFrom());
        }
        if (!isNull(req.getDateReleasedTo())) {
            query.setParameter("dateReleasedTo", dateUtils.addDay(req.getDateReleasedTo(), 1));
        }
        if ( !isNullorEmpty( req.getWoRoutingTemplate() ) ) {
            query.setParameter("woRoutingTemplate", req.getWoRoutingTemplate());
        }
        if ( req.getWoRoutingTemplateRev() != null ) {
            query.setParameter("woRoutingTemplateRev", req.getWoRoutingTemplateRev());
        }
        if ( !isNullorEmpty( req.getTemplateRouteCodeUsed() ) ) {
            query.setParameter("templateRouteCodeUsed", req.getTemplateRouteCodeUsed());
        }
        if ( !isNullorEmpty( req.getMrpRouteRev()) ) {
            query.setParameter("mrpRouteRev", req.getMrpRouteRev());
        }
        if ( !isNullorEmpty( req.getAcctClassCode()) ) {
            query.setParameter("acctClassCode", req.getAcctClassCode());
        }
        if ( !isNullorEmpty( req.getFracasIdentifier()) ) {
            query.setParameter("fracasIdentifier", req.getFracasIdentifier());
        }
        if ( !isNullorEmpty( req.getContract()) ) {
            query.setParameter("contract", req.getContract());
        }
        if ( !isNullorEmpty( req.getPlanner()) ) {
            query.setParameter("planner", req.getPlanner());
        }
        if ( !isNullorEmpty( req.getWarehouse()) ) {
            query.setParameter("warehouse", req.getWarehouse());
        }
        if ( !isNullorEmpty( req.getSubjobNum()) ) {
            query.setParameter("subjobNum", req.getSubjobNum());
        }
        if ( !isNullorEmpty( req.getProductSubgroup()) ) {
            query.setParameter("productSubgroup", req.getProductSubgroup());
        }
        if ( !isNullorEmpty( req.getWorkSupervisor()) ) {
            query.setParameter("workSupervisor", req.getWorkSupervisor());
        }
        if ( !isNullorEmpty( req.getSnPattern()) ) {
            query.setParameter("snPattern", req.getSnPattern());
        }
        if ( req.getWoOffset() != null ) {
            query.setParameter("woOffset", req.getWoOffset());
        }
        if ( !isNullorEmpty( req.getBomConfigId()) ) {
            query.setParameter("bomConfigId", req.getBomConfigId());
        }
        if ( req.getTotalIncurredCost() != null ) {
            query.setParameter("totalIncurredCost", req.getTotalIncurredCost());
        }
        if ( req.getOrderQty()!= null ) {
            query.setParameter("orderQty", req.getOrderQty());
        }
        if ( !isNullorEmpty( req.getRoutingFromHost())&& ("T".equals(req.getRoutingFromHost()) || "F".equals(req.getRoutingFromHost()))) {
            query.setParameter("routingFromHost", req.getRoutingFromHost());
        }
        if ( !isNullorEmpty( req.getRouteReleased()) && ("T".equals(req.getRouteReleased()) || "F".equals(req.getRouteReleased()))) {
            query.setParameter("routeReleased", req.getRouteReleased());
        }
        if ( req.getWoPriority() != null ) {
            query.setParameter("woPriority", req.getWoPriority());
        }
        if ( !isNullorEmpty( req.getRouteType()) ) {
            query.setParameter("routeType", req.getRouteType());
        }
        if(!isNullorEmpty(req.getSerialNmber())) {
            query.setParameter("serialNumber", req.getSerialNmber());
        }
        if(!isNullorEmpty(req.getPriority())) {
            query.setParameter("priority", req.getPriority());
        }
        if(!isNullorEmpty(req.getTaskName())) {
            query.setParameter("taskName", req.getTaskName());
        }
        if(!isNullorEmpty(req.getPlanningGroup())) {
            query.setParameter("planningGroup", req.getPlanningGroup());
        }
        if(!isNullorEmpty(req.getLotCode())) {
            query.setParameter("lotCode", req.getLotCode());
        }

        if(!isNullorEmpty(req.getProjectPriorityRating())) {
            query.setParameter("projectPriorityRating", req.getProjectPriorityRating());
        }

        if(req.getPrioritySequence() != null && req.getPrioritySequence() != 0L) {
            query.setParameter("prioritySequence", req.getPrioritySequence());
        }

        if(req.getHostWorkOrderPriority() != null) {
            query.setParameter("hostWorkOrderPriority", req.getHostWorkOrderPriority());
        }

        if(req.isIsFromDashboard()) {
            query.setParameter("businessUnit", req.getBusinessUnit());
            query.setParameterList("approvalGroup", approvalGroup);
        }

        if(!isNullorEmpty(req.getGroupNumber())) {
            query.setParameter("groupNumber", req.getGroupNumber());
        }

        if(!isNullorEmpty(req.getDefaultBuildTo())) {
            query.setParameter("defaultBuildTo", req.getDefaultBuildTo());
        }

        if(!isNullorEmpty(req.getSubassembly())) {
            query.setParameter("subassembly", req.getSubassembly());
        }

        if(!isNullorEmpty(req.getRawMaterial())) {
            query.setParameter("rawMaterial", req.getRawMaterial());
        }

        if(!isNullorEmpty(req.getCommonStock())) {
            query.setParameter("commonStock", req.getCommonStock());
        }

        if(!isNullorEmpty(req.getProjAbbrev())) {
            query.setParameter("projAbbrev", req.getProjAbbrev());
        }

        if(!isNullorEmpty(req.getCustomerId())){
            query.setParameter("customerId", req.getCustomerId());
        }

        if(!isNullorEmpty(req.getProductGroup())){
            query.setParameter("productGroup", req.getProductGroup());
        }

        if(!isNullorEmpty(req.getRepairNumber())){
            query.setParameter("repairNumber", req.getRepairNumber());
        }

        if(req.getActualCost() != null){
            query.setParameter("actualCost", req.getActualCost());
        }

        if(req.getTemplateRouteRevUsed() != null) {
            query.setParameter("templateRouteRevUsed", req.getTemplateRouteRevUsed());
        }

        if(req.getTemplateRouteNumberUsed() > 0) {
            query.setParameter("templateRouteNumberUsed", req.getTemplateRouteNumberUsed());
        }

        if (!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }

            query.setParameter("skipRows", skipRows);
            if(takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        

        List<Object[]> queryResponseList = query.list();
        List<WorkOrderQueryResult> response = new ArrayList<>();
        Map<Long, List<WorkOrderQueryResult>> resultMap = new HashMap<>();

        for (Object[] element : queryResponseList) {
            WorkOrderQueryResult record = new WorkOrderQueryResult();
            record.setWorkOrder((String) element[0]);
            record.setPartNumber((String) element[1]);
            record.setSubjobNum((String) element[2]);
            record.setAdddate((element[3] != null) ? (Date) element[3] : null);
            record.setJobdate((element[4] != null) ? (Date) element[4] : null);
            record.setProject((String) element[5]);
            record.setOrderQty((element[6] != null) ? new BigDecimal(((Number)element[6]).toString()) : BigDecimal.ZERO);
            record.setPartRevision((String) element[7]);
            record.setPlanner((String) element[8]);
            record.setRStatus((String) element[9]);
            record.setSchCompleteDate((element[10] != null) ? (Date) element[10] : null);
            record.setTemplateRouteCodeUsed((String) element[11]);
            record.setTemplateRouteRevUsed((element[12] != null) ? ((BigDecimal) element[12]).longValue() : 0);
            record.setCustomerId((String) element[13]);
            record.setWoPriority((element[14] != null) ? ((BigDecimal) element[14]).longValue() : 0);
            record.setWoOffset(((BigDecimal) element[15]));
            record.setSnPattern((String) element[16]);
            record.setBusinessUnit((String) element[17]);
            record.setPartStdCost(((BigDecimal) element[18]));
            record.setWorkOrderType((String) element[19]);
            record.setConfigEffDate((element[20] != null) ? (Date) element[20] : null);
            record.setBomConfigId((String) element[21]);
            record.setProductGroup((String) element[22]);
            record.setProductSubgroup((String) element[23]);
            record.setFracasIdentifier((String) element[24]);
            record.setActualCost(((BigDecimal) element[25]));
            record.setWorkSupervisor((String) element[26]);
            record.setMrpRouteRev((String) element[27]);
            record.setWoRoutingTemplate((String) element[28]);
            record.setWoRoutingTemplateRev((element[29] != null) ? ((BigDecimal) element[29]).longValue() : 0);
            record.setWhoModifiedRouting((String) element[30]);
            record.setDateModifiedRouting((element[31] != null) ? (Date) element[31] : null);
            record.setRouteRev((element[32] != null) ? ((BigDecimal) element[32]).longValue() : 0);
            record.setRoutingFromHost((String) element[33]);
            record.setAcctClassCode((String) element[34]);
            record.setTotalIncurredCost(((BigDecimal) element[35]));
            record.setRepairNumber((String) element[36]);
            record.setHostMrpType((String) element[37]);
            record.setHostOrganization((String) element[38]);
            record.setHostLastImportDate((element[39] != null) ? (Date) element[39] : null);
            record.setWorkOrderNoteMtsn((element[40] != null) ? ((BigDecimal) element[40]).longValue() : 0);
            record.setAttachmentGrp((element[41] != null) ? ((BigDecimal) element[41]).longValue() : 0);
            record.setWorkOrderStatus((String) element[42]);
            record.setRouteType((String) element[43]);
            record.setRouteReleased((String) element[44]);
            record.setTemplateRouteNumberUsed((element[45] != null) ? ((BigDecimal) element[45]).longValue() : 0);
            record.setContract((String) element[46]);
            record.setFactoryCode((String) element[47]);
            record.setTemplateRoutingSeqIdUsed((element[48] != null) ? ((BigDecimal) element[48]).longValue() : 0);
            record.setWarehouse((String) element[49]);
            record.setProprietary((String) element[50]);
            record.setCountryCode((String) element[51]);
            record.setPartDesc((String) element[52]);
            record.setPriority((String) element[53]);
            record.setGWorkOrdersPk((element[54] != null) ? ((BigDecimal) element[54]).longValue() : 0);
            record.setPlanNumber(element[55] == null ? null : ((Number) element[55]).longValue());
            record.setPlanRevision(element[56] == null ? null : ((Number) element[56]).longValue());
            record.setAlternate((String)element[57]);
            record.setManufacturingPlanRequired((String)element[58]);
            record.setPlanApprovalStatus((String)element[59]);
            record.setPartCriticalityCode((String) element[60]);
            record.setPlanningApprovalType((String) element[61]);
            record.setWoPlanningApprovalType((String) element[62]);
            record.setTaskName((String) element[63]);
            record.setPlanningGroup((String) element[64]);
            record.setWorkOrderRevision((element[65] != null) ? ((BigDecimal) element[65]).longValue() : 0L);
            record.setChangeEventNum((element[66] != null) ? ((BigDecimal) element[66]).longValue() : 0L);
            record.setLotCode((String) element[67]);
            record.setProjectPriorityRating((String) element[68]);
            record.setPrioritySequence((element[69] != null) ? ((BigDecimal) element[69]).longValue() : 0L);
            record.setHostWorkOrderPriority((element[70] != null) ? ((BigDecimal) element[70]).longValue() : null);
            record.setChangeEventParentWorkOrder((String) element[71]);
            record.setHoldStepOrder((element[72] != null) ? ((BigDecimal) element[72]).longValue() : null);
            record.setHoldStepOrderSub((element[73] != null) ? ((BigDecimal) element[73]).longValue() : null);
            record.setBldInvtAbbrv((String) element[74]);
            record.setSasyInvtAbbrv((String) element[75]);
            record.setRmInvtAbbrv((String) element[76]);
            record.setCsInvtAbbrv((String) element[77]);
            record.setBldProjAbbvr((String) element[78]);
            record.setApprovalMtsn((element[79] != null) ? ((BigDecimal) element[79]).longValue() : null);
            record.setAttachGrpAppr((element[80] != null) ? ((BigDecimal) element[80]).longValue() : null);
            record.setRouteNumber((element[81] != null) ? ((BigDecimal) element[81]).longValue() : 0);
            record.setTraceByInventoryItemNumber((String) element[82]);
            record.setChangeCommentsMtsn((element[83] != null) ? ((BigDecimal) element[83]).longValue() : null);
            record.setAttachGrpChangeComments((element[84] != null) ? ((BigDecimal) element[84]).longValue() : null);

            totalCount = ((Number) element[element.length-1]).longValue();
            response.add(record);
        }

        resultMap.put(totalCount, response);
        return resultMap;
    }

    private boolean isComparisonOperator(String operator) {
        return operator.equals("=") ||
                operator.equals("<>") ||
                operator.equals(">") ||
                operator.equals("<") ||
                operator.equals(">=") ||
                operator.equals("<=") ||
                operator.equals("contains") ||
                operator.equals("notcontains") ||
                operator.equals("startswith") ||
                operator.equals("endswith");
    }


    public void getQueryForSerialAssign(WorkOrderQueryRequestDTO req, StringBuilder sb, boolean ignoreWildCard) {
        String tableName = "G_SERIAL_ASSIGN_AUDIT";
        if(isNullorEmpty(req.getSerialNmber())) {
            return;
        }
        else if(isNullorEmpty(req.getCurrentSNAssignment()) || "T".equals(req.getCurrentSNAssignment())) {
            tableName = "G_SERIAL_ASSIGN";
        }

        sb.append(" INNER JOIN ").append(tableName).append(" GSN ON (G_WORK_ORDERS.WORK_ORDER = GSN.WORK_ORDER) \n ");
        sb.append("      AND GSN.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("      AND GSN.SERIALNUM \n ");
        sb.append( ( (req.getSerialNmber().contains("%") || req.getSerialNmber().contains("_")) && !ignoreWildCard ) ? "LIKE" : "=" );
        sb.append(" :serialNumber \n ");
    }
    
    public List<WorkOrderManufacturingDTO> getWorkOrderManufacturing(String partNumber, String partRevision, String alternate, String mrpRouteRev, long routeNumber, List<String> businessUnits) {
        StringBuilder sb = new StringBuilder(2048);
        Session session = sessionFactory.getCurrentSession();
        sb.append("SELECT  ");
        GSetup gSetup = gSetupDao.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
        if(gSetup.getMaxRecordCount() > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sb.append("TOP(:maxRecordCount) ");
        }
        sb.append("G_MANUFACTURING_PLAN.PLAN_NUMBER, \n ");
        sb.append("G_MANUFACTURING_PLAN.PLAN_REVISION, \n ");
        sb.append("G_MANUFACTURING_PLAN.ALTERNATE, \n ");
        sb.append("G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS, \n ");
        sb.append("G_MANUFACTURING_PLAN.PRIOR_PLAN_ON_HOLD, \n ");
        sb.append("G_MANUFACTURING_PLAN.MRP_ROUTE_REV \n ");
        sb.append("FROM G_MANUFACTURING_PLAN \n ");
        sb.append("WHERE G_MANUFACTURING_PLAN.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("      AND G_MANUFACTURING_PLAN.PART_NUMBER = :partNumber \n");
        sb.append("      AND G_MANUFACTURING_PLAN.R_STATUS = :rStatus \n");
        
        if (!isNullorEmpty(partRevision)) {
            sb.append("      AND G_MANUFACTURING_PLAN.PART_REVISION = :partRevision \n");
        }
        if (routeNumber > 0) {
            sb.append("      AND G_MANUFACTURING_PLAN.ROUTE_NUMBER = :routeNumber \n");
        } 
        if (Strings.isNotBlank(alternate)) {
            sb.append("      AND G_MANUFACTURING_PLAN.ALTERNATE = :alternate \n");
        } else {
            sb.append("        AND G_MANUFACTURING_PLAN.ALTERNATE IS NULL ");
        }
        
        if (Strings.isNotBlank(mrpRouteRev)) {
            sb.append("      AND G_MANUFACTURING_PLAN.MRP_ROUTE_REV = :mrpRouteRev \n");
        } else {
            sb.append("        AND G_MANUFACTURING_PLAN.MRP_ROUTE_REV IS NULL ");
        }

        if(gSetup.getMaxRecordCount() > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sb.append("AND ROWNUM <= :maxRecordCount \n ");
        }
        sb.append("ORDER BY G_MANUFACTURING_PLAN.PLAN_REVISION DESC \n");
        
        logger.debug( sb.toString() );

        NativeQuery query = session.createNativeQuery(sb.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", businessUnits);
        if(gSetup.getMaxRecordCount() > 0 ) {
            query.setParameter("maxRecordCount", gSetup.getMaxRecordCount());
        }
        query.setParameter("rStatus", "A");
        //query.setParameter("businessUnit", req.getBusinessUnit());
        if (!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }

        if (!isNullorEmpty(partRevision)) {
            query.setParameter("partRevision", partRevision);
        }

        if (Strings.isNotBlank(alternate)) {
            query.setParameter("alternate", alternate);
        }

        if (Strings.isNotBlank(mrpRouteRev)) {
            query.setParameter("mrpRouteRev", mrpRouteRev);
        }
        
        if(routeNumber > 0) {
            query.setParameter("routeNumber", routeNumber);
        }

        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<WorkOrderManufacturingDTO> response = new ArrayList<>();
        for (Object[] element : queryResponseList) {
            WorkOrderManufacturingDTO record = new WorkOrderManufacturingDTO();
            record.setPlanNumber((element[0] != null) ? ((BigDecimal) element[0]).longValue() : 0);
            record.setPlanRevision((element[1] != null) ? ((BigDecimal) element[1]).longValue() : 0);
            record.setAlternate((String) element[2]);
            record.setPlanApprovalStatus((String) element[3]);
            record.setPriorPlanOnHold((String) element[4]);
            record.setMrpRouteRev((String) element[5]);
            record.setMessage(null);

            response.add(record);

        }
        return response;
    }

    public void updateWorkOrderMtsn(String workOrder, Long workOrderMtsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("UPDATE G_WORK_ORDERS \n"
                + " SET WORK_ORDER_NOTE_MTSN = :workOrderMtsn \n"
                + " WHERE WORK_ORDER = :workOrder AND BUSINESS_UNIT = :businessUnit");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrderMtsn", workOrderMtsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.executeUpdate();

    }

    public List<SnTransCurr> getsnTransCurr(String workOrder, String businessUnit) {

        StringBuilder sb = new StringBuilder(2048);

        sb.append("SELECT SN_TRANS_CURR.* ");
        sb.append("FROM SN_TRANS_CURR \n ");
        sb.append(" WHERE WORK_ORDER = :workOrder \n ");
        sb.append(" AND BUSINESS_UNIT = :businessUnit \n ");
        sb.append(" AND EXISTS \n ");
        sb.append(" (SELECT SERIALNUM \n ");
        sb.append("  FROM G_SERIAL_ASSIGN \n ");
        sb.append("  WHERE WORK_ORDER = :workOrder \n ");
        sb.append("  AND BUSINESS_UNIT = :businessUnit \n ");
        sb.append("  AND SERIALNUM = SN_TRANS_CURR.SERIALNUM) \n ");
        sb.append("  ORDER BY SERIALNUM \n ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(SnTransCurr.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        List<SnTransCurr> responseList = query.list();
        return responseList;
    }
    
    public List<GWorkOrdersPickList> getWoPickList(String workOrder, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GWorkOrdersPickList> gWoPickList = queryList(GWorkOrdersPickList.class, conditions);
        return gWoPickList;
    }
    
    public List<SnBomLower> getWoBOM(String workOrder, String partNumber, String businessUnit) {

        StringBuilder sb = new StringBuilder(2048);

        sb.append("SELECT SN_BOM_LOWER.* ");
        sb.append("FROM SN_BOM_LOWER \n ");
        sb.append(" WHERE     (BUSINESS_UNIT = :businessUnit) \n ");
        sb.append(" AND LL_ULSN IN \n ");
        sb.append(" (SELECT ULSN \n ");
        sb.append(" FROM SN_BOM_UPPER \n ");
        sb.append("   WHERE     (WORK_ORDER = :workOrder) \n ");
        sb.append("  AND (UL_PART_NUMBER = :partNumber) \n ");
        //sb.append("  AND (UL_PART_REV = 'A') \n ");
        sb.append("  AND (BUSINESS_UNIT = :businessUnit) \n ");
        sb.append("  AND (R_STATUS = 'A')) \n ");
        sb.append("  AND UL_REV IN \n ");
        sb.append("  (SELECT UL_REV \n ");
        sb.append("  FROM SN_BOM_UPPER \n ");
        sb.append("  WHERE     (WORK_ORDER = :workOrder) \n ");
        sb.append("  AND (UL_PART_NUMBER = :partNumber) \n ");
        //sb.append("  AND (UL_PART_REV = 'A') \n ");
        sb.append("  AND (BUSINESS_UNIT = :businessUnit) \n ");
        sb.append("  AND (R_STATUS = 'A')) \n ");
        sb.append("  ORDER BY LL_ORDER \n ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(SnBomLower.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("partNumber", partNumber);
        List<SnBomLower> responseList = query.list();
        return responseList;
    }
    
    
    public List<Object> getWoOpStepRel(String workOrder, String businessUnit, Long stepOrder, Long stepOrderSub) {

        StringBuilder sb = new StringBuilder(2048);
      
        sb.append("SELECT DISTINCT ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, G_WORK_ORDER_OPERATION_STEPS.STEP_SN, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.GROUP_ID, G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALT_OPERATION, G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT, G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, G_WORK_ORDER_OPERATION_STEPS.DEPT_CODE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_TYPE, G_WORK_ORDER_OPERATION_STEPS.PROCESS_CODE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.TOOL_NUM, G_WORK_ORDER_OPERATION_STEPS.PRIORITY_OVERRIDE_TYPE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.SKILL_LEVEL, G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC, G_WORK_ORDER_OPERATION_STEPS.R_STATUS, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP, G_WORK_ORDER_OPERATION_STEPS.DATE_MODIFIED_STEP, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_MRP_TYPE, G_WORK_ORDER_OPERATION_STEPS.HOST_ORGANIZATION, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_LAST_IMPORT_DATE, G_WORK_ORDER_OPERATION_STEPS.HOST_ITEMID, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, G_WORK_ORDER_OPERATION_STEPS.FROM_HOST, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_STEP, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_MTSN, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_ATTACHMENT_GRP, G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_INSPECTION, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_MANUFACTURING, G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_OSP, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_ACCEPTED, G_WORK_ORDER_OPERATION_STEPS.QTY_SCRAP, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_NCR, G_WORK_ORDER_OPERATION_STEPS.QTY_MFG, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK, G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER, G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_APPROVAL_STATUS, G_WORK_ORDER_OPERATION_STEPS.CHANGE_EVENT_NUM, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALTERNATE_GRP, \n");
        sb.append("G_OPERATION_HIST.OPERATION_DESC, G_OPERATION_HIST.PREVENT_IF_PRIOR_INCOMPLETE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATOR, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.TOTAL_RUN_HOURS, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.MFG_PCT_COMPLETE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_QTY, \n");
        sb.append("G_OPERATION_EXT.REQ_SFE_WITNESS, \n");
        sb.append("G_OPERATION_EXT.ALLOW_GROUP_OP_COMPLETION ");
        sb.append("FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append("LEFT JOIN G_WORK_ORDERS ");
        sb.append("ON G_WORK_ORDERS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n");
        sb.append("LEFT JOIN G_OPERATION_HIST ");
        sb.append("ON G_OPERATION_HIST.G_OPERATION_HIST_PK = G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK \n");
        sb.append(" LEFT JOIN G_OPERATION_EXT ON G_OPERATION_EXT.G_OPERATION_PK = G_OPERATION_HIST.G_OPERATION_PK \n ");
        sb.append(" AND G_OPERATION_EXT.BUSINESS_UNIT = G_OPERATION_HIST.BUSINESS_UNIT \n ");
        sb.append(" AND G_OPERATION_EXT.REVISION = G_OPERATION_HIST.REVISION \n ");
        sb.append("WHERE (G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = :workOrder) \n ");
        sb.append("AND (G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder) \n ");
        sb.append("AND (G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = :stepOrderSub) \n ");
        sb.append("AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit) \n ");
        sb.append("AND (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A') \n ");
        sb.append(" ORDER BY STEP_ORDER, STEP_ORDER_SUB, ROUTE_REV DESC ");

       String sql = sb.toString();

        logger.debug(sql);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);
        List<Object[]> queryResult = query.list();

        List<Object> resultList = new ArrayList<>();
        for (Object[] element : queryResult) {
            WoOpStepResultDTO record = new WoOpStepResultDTO(element, false);
            resultList.add(record);
        }
        return resultList;
    }
    
    public void deleteWoStepRelation(String workOrder, Long stepOrder, List<String> businessUnit){
        
        StringBuilder sb = new StringBuilder(2048);
        sb.append(" DELETE \n");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS \n ");
        sb.append(" WHERE WORK_ORDER = :workOrder \n ");
        sb.append(" AND BUSINESS_UNIT IN (:businessUnitList) \n ");
        
        String sql = sb.toString();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameterList("businessUnitList", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.executeUpdate();
    }
    
    public GWorkOrderType getWorkOrderType(String workOrderType,  List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrderType", workOrderType));
        return querySingle(GWorkOrderType.class, conditions);
    }

    public List<GWorkOrderType> getWorkOrderTypeList(String workOrderType,  List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrderType", workOrderType));
        List<GWorkOrderType> response =  queryList(GWorkOrderType.class, conditions);
        return response;
    }
        
    public void updateSaveWorkOrderType(GWorkOrderType workOrderType, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                workOrderType.setRStatus("A");
                session.save(workOrderType);
            }
            else{
                session.update(workOrderType);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public List<GWorkOrderType> getWorkOrderTypeList(String workOrderType, String workOrderTypeDesc, String autoAssignSerialNumbers, String suppressAutoCreateTc, String rStatus, String updateUidOnReassign, List<String> businessUnits){

        List<QueryCondition> conditions = new ArrayList<>();
        
        if(!isNullorEmpty(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        if(!isNullorEmpty(workOrderType)){
            if(workOrderType.contains("%") || workOrderType.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "workOrderType", workOrderType));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "workOrderType", workOrderType));
            }
        }
        if(!isNullorEmpty(workOrderTypeDesc)){
            if(workOrderTypeDesc.contains("%") || workOrderTypeDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "workOrderTypeDesc", workOrderTypeDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "workOrderTypeDesc", workOrderTypeDesc));
            }
        }
        if(!isNullorEmpty(autoAssignSerialNumbers)){
            conditions.add(new QueryCondition(ConditionType.EQ, "autoAssignSerialNumbers", autoAssignSerialNumbers));
        }
        if(!isNullorEmpty(suppressAutoCreateTc)){
            conditions.add(new QueryCondition(ConditionType.EQ, "suppressAutoCreateTc", suppressAutoCreateTc));
        }
        if(!isNullorEmpty(updateUidOnReassign)){
            conditions.add(new QueryCondition(ConditionType.EQ, "updateUidOnReassign", updateUidOnReassign));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "workOrderType"));
        List<GWorkOrderType> response = queryList(GWorkOrderType.class, conditions, orderConditions);
        return response;
    }
    
    public List<WorkOrderTravelerDetailReportDTO> getWorkOrderTravelerDetailRepor(String workOrder, String businessUnit,String serialNumber,String workCenter, long routeRev, List<String> buList) {
        StringBuilder sb = new StringBuilder(2048);

        sb.append("SELECT DISTINCT GWOPS.STEP_ORDER, GWOPS.STEP_ORDER_DESC, GWOPS.STEP_ORDER_SUB, GWOPS.OPERATION_CODE, GWOPS.OPERATION_STATUS, \n");
        sb.append("  GWOPS.WHO_MODIFIED_STEP, GP.OPERATION_DESC, GWOPS.CHANGE_EVENT_NUM, GWOPS.G_WORK_ORDER_OPER_STEPS_PK, G_WORK_ORDERS.ORDER_QTY, \n");
        sb.append("  GWOPS.STEP_SN \n");
        sb.append("FROM G_WORK_ORDER_OPERATION_STEPS GWOPS "+getNolockString());
        sb.append("LEFT JOIN G_OPERATION_HIST GP ON GP.G_OPERATION_HIST_PK = GWOPS.G_OPERATION_HIST_PK\n");
        sb.append("INNER JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = GWOPS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = GWOPS.BUSINESS_UNIT \n");
        sb.append("WHERE GWOPS.WORK_ORDER = :workOrder \n");
        sb.append("AND GWOPS.BUSINESS_UNIT = :businessUnit \n");
        sb.append("AND GWOPS.R_STATUS = 'A' \n");
        sb.append("AND GWOPS.STEP_SN IN ( SELECT MAX (STEP_SN) \n ");
        sb.append("    FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append("    WHERE     WORK_ORDER = :workOrder \n ");
        sb.append("    AND BUSINESS_UNIT = :businessUnit \n ");
        sb.append("    AND ROUTE_REV <= :routeRev \n ");
        sb.append("    GROUP BY GROUP_ID) \n ");

        if (!isNullorEmpty(workCenter)) {
            sb.append(" AND GWOPS.WORK_CENTER ");
            sb.append((workCenter.contains("%") || workCenter.contains("_")) ? "LIKE" : "=");
            sb.append(" :workCenter \n ");

        }
        sb.append(" ORDER BY GWOPS.STEP_ORDER, GWOPS.STEP_ORDER_SUB \n ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("routeRev", routeRev);
        if (!isNullorEmpty(workCenter)) {
           query.setParameter("workCenter", workCenter);
        }

        List<Object[]> resultList = query.list();
        List<WorkOrderTravelerDetailReportDTO> returnList = new ArrayList<>();
        for (Object[] element : resultList) {
            WorkOrderTravelerDetailReportDTO record = new WorkOrderTravelerDetailReportDTO(element);
            returnList.add(record);
        }
        return returnList;
    }
     
    public List<GWorkOrders> getGWorkOrderRepairNumList(String repairNumber, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "repairNumber", repairNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GWorkOrders> gWorkOrders = queryList(GWorkOrders.class, conditions);
        return gWorkOrders;
    }

    public List<WorkOrderTravelerTransactionSequencesDTO> getWOTTransactionSequencesDetailReport(String workOrder,
                                                                                                 String businessUnit,
                                                                                                 Long stepOrder,
                                                                                                 Long stepOrderSub,
                                                                                                 String serialNumber) {

        StringBuilder sb = new StringBuilder(2048);

        sb.append("SELECT SN_TRANS_HIST.SERIALNUM, SN_TRANS_HIST.STEP_ORDER, SN_TRANS_HIST.OPERATOR, \n");
        sb.append(" SN_TRANS_HIST.OPDATETIME AS OPDATE, SN_TRANS_HIST.LOT_CODE, \n");
        sb.append(" SN_TRANS_HIST.DATE_CODE_QUANTITY, SN_TRANS_HIST.DEFECTNUM, \n");
        sb.append(" NONCONFORM.NC_STATUS, NONCONFORM.NC_SUMMARY, NONCONFORM.NCNUMBER \n");
        sb.append("FROM SN_TRANS_HIST \n");
        sb.append("LEFT JOIN NONCONFORM ON (SN_TRANS_HIST.NCNUMBER = NONCONFORM.NCNUMBER) AND (SN_TRANS_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) \n");
        sb.append("WHERE SN_TRANS_HIST.R_STATUS = 'A' \n");
        sb.append("AND SN_TRANS_HIST.STEP_ORDER= :stepOrder \n");
        sb.append("AND SN_TRANS_HIST.STEP_ORDER_SUB= :stepOrderSub \n");
        sb.append("AND SN_TRANS_HIST.WORK_ORDER = :workOrder \n");
        sb.append("AND SN_TRANS_HIST.BUSINESS_UNIT = :businessUnit \n");
        sb.append("AND SN_TRANS_HIST.DATE_CODE_QUANTITY > 0 \n");

        if (!isNullorEmpty(serialNumber)) {
            sb.append("AND SN_TRANS_HIST.SERIALNUM ");
            sb.append((serialNumber.contains("%") || serialNumber.contains("_")) ? "LIKE" : "=");
            sb.append(" :serialNumber \n ");

        }
        sb.append("ORDER BY SN_TRANS_HIST.OPERATOR, SN_TRANS_HIST.OPDATETIME, SN_TRANS_HIST.SERIALNUM, SN_TRANS_HIST.LOT_CODE");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("stepOrderSub", stepOrderSub);
        if (!isNullorEmpty(serialNumber)) {
            query.setParameter("serialNumber", serialNumber);
        }
        List<Object[]> resultList = query.list();
        List<WorkOrderTravelerTransactionSequencesDTO> responseList = new ArrayList<>();
        for (Object[] element : resultList) {
            WorkOrderTravelerTransactionSequencesDTO record = new WorkOrderTravelerTransactionSequencesDTO(element);
            responseList.add(record);
        }
        return responseList;
    }

    public List<WorkOrderTravelerInProcessInspectionDTO> getWOTInProcessInspectionDetailReport(String workOrder, String businessUnit, Long stepOrder, String serialNumber) {
        StringBuilder sb = new StringBuilder(2048);

        sb.append(" SELECT IP_TRANSACT.SERIAL_NUM, IP_RECORD.STEP_ORDER, IP_TRANSACT.WHO_RESP,\n"
                + "                IP_TRANSACT.DATE_TRANSACT As OPDATE, IP_TRANSACT.LOT_CODE,\n"
                + "                IP_RECORD.QTY_ACCEPTED, NONCONFORM.NC_STATUS, NONCONFORM.NC_SUMMARY, NONCONFORM.NCNUMBER\n"
                + "FROM IP_RECORD\n"
                + "LEFT JOIN IP_TRANSACT ON (IP_RECORD.IPSN = IP_TRANSACT.IPSN) AND\n"
                + "                (IP_RECORD.BUSINESS_UNIT = IP_TRANSACT.BUSINESS_UNIT)\n"
                + "LEFT JOIN NONCONFORM ON (IP_TRANSACT.CHILD_NCSN = NONCONFORM.NCSN) AND\n"
                + "                (IP_TRANSACT.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT)\n"
                + "WHERE IP_RECORD.WORK_ORDER = :workOrder AND IP_RECORD.STEP_ORDER= :stepOrder\n"
                + "                AND IP_RECORD.BUSINESS_UNIT = :businessUnit\n");

        if (!isNullorEmpty(serialNumber)) {
            sb.append("AND IP_TRANSACT.SERIAL_NUM ");
            sb.append((serialNumber.contains("%") || serialNumber.contains("_")) ? "LIKE" : "=");
            sb.append(" :serialNumber \n ");

        }
        sb.append("ORDER By IP_TRANSACT.WHO_RESP, IP_TRANSACT.DATE_TRANSACT,\n"
                + "                IP_TRANSACT.SERIAL_NUM, IP_TRANSACT.LOT_CODE");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("workOrder", workOrder);
        if (!isNullorEmpty(serialNumber)) {
            query.setParameter("serialNumber", serialNumber);
        }
        List<Object[]> resultList = query.list();
        List<WorkOrderTravelerInProcessInspectionDTO> responseList = new ArrayList<>();
        for (Object[] element : resultList) {
            WorkOrderTravelerInProcessInspectionDTO record = new WorkOrderTravelerInProcessInspectionDTO(element);
            responseList.add(record);
        }
        return responseList;
    }
    
    public List<GWorkOrders> getOpenWorkOrders(String operationCode, String stepOrder,
            String stepOrderSub, List<String> businessUnitList, String businessUnit, Long planNumber, Long planRevision, boolean forChangeEventMassUpdate) {

        StringBuilder sb = new StringBuilder(2048);
        sb.append(" SELECT * FROM G_WORK_ORDERS ");
        sb.append(" WHERE G_WORK_ORDERS.BUSINESS_UNIT = :businessUnit ");
        sb.append(" AND G_WORK_ORDERS.R_STATUS = 'A' ");
        utilDAO.getOpenWorkOrderStatusSQL(sb, "G_WORK_ORDERS", "WORK_ORDER_STATUS");
        if (forChangeEventMassUpdate) {
            sb.append(" AND G_WORK_ORDERS.PLAN_NUMBER = :planNumber \n");
            sb.append(" AND G_WORK_ORDERS.PLAN_REVISION = :planRevision \n");
            sb.append(" AND (SELECT COUNT(G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK) FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
            sb.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN ( \n")
                    .append(" SELECT MAX (STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS  "+getNolockString())
                    .append(" WHERE WORK_ORDER = G_WORK_ORDERS.WORK_ORDER  \n")
                    .append(" AND BUSINESS_UNIT = :businessUnit  \n")
                    .append(" AND ROUTE_REV <= G_WORK_ORDERS.ROUTE_REV \n")
                    .append(" GROUP BY GROUP_ID) \n")
                    .append(" AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit \n")
                    .append(" AND G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A' \n")
                    .append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS != 'W' \n")
                    .append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS != 'A' \n")
                    .append(" AND (G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER > :stepOrder \n")
                    .append(" OR (G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB > :stepOrderSub))) = 0 \n");
        } else {
            sb.append(" AND (SELECT COUNT(G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK) \n");
            sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
            sb.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN \n ");
            sb.append(" (  SELECT MAX (STEP_SN) \n ");
            sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
            sb.append(" WHERE     WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n ");
            sb.append(" AND BUSINESS_UNIT = :businessUnit \n ");
            sb.append(" AND ROUTE_REV <= G_WORK_ORDERS.ROUTE_REV \n ");
            sb.append(" GROUP BY GROUP_ID) \n ");
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder) \n ");
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = :operationCode) \n ");
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = :stepOrderSub) \n ");
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN ('W','S')) \n ");
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit) \n ");
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A') ) > 0 \n ");
        }

        String sql = sb.toString();

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql, GWorkOrders.class);
        query.setParameter("businessUnit", businessUnit);
        if (forChangeEventMassUpdate) {
            query.setParameter("planNumber", planNumber);
            query.setParameter("planRevision", planRevision);
        } else {
            query.setParameter("operationCode", operationCode);
        }
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);

        List<GWorkOrders> resultList = query.list();
        return resultList;
    }
    
    public List<GWorkOrders> getOpenWorkOrders(String routeCode, Long routeNumber, Long routeRev, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<String> notOpenStatuses = new ArrayList<>();
        notOpenStatuses.add("CLS");
        notOpenStatuses.add("CMP");
        conditions.add(new QueryCondition(ConditionType.NOT_IN, "workOrderStatus", notOpenStatuses));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateRouteCodeUsed", routeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateRouteNumberUsed", routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateRouteRevUsed", routeRev));
        return queryList(GWorkOrders.class, conditions);
    }
    
    public List<WoOpStepResultDTO> getWoOpStepRelForMassUpdate(String workOrder, String operationCode, String stepOrder,
            String stepOrderSub, long routeRev, List<String> businessUnitList, String businessUnit, boolean fromRoutingScreen, boolean forChangeEventUpdate) {

        StringBuilder sb = new StringBuilder(2048);

        sb.append("SELECT ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, G_WORK_ORDER_OPERATION_STEPS.STEP_SN, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.GROUP_ID, G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALT_OPERATION, G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT, G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, G_WORK_ORDER_OPERATION_STEPS.DEPT_CODE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_TYPE, G_WORK_ORDER_OPERATION_STEPS.PROCESS_CODE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.TOOL_NUM, G_WORK_ORDER_OPERATION_STEPS.PRIORITY_OVERRIDE_TYPE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.SKILL_LEVEL, G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC, G_WORK_ORDER_OPERATION_STEPS.R_STATUS, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP, G_WORK_ORDER_OPERATION_STEPS.DATE_MODIFIED_STEP, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_MRP_TYPE, G_WORK_ORDER_OPERATION_STEPS.HOST_ORGANIZATION, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_LAST_IMPORT_DATE, G_WORK_ORDER_OPERATION_STEPS.HOST_ITEMID, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, G_WORK_ORDER_OPERATION_STEPS.FROM_HOST, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_STEP, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_MTSN, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_ATTACHMENT_GRP, G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_INSPECTION, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_MANUFACTURING, G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_OSP, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_ACCEPTED, G_WORK_ORDER_OPERATION_STEPS.QTY_SCRAP, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_NCR, G_WORK_ORDER_OPERATION_STEPS.QTY_MFG, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK, G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER, G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_APPROVAL_STATUS, G_WORK_ORDER_OPERATION_STEPS.CHANGE_EVENT_NUM, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALTERNATE_GRP, ");
        sb.append("G_OPERATION_HIST.OPERATION_DESC, G_OPERATION_HIST.PREVENT_IF_PRIOR_INCOMPLETE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATOR, \n");
        sb.append(" G_WORK_ORDER_OPERATION_STEPS.TOTAL_RUN_HOURS, \n");
        sb.append(" G_WORK_ORDER_OPERATION_STEPS.MFG_PCT_COMPLETE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_QTY ");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append(" LEFT JOIN G_WORK_ORDERS ");
        sb.append(" ON G_WORK_ORDERS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT ");
        sb.append(" LEFT JOIN G_OPERATION_HIST \n ");
        sb.append(" ON ( G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK = G_OPERATION_HIST.G_OPERATION_HIST_PK ) \n ");
        sb.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN \n ");
        sb.append(" (  SELECT MAX (STEP_SN) \n ");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append(" WHERE     WORK_ORDER = :workOrder \n ");
        if (fromRoutingScreen == true) {
            sb.append(" AND BUSINESS_UNIT IN (:businessUnitList) \n ");
        } else {
            sb.append(" AND BUSINESS_UNIT = :businessUnit \n ");
        }
        sb.append(" AND ROUTE_REV <= :routeRev \n ");
        sb.append(" GROUP BY GROUP_ID) \n ");
        if (fromRoutingScreen == true) {
//            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN ('W')) \n ");
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList) ) \n ");
        } else {
            if (forChangeEventUpdate == false) {
                sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder) \n ");
                sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = :operationCode) \n ");
                sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = :stepOrderSub) \n ");
                sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN ('W','S')) \n ");
            }
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit) \n ");
        }
        sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A') \n ");
        sb.append(" ORDER BY STEP_ORDER, STEP_ORDER_SUB ");

        String sql = sb.toString();

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("workOrder", workOrder);
        query.setParameter("routeRev", routeRev);
        if (fromRoutingScreen == false) {
            query.setParameter("businessUnit", businessUnit);
            if (forChangeEventUpdate == false) {
                query.setParameter("stepOrder", stepOrder);
                query.setParameter("operationCode", operationCode);
                query.setParameter("stepOrderSub", stepOrderSub);
            }
        } else {
            query.setParameterList("businessUnitList", businessUnitList);
        }
        List<Object[]> queryResult = query.list();

        List<WoOpStepResultDTO> resultList = new ArrayList<>();
        for (Object[] element : queryResult) {
            WoOpStepResultDTO record = new WoOpStepResultDTO(element, false);
            resultList.add(record);
        }
        return resultList;
    }

    public GWorkOrders getActiveWorkOrder(String workOrder, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWorkOrders> criteria = builder.createQuery(GWorkOrders.class);
        Root<GWorkOrders> root = criteria.from(GWorkOrders.class);
        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("workOrder")).value(workOrder));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.in(root.get("RStatus")).value("A"));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GWorkOrders response = session.createQuery(criteria).uniqueResult();
        return response;
    }
    
    public MaterialAllocationWorkOrderDTO getMaterialAllocationWorkOrder(String workOrder, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT G_WORK_ORDERS.G_WORK_ORDERS_PK,");
        sql.append("        G_WORK_ORDERS.WORK_ORDER,");
        sql.append("        G_WORK_ORDERS.PART_NUMBER,");
        sql.append("        G_WORK_ORDERS.ORDER_QTY,");
        sql.append("        G_WORK_ORDERS.JOBDATE,");
        sql.append("        G_ITEM_MASTER.PART_DESC,");
        sql.append("        G_WORK_ORDERS.SCH_COMPLETE_DATE,");
        sql.append("        G_ITEM_MASTER.TRACE_BY_SERIAL_NUMBER,");
        sql.append("        G_WORK_ORDERS.PROJECT");
        sql.append("        FROM G_WORK_ORDERS");
        sql.append("        LEFT JOIN G_ITEM_MASTER");
        sql.append("        ON G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER");
        sql.append("        AND G_WORK_ORDERS.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT");
        sql.append("        WHERE WORK_ORDER = :workOrder");
        sql.append("        AND G_WORK_ORDERS.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        AND G_WORK_ORDERS.R_STATUS = 'A'");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnitList", businessUnitList);
        List<Object[]> queryResult = query.list();
        MaterialAllocationWorkOrderDTO response;
        if(queryResult.size() > 0) {
            response = new MaterialAllocationWorkOrderDTO(queryResult.get(0));
        } else {
            response = null;
        }
        return response;
    }
    
    public List<GWorkOrders> getWorkOrders(List<String> workOrders, String rStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN, "workOrder", workOrders));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));    
        }
        
        return queryList(GWorkOrders.class, conditions);
    }
    
    public WorkOrderApprovalValidationResponseDTO getWorkOrderApprovalValidation (String project, List<String> businessUnitList) {
        StringBuilder sb = new StringBuilder(2048);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sb.append("SELECT  ");
        }else{
            sb.append("SELECT  TOP(1) ");
        }
        sb.append("G_PROJECT.PROJECT, \n ");
        sb.append("G_PROJECT.USE_PROJ_MRB_APPR, \n ");
        sb.append("G_BUSINESS_UNIT.SIG_NUM_OF_PRJ_CH, \n ");
        sb.append("G_BUSINESS_UNIT.ACTIVATE_PROJ_ACCS \n ");
        sb.append("FROM G_PROJECT INNER JOIN G_BUSINESS_UNIT \n");
        sb.append("      ON G_PROJECT.BUSINESS_UNIT = G_BUSINESS_UNIT.BUSINESS_UNIT \n");
        sb.append("WHERE G_PROJECT.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("      AND G_PROJECT.PROJECT = :project \n");
        
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sb.append("AND ROWNUM <= 1 \n ");
        }
        
        sb.append(" ORDER BY G_BUSINESS_UNIT.BUSINESS_UNIT_REV DESC ");
        
        logger.debug( sb.toString() );
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("project", project);
        //query.setParameter("businessUnit", req.getBusinessUnit());
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        if(queryResponseList == null || queryResponseList.isEmpty()) {
            return null;
        }
        WorkOrderApprovalValidationResponseDTO response = new WorkOrderApprovalValidationResponseDTO();
        response.setProject((String) queryResponseList.get(0)[0]);
        response.setUseProjMrbAppr((String) queryResponseList.get(0)[1]);
        if(queryResponseList.get(0)[2] == null) {
            response.setBuNumSigChar(null);
        } else {
            response.setBuNumSigChar( ((BigDecimal) queryResponseList.get(0)[2]).longValue());
        }
        response.setActivateAcControlByProjNum((String) queryResponseList.get(0)[3]);
        
        return response;
    }
    
    public String ProjectLoginID (String project, String loginId, List<String> buList) {
        StringBuilder sb = new StringBuilder(2048);
        Session session = sessionFactory.getCurrentSession();
        sb.append("SELECT  ");
        GSetup gSetup = gSetupDao.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
        if(gSetup.getMaxRecordCount() > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sb.append("TOP(:maxRecordCount) ");
        }
        sb.append("GD_PROJECT_TO_LOGIN.PROJECT, \n ");
        sb.append("GD_PROJECT_TO_LOGIN.LOGINID \n ");
        sb.append("FROM GD_PROJECT_TO_LOGIN \n");
        sb.append("WHERE GD_PROJECT_TO_LOGIN.BUSINESS_UNIT IN ( :businessUnitList ) \n ");
        sb.append("      AND GD_PROJECT_TO_LOGIN.PROJECT = :project \n");
        sb.append("      AND GD_PROJECT_TO_LOGIN.LOGINID = :loginId \n");

        if(gSetup.getMaxRecordCount() > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sb.append("AND ROWNUM <= :maxRecordCount \n ");
        }
        
        logger.debug(sb.toString());

        NativeQuery query = session.createNativeQuery(sb.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", buList);
        if(gSetup.getMaxRecordCount() > 0 ) {
            query.setParameter("maxRecordCount", gSetup.getMaxRecordCount());
        }
        query.setParameter("project", project);
        query.setParameter("loginId", loginId);
        
        List<Object[]> queryResponseList = query.list();
        
        if (queryResponseList.isEmpty()) {
            return null;
        } else {
            return (String) queryResponseList.get(0)[0];
        }
    }

    public List<WoOpStepResultDTO> getWorkOrderOpStepRelationWithOperationPlan(String workOrder, String businessUnit,
                                                                                      List<String> businessUnitList, Long routeRev) {
        return getWorkOrderOpStepRelationWithOperationPlan(workOrder, businessUnit, businessUnitList, routeRev, null);
    }

    public List<WoOpStepResultDTO> getWorkOrderOpStepRelationWithOperationPlan(String workOrder, String businessUnit,
                                                                               List<String> businessUnitList, Long routeRev,
                                                                               List<String> launchExternalTypeList) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append(" SELECT * FROM ( ");
        sb.append(" SELECT DISTINCT ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_SN, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.GROUP_ID, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALT_OPERATION, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.DEPT_CODE, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_TYPE, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PROCESS_CODE, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.TOOL_NUM, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PRIORITY_OVERRIDE_TYPE, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.SKILL_LEVEL, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.R_STATUS, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.DATE_MODIFIED_STEP, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_MRP_TYPE, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_ORGANIZATION, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_LAST_IMPORT_DATE, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.HOST_ITEMID, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.FROM_HOST, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.REWORK_STEP, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_MTSN, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_ATTACHMENT_GRP, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_INSPECTION, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_MANUFACTURING, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_OSP, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_ACCEPTED, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_SCRAP, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_NCR, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.QTY_MFG, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.PLAN_APPROVAL_STATUS, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.CHANGE_EVENT_NUM, ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.ALTERNATE_GRP, ");
        sb.append("G_OPERATION_HIST.OPERATION_DESC, G_OPERATION_HIST.PREVENT_IF_PRIOR_INCOMPLETE, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK, \n");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.OPERATOR, \n");
        sb.append(" G_WORK_ORDER_OPERATION_STEPS.TOTAL_RUN_HOURS, \n");
        sb.append(" G_WORK_ORDER_OPERATION_STEPS.MFG_PCT_COMPLETE, \n ");
        sb.append("G_WORK_ORDER_OPERATION_STEPS.STEP_QTY, ");
        sb.append("G_OPERATION_EXT.REQ_SFE_WITNESS, ");
        sb.append("G_OPERATION_EXT.ALLOW_GROUP_OP_COMPLETION, ");
        sb.append("ROW_NUMBER() OVER(PARTITION BY STEP_ORDER, STEP_ORDER_SUB  ORDER BY STEP_SN DESC) AS ROW_NO \n ");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append(" LEFT JOIN G_WORK_ORDERS ");
        sb.append(" ON G_WORK_ORDERS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT ");
        sb.append(" LEFT JOIN G_OPERATION_HIST \n ");
        sb.append(" ON G_OPERATION_HIST.G_OPERATION_HIST_PK = G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK \n ");
//        sb.append(" ON (G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = G_OPERATION_HIST.OPERATION_CODE \n ");
//        sb.append(" AND G_OPERATION_HIST.BUSINESS_UNIT IN (:businessUnitList)  \n");
//        sb.append(" AND (G_OPERATION_HIST.PLAN_NUMBER = G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER OR G_OPERATION_HIST.PLAN_NUMBER = 0) ");
//        sb.append(" AND (G_OPERATION_HIST.PLAN_REVISION = G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION OR G_OPERATION_HIST.PLAN_REVISION = 0) \n");
//        sb.append(" AND G_OPERATION_HIST.REVISION = G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION ) \n ");
        sb.append(" LEFT JOIN G_OPERATION_EXT ON G_OPERATION_EXT.G_OPERATION_PK = G_OPERATION_HIST.G_OPERATION_PK \n ");
        sb.append(" AND G_OPERATION_EXT.BUSINESS_UNIT = G_OPERATION_HIST.BUSINESS_UNIT \n ");
        sb.append(" AND G_OPERATION_EXT.REVISION = G_OPERATION_HIST.REVISION \n ");
        sb.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN \n ");
        sb.append(" (  SELECT MAX (STEP_SN) \n ");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append(" WHERE     WORK_ORDER = :workOrder \n ");
        sb.append(" AND BUSINESS_UNIT IN (:businessUnitList) \n ");
        sb.append(" AND ROUTE_REV <= :routeRev \n ");
        sb.append(" GROUP BY GROUP_ID) \n ");
        sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = :workOrder) \n");
        sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList)) \n ");
        sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A') \n ");
        if (!isNull(launchExternalTypeList) && launchExternalTypeList.size() > 0) {
            sb.append(" AND (G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE IN (:launchExternalTypeList))  \n ");
        }
        sb.append(" ) WORK_ORDER_OPERATION_STEPS WHERE ROW_NO = 1 \n ");
        sb.append(" ORDER BY STEP_ORDER, STEP_ORDER_SUB ");

        String sql = sb.toString();

        logger.debug(sql);
        logger.debug("TWJ-8149: SQL Generated for fetching Data: " + sql);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        logger.debug("TWJ-8149: Started Params Listing: ");
        query.setParameterList("businessUnitList", businessUnitList);
        logger.debug("TWJ-8149: BU List: " + StringUtils.join(businessUnitList, ", "));
        logger.debug("TWJ-8149: Work Order:" + workOrder);
        logger.debug("TWJ-8149: Route Rev:" + routeRev);
        logger.debug("TWJ-8149: launchExternalTypeList:" + StringUtils.join(launchExternalTypeList, ", "));
        logger.debug("TWJ-8149: Ended Params Listing: ");
        query.setParameter("workOrder", workOrder);
        query.setParameter("routeRev", routeRev == null ? 0L : routeRev);
        if (!isNull(launchExternalTypeList) && launchExternalTypeList.size() > 0) {
            query.setParameter("launchExternalTypeList", launchExternalTypeList);
        }
        List<Object[]> queryResult = query.list();

        logger.debug("TWJ-8149: Total Result Found: " + queryResult.size());
        List<WoOpStepResultDTO> resultList = new ArrayList<>();
        for (Object[] element : queryResult) {
            WoOpStepResultDTO record = new WoOpStepResultDTO(element, true);
            resultList.add(record);
        }

        return resultList;
    }
    
    public List<WorkOrderOperationStepModifiedResponseDTO> getOperationStepsModifiedNotApproved(String workOrder, String businessUnit, Long routeRev) {
        StringBuilder sb = new StringBuilder(2048);

        sb.append(" SELECT DISTINCT G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP, \n");
        sb.append("     AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB \n");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS  "+getNolockString());
        sb.append(" LEFT JOIN AC_IDS ON G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP = AC_IDS.LOGINID\n");
        sb.append(" LEFT JOIN G_WORK_ORDERS WO ON WO.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n");
        sb.append("        AND WO.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n");
        sb.append(" LEFT JOIN SN_SPEC_INSTRUCTIONS SPI ON SPI.WORK_ORDER = WO.WORK_ORDER\n");
        sb.append("        AND SPI.PART_NUMBER = WO.PART_NUMBER\n");
        sb.append("        AND (SPI.PART_REVISION = WO.PART_REVISION or WO.PART_REVISION = '' or WO.PART_REVISION is null)\n");
        sb.append("        AND SPI.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n");
        sb.append("        AND SPI.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n");
        sb.append("        AND SPI.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n");
        sb.append("        AND SPI.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n");
        sb.append(" LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT SPIEX ON SPI.SPEC_INST_SN = SPIEX.SPEC_INST_SN\n");
        sb.append("        AND SPI.SPEC_INST_REV = SPIEX.SPEC_INST_REV\n");
        sb.append("        AND SPI.BUSINESS_UNIT = SPIEX.BUSINESS_UNIT\n");
        sb.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN    \n");
        sb.append("     (  SELECT MAX (STEP_SN)  \n");
        sb.append("         FROM G_WORK_ORDER_OPERATION_STEPS  "+getNolockString());
        sb.append("         WHERE     WORK_ORDER = :workOrder  \n");
        sb.append("             AND BUSINESS_UNIT = :businessUnit  \n");
        sb.append("             AND ROUTE_REV <= :routeRev  \n");
        sb.append("         GROUP BY GROUP_ID)  \n");
        sb.append("     AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit)  \n");
        sb.append("     AND (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A') \n");
        sb.append("     AND (G_WORK_ORDER_OPERATION_STEPS.PLAN_APPROVAL_STATUS <> 'APPROVED' \n");
        sb.append("          OR SPIEX.PLAN_APPROVAL_STATUS <> 'APPROVED') \n");

        String sql = sb.toString();

        logger.debug(sql);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("routeRev", routeRev);
        List<Object[]> queryResult = query.list();
        List<WorkOrderOperationStepModifiedResponseDTO> modifiedOpInfoList = new ArrayList<>();
        for (Object[] item : queryResult) {
            int index = 0;
            WorkOrderOperationStepModifiedResponseDTO modifiedOpInfo = new WorkOrderOperationStepModifiedResponseDTO();
            modifiedOpInfo.setOperationStep(( item[index] != null ) ? ( (BigDecimal) item[index] ).longValue() : 0);
            index++;
            modifiedOpInfo.setLoginId((String) item[index++]);
            modifiedOpInfo.setFirstName((String) item[index++]);
            modifiedOpInfo.setLastName((String) item[index++]);
            modifiedOpInfo.setOperationStepSub(( item[index] != null ) ? ( (BigDecimal) item[index] ).longValue() : 0);
            index++;
            modifiedOpInfoList.add(modifiedOpInfo);
        }
        return modifiedOpInfoList;
    }
    
    public List<GWorkOrderOperationSteps> getWorkOrderOpStepList(String workOrder, List<String> businessUnitList, Long routeRev, boolean ignoreRStatus) {
        StringBuilder sb = new StringBuilder(2048);

        sb.append(" SELECT DISTINCT G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.STEP_SN, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.GROUP_ID, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.ALT_OPERATION, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.DEPT_CODE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.REWORK_TYPE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.PROCESS_CODE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.TOOL_NUM, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.PRIORITY_OVERRIDE_TYPE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.SKILL_LEVEL, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.R_STATUS, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.DATE_MODIFIED_STEP, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.HOST_MRP_TYPE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.HOST_ORGANIZATION, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.HOST_LAST_IMPORT_DATE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.HOST_ITEMID, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.FROM_HOST, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.REWORK_STEP, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_MTSN, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_ATTACHMENT_GRP, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_INSPECTION, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_MANUFACTURING, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_OSP, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.QTY_ACCEPTED, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.QTY_SCRAP, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.QTY_NCR, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.QTY_MFG, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.PLAN_APPROVAL_STATUS, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.CHANGE_EVENT_NUM, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.IS_STEP_REVERSED_FROM_COMPLETE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.MFG_PCT_COMPLETE, \n");
        sb.append("                 G_WORK_ORDER_OPERATION_STEPS.STEP_QTY \n");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN \n ");
        sb.append(" (  SELECT MAX (STEP_SN) \n ");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append(" WHERE     WORK_ORDER = :workOrder \n ");
        sb.append(" AND BUSINESS_UNIT IN (:businessUnitList) \n ");
        sb.append(" AND ROUTE_REV <= :routeRev \n ");
        if (!ignoreRStatus) {
            sb.append(" AND R_STATUS = 'A' \n ");
        }
        sb.append(" GROUP BY GROUP_ID) \n ");
        sb.append(" AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList) \n ");

        String sql = sb.toString();
        logger.debug(sql);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("workOrder", workOrder);
        query.setParameter("routeRev", routeRev);
        List<Object[]> queryResult = query.list();

        List<GWorkOrderOperationSteps> resultList = new ArrayList<>();
        for (Object[] element : queryResult) {
            GWorkOrderOperationSteps record = new GWorkOrderOperationSteps(element);
            resultList.add(record);
        }
        return resultList;
    }

    public void workInstCancelWo(String workOrder, long changeEventNum, List<String> businessUnit){

        StringBuilder sb = new StringBuilder(2048);
        sb.append(" DELETE \n");
        sb.append(" FROM G_WORK_ORDERS \n ");
        sb.append(" WHERE WORK_ORDER = :workOrder \n ");
        sb.append(" AND CHANGE_EVENT_NUM = :changeEventNum \n ");
        sb.append(" AND BUSINESS_UNIT IN (:businessUnitList) \n ");

        String sql = sb.toString();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameterList("businessUnitList", businessUnit);
        query.setParameter("changeEventNum", ((changeEventNum >= 0) ? changeEventNum : 0));
        query.setParameter("workOrder", workOrder);
        query.executeUpdate();

        //Remove hist
        sb = new StringBuilder(2048);
        sb.append(" DELETE \n");
        sb.append(" FROM G_WORK_ORDERS_AUDIT \n ");
        sb.append(" WHERE WORK_ORDER = :workOrder \n ");
        sb.append(" AND CHANGE_EVENT_NUM = :changeEventNum \n ");
        sb.append(" AND BUSINESS_UNIT IN (:businessUnitList) \n ");
        sql = sb.toString();
        session = sessionFactory.getCurrentSession();
        query = session.createNativeQuery(sql);
        query.setParameterList("businessUnitList", businessUnit);
        query.setParameter("changeEventNum", ((changeEventNum >= 0) ? changeEventNum : 0));
        query.setParameter("workOrder", workOrder);
        query.executeUpdate();
    }

    public void workInstCancelOpStep(String workOrder, long changeEventNum, List<String> businessUnit){

        StringBuilder sb = new StringBuilder(2048);
        sb.append(" DELETE \n");
        sb.append(" FROM G_WORK_ORDER_OPERATION_STEPS \n");
        sb.append(" WHERE WORK_ORDER = :workOrder \n ");
        sb.append(" AND CHANGE_EVENT_NUM = :changeEventNum \n ");
        sb.append(" AND BUSINESS_UNIT IN (:businessUnitList) \n ");

        String sql = sb.toString();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameterList("businessUnitList", businessUnit);
        query.setParameter("changeEventNum", ((changeEventNum >= 0) ? changeEventNum : 0));
        query.setParameter("workOrder", workOrder);
        query.executeUpdate();
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationStepsByWorkOrderStepOrder(String workOrder, Long stepOrder, String businessUnit, Long routeRev) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select op.* from G_WORK_ORDER_OPERATION_STEPS op " + getNolockString());
        sql.append("where STEP_SN in (select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos " + getNolockString());
        sql.append(" where (WORK_ORDER = :WORK_ORDER)");
        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
        sql.append(" and (ROUTE_REV <= :ROUTE_REV)");
        sql.append(" group by GROUP_ID) ");
        sql.append("and (BUSINESS_UNIT = :BUSINESS_UNIT) and (STEP_ORDER = :STEP_ORDER) and (R_STATUS = 'A') ");
        sql.append("order by STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("ROUTE_REV", routeRev);
        query.setParameter("STEP_ORDER", stepOrder);
        List<GWorkOrderOperationSteps> responseList = query.list();

        return responseList;
    }
    
    public List<GWorkOrderOperationSteps> getGWorkOrderOperationStepsWithoutAlternateCheck(String workOrder, String businessUnit, Long routeRev) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select op.* from G_WORK_ORDER_OPERATION_STEPS op " + getNolockString());
        sql.append("where STEP_SN in (select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos " + getNolockString());
        sql.append(" where (WORK_ORDER = :WORK_ORDER)");
        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
        sql.append(" and (ROUTE_REV <= :ROUTE_REV)");
        sql.append(" group by GROUP_ID) ");
        sql.append("and (BUSINESS_UNIT = :BUSINESS_UNIT) and (R_STATUS = 'A')");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("ROUTE_REV", routeRev);
        List<GWorkOrderOperationSteps> responseList = query.list();

        return responseList;
}
    public GWorkOrderOperationSteps getLatestWorkOrderOperationStepBySnsnAndBu(long snsn, String businessUnit) {
        String sql = """
                WITH GivenRecord AS (
                    SELECT
                        WORK_ORDER,
                        STEP_ORDER,
                        STEP_ORDER_SUB,
                        BUSINESS_UNIT
                    FROM G_WORK_ORDER_OPERATION_STEPS """ + getNolockString() + """
                    WHERE
                        STEP_SN = :stepSn
                        AND BUSINESS_UNIT = :businessUnit
                )
                SELECT %s gwoos.*
                FROM G_WORK_ORDER_OPERATION_STEPS gwoos """ + getNolockString() + """
                INNER JOIN GivenRecord gr ON
                    gwoos.WORK_ORDER = gr.WORK_ORDER
                    AND gwoos.STEP_ORDER = gr.STEP_ORDER
                    AND gwoos.STEP_ORDER_SUB = gr.STEP_ORDER_SUB
                    AND gwoos.BUSINESS_UNIT = gr.BUSINESS_UNIT
                ORDER BY STEP_SN DESC
                %s
                """;
        sql = sql.formatted(
                isMSSQLDatabase() ? "TOP 1" : "",
                isMSSQLDatabase() ? "" : "FETCH FIRST ROW ONLY"
        );
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery<GWorkOrderOperationSteps> query = session.createNativeQuery(sql, GWorkOrderOperationSteps.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("stepSn", snsn);
        return query.uniqueResult();
    }

    public BigDecimal getClosedNcCountOfAWorkOrderOperationStep(String workOrder, String operationCode, long stepOrder, long stepOrderSub, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append(" SELECT COUNT (*) \n");
        sb.append(" FROM NONCONFORM \n");
        sb.append(" LEFT JOIN G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
        sb.append(" ON NONCONFORM.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER \n");
        sb.append(" AND NONCONFORM.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n");
        sb.append(" AND NONCONFORM.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE \n");
        sb.append(" AND NONCONFORM.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER \n");
        sb.append(" AND NONCONFORM.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB \n");
        sb.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = :workOrder  \n");
        sb.append(" AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit  \n");
        sb.append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = :operationCode  \n");
        sb.append(" AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder  \n");
        sb.append(" AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = :stepOrderSub \n");
        sb.append(" AND (NONCONFORM.NC_STATUS = 'CLS') \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("operationCode", operationCode);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);

        Object queryResult = query.getSingleResult();

        return ( queryResult != null ) ? new BigDecimal( ( (Number) queryResult ).toString() ) : BigDecimal.ZERO;

    }

    public BigDecimal getOpenNcCountOfAWorkOrderOperationStep(String workOrder, String operationCode, long stepOrder, long stepOrderSub, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("         SELECT COUNT (*)\n");
        sb.append("          FROM NONCONFORM\n");
        sb.append("          LEFT JOIN G_WORK_ORDER_OPERATION_STEPS\n");
        sb.append("          ON NONCONFORM.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n");
        sb.append("          AND NONCONFORM.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n");
        sb.append("          AND NONCONFORM.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n");
        sb.append("          AND NONCONFORM.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n");
        sb.append("          AND NONCONFORM.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n");
        sb.append("          WHERE G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = :workOrder\n");
        sb.append("          AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit\n");
        sb.append("          AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = :operationCode\n");
        sb.append("          AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder\n");
        sb.append("          AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = :stepOrderSub\n");
        sb.append("          AND (NONCONFORM.NC_STATUS <> 'CLS') \n");
        sb.append("          AND (NONCONFORM.NC_STATUS <> 'VD')\n");
        sb.append("          AND (NONCONFORM.MOD_LINK_FROM <> 'NC')\n");
        sb.append("          AND (NONCONFORM.NCNUMBER IN\n");
        sb.append("                (SELECT NCNUMBER\n");
        sb.append("                 FROM SN_TRANS_HIST\n");
        sb.append("                 WHERE WORK_ORDER = NONCONFORM.WORK_ORDER\n");
        sb.append("                 AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT\n");
        sb.append("                 AND OPERATION = NONCONFORM.OPERATION_CODE\n");
        sb.append("                 AND STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n");
        sb.append("                 AND STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB)\n");
        sb.append("              OR (NONCONFORM.NCSN IN\n");
        sb.append("                      (SELECT NCSN\n");
        sb.append("                       FROM SN_TRANS_HIST\n");
        sb.append("                       WHERE  WORK_ORDER = NONCONFORM.WORK_ORDER\n");
        sb.append("                       AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT\n");
        sb.append("                       AND OPERATION = NONCONFORM.OPERATION_CODE\n");
        sb.append("                       AND STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n");
        sb.append("                       AND STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB))\n");
        sb.append("              OR (NONCONFORM.MOD_LINK_FROM = 'SFE')\n");
        sb.append("              OR (NONCONFORM.MOD_LINK_FROM = 'MES')\n");
        sb.append("              OR (NONCONFORM.MOD_LINK_FROM = '')\n");
        sb.append("              OR ((NONCONFORM.MOD_LINK_FROM = 'IP')\n");
        sb.append("                   AND Nonconform.MOD_LINK_SN IN \n");
        sb.append("                            (SELECT IPSN\n");
        sb.append("                             FROM IP_RECORD\n");
        sb.append("                             WHERE WORK_ORDER = NONCONFORM.WORK_ORDER\n");
        sb.append("                             AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT\n");
        sb.append("                             AND OPERATION_CODE = NONCONFORM.OPERATION_CODE\n");
        sb.append("                             AND STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n");
        sb.append("                             AND STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB)))\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("operationCode", operationCode);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);

        Object queryResult = query.getSingleResult();

        return ( queryResult != null ) ? new BigDecimal( ( (Number) queryResult ).toString() ) : BigDecimal.ZERO;

    }


    public BigDecimal getFailedChainNcCountOfAWorkOrderOperationStep(String workOrder, String operationCode, long stepOrder, long stepOrderSub, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);

        sb.append("         SELECT COUNT (*) \n");
        sb.append("          FROM NONCONFORM\n");
        sb.append("          LEFT JOIN G_WORK_ORDER_OPERATION_STEPS\n");
        sb.append("          ON NONCONFORM.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n");
        sb.append("          AND NONCONFORM.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n");
        sb.append("          AND NONCONFORM.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n");
        sb.append("          AND NONCONFORM.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n");
        sb.append("          AND NONCONFORM.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n");
        sb.append("          WHERE G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = :workOrder\n");
        sb.append("          AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit \n");
        sb.append("          AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = :operationCode \n");
        sb.append("          AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = :stepOrder \n");
        sb.append("          AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = :stepOrderSub\n");
        sb.append("          AND (NONCONFORM.NC_STATUS <> 'CLS')\n");
        sb.append("          AND (NONCONFORM.NC_STATUS <> 'VD')\n");
        sb.append("          AND (NONCONFORM.MOD_LINK_FROM = 'NC')\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("operationCode", operationCode);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);

        Object queryResult = query.getSingleResult();

        return ( queryResult != null ) ? new BigDecimal( ( (Number) queryResult ).toString() ) : BigDecimal.ZERO;

    }

    public List<GWorkOrderOperationSteps> getOpenWoOpStepsListForASpecificOperationCode(String operationCode,
                                                                                        List<String> businessUnitList,
                                                                                        List<String> workOrderList) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(1024);

        sql.append(" SELECT * \n");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS gwoos "+getNolockString());
        sql.append(" WHERE gwoos.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(" AND gwoos.R_STATUS = 'A' \n");
        sql.append(" AND gwoos.OPERATION_STATUS <> 'C' \n");
        sql.append(" AND gwoos.OPERATION_CODE = :operationCode \n");
        sql.append(" AND gwoos.WORK_ORDER in :workOrderList \n");
        sql.append(" AND gwoos.STEP_SN in (SELECT MAX(STEP_SN) \n");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS gwoos2 "+getNolockString());
        sql.append(" WHERE gwoos2.WORK_ORDER = gwoos.WORK_ORDER \n");
        sql.append(" AND gwoos2.STEP_ORDER = gwoos.STEP_ORDER \n");
        sql.append(" AND gwoos2.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB \n");
        sql.append(" AND gwoos2.BUSINESS_UNIT = gwoos.BUSINESS_UNIT \n");
        sql.append(" GROUP BY GROUP_ID) \n");
        sql.append(" ORDER BY STEP_SN DESC \n");

        NativeQuery query = session.createNativeQuery(sql.toString(), GWorkOrderOperationSteps.class);
        query.setParameter("operationCode", operationCode);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("workOrderList", workOrderList);

        List<GWorkOrderOperationSteps> response = query.list();
        return response;


    }

    public List<GWorkOrders> getChildWorkOrders(Session session, String changeEventParentWorkOrder, String businessUnit) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "changeEventParentWorkOrder", changeEventParentWorkOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GWorkOrders.class, conditions, session);
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationStepsAtChangeEventNum(Session session, String workOrder, String businessUnit, long changeEventNum) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT x.* \n");
        sql.append(" FROM \n");
        sql.append(" 	G_WORK_ORDER_OPERATION_STEPS x "+getNolockString());
        sql.append(" WHERE \n");
        sql.append(" 	WORK_ORDER = :workOrder \n");
        sql.append(" 	AND x.CHANGE_EVENT_NUM = :changeEventNum \n");
        sql.append(" 	AND x.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND x.STEP_SN IN ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		MAX(y.STEP_SN) \n");
        sql.append(" 	FROM \n");
        sql.append(" 		G_WORK_ORDER_OPERATION_STEPS y "+getNolockString());
        sql.append(" 	WHERE \n");
        sql.append(" 		y.GROUP_ID = x.GROUP_ID \n");
        sql.append(" 		AND y.BUSINESS_UNIT = x.BUSINESS_UNIT) \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("changeEventNum", ((changeEventNum >= 0) ? changeEventNum : 0));

        return query.list();
    }

    public List<WorkOrderOperationStepModifiedResponseDTO> getStepsAtChangeEventNumWithDetails(Session session, String workOrder, String businessUnit, long changeEventNum) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT x.STEP_ORDER, x.WHO_MODIFIED_STEP, \n");
        sql.append("     AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, x.STEP_ORDER_SUB \n");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS x "+getNolockString());
        sql.append(" LEFT JOIN AC_IDS ON x.WHO_MODIFIED_STEP = AC_IDS.LOGINID\n");
        sql.append(" WHERE \n");
        sql.append(" 	x.WORK_ORDER = :workOrder \n");
        sql.append(" 	AND x.CHANGE_EVENT_NUM = :changeEventNum \n");
        sql.append(" 	AND x.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND x.STEP_SN IN ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		MAX(y.STEP_SN) \n");
        sql.append(" 	FROM \n");
        sql.append(" 		G_WORK_ORDER_OPERATION_STEPS y "+getNolockString());
        sql.append(" 	WHERE \n");
        sql.append(" 		y.GROUP_ID = x.GROUP_ID \n");
        sql.append(" 		AND y.BUSINESS_UNIT = x.BUSINESS_UNIT) \n");
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("changeEventNum", ((changeEventNum >= 0) ? changeEventNum : 0));
        List<Object[]> queryResult = query.list();
        List<WorkOrderOperationStepModifiedResponseDTO> modifiedOpInfoList = new ArrayList<>();
        for (Object[] item : queryResult) {
            int index = 0;
            WorkOrderOperationStepModifiedResponseDTO modifiedOpInfo = new WorkOrderOperationStepModifiedResponseDTO();
            modifiedOpInfo.setOperationStep(( item[index] != null ) ? ( (BigDecimal) item[index] ).longValue() : 0);
            index++;
            modifiedOpInfo.setLoginId((String) item[index++]);
            modifiedOpInfo.setFirstName((String) item[index++]);
            modifiedOpInfo.setLastName((String) item[index++]);
            modifiedOpInfo.setOperationStepSub(( item[index] != null ) ? ( (BigDecimal) item[index] ).longValue() : 0);
            modifiedOpInfoList.add(modifiedOpInfo);
        }
        return modifiedOpInfoList;
    }

    public GWorkOrdersAudit getMaxGWorkOrdersAuditByRevision(String workOrder, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "workOrderRevision"));
        List<GWorkOrdersAudit> gWorkOrdersAuditList = queryList(GWorkOrdersAudit.class, conditions, orders, 1);
        return (gWorkOrdersAuditList.isEmpty() || gWorkOrdersAuditList.get(0) == null ? null: gWorkOrdersAuditList.get(0));
    }

    public void updateOperationStepTotalRunHours(GWorkOrderOperationSteps gWoOpSteps, GWorkOrders gWorkOrders) {
        if("W".equals(gWoOpSteps.getOperationStatus()) || "A".equals(gWoOpSteps.getOperationStatus()) ) {
            if (!isNull(gWoOpSteps.getOperationHours()) && gWoOpSteps.getOperationHours().compareTo(BigDecimal.ZERO) != 0) {
                gWoOpSteps.setTotalRunHours(gWoOpSteps.getOperationHours().multiply(gWorkOrders.getOrderQty()));
            } else {
                gWoOpSteps.setTotalRunHours(BigDecimal.ZERO);
            }
        }
    }

    private void addWoOpStepItemsSubQueries(StringBuilder sb, String lockString, boolean allowQueryLbu) {
        sb.append("WITH IpCompletedQty AS (\n" +
                "    SELECT \n" +
                "        OPERATION_CODE,\n" +
                "        WORK_ORDER,\n" +
                "        STEP_ORDER,\n" +
                "        STEP_ORDER_SUB,\n" +
                "        BUSINESS_UNIT,\n" +
                "        SUM(QTY_ACCEPTED + QTY_SCRAP) as COMPLETED_QTY\n" +
                "    FROM IP_RECORD " + lockString + "\n" +
                "    WHERE INSP_STATUS = 'C'\n" +
                "    AND REINSPECT = 'F'\n" +
                "    GROUP BY \n" +
                "        OPERATION_CODE,\n" +
                "        WORK_ORDER,\n" +
                "        STEP_ORDER,\n" +
                "        STEP_ORDER_SUB,\n" +
                "        BUSINESS_UNIT\n" +
                "),");
        sb.append("PrevFailedCount AS (\n" +
                "    SELECT \n" +
                "        OPERATION as OPERATION_CODE,\n" +
                "        WORK_ORDER,\n" +
                "        STEP_ORDER,\n" +
                "        STEP_ORDER_SUB,\n" +
                "        BUSINESS_UNIT,\n" +
                "        COUNT(*) as FAILED_COUNT\n" +
                "    FROM SN_TRANS_HIST " + lockString + "\n" +
                "    WHERE SERIALNUM IS NOT NULL\n" +
                "    AND R_STATUS = 'A'\n" +
                "    AND DEFECTNUM <> '0'\n" +
                "    GROUP BY \n" +
                "        OPERATION,\n" +
                "        WORK_ORDER,\n" +
                "        STEP_ORDER,\n" +
                "        STEP_ORDER_SUB,\n" +
                "        BUSINESS_UNIT\n" +
                "),");
        sb.append("NonconformBase AS (\n" +
                "    SELECT \n" +
                "        nc.WORK_ORDER,\n" +
                "        nc.BUSINESS_UNIT,\n" +
                "        nc.OPERATION_CODE,\n" +
                "        nc.STEP_ORDER,\n" +
                "        nc.STEP_ORDER_SUB,\n" +
                "        nc.NC_STATUS,\n" +
                "        nc.MOD_LINK_FROM\n" +
                "    FROM NONCONFORM nc " + lockString + "\n" +
                "),");
        sb.append("NonconformCounts AS (\n" +
                "    SELECT \n" +
                "        WORK_ORDER,\n" +
                "        BUSINESS_UNIT,\n" +
                "        OPERATION_CODE,\n" +
                "        STEP_ORDER,\n" +
                "        STEP_ORDER_SUB,\n" +
                "        SUM(CASE WHEN NC_STATUS = 'CLS' THEN 1 ELSE 0 END) as CLOSED_COUNT,\n" +
                "        SUM(CASE WHEN NC_STATUS <> 'CLS' \n" +
                "                 AND NC_STATUS <> 'VD'\n" +
                "                 AND MOD_LINK_FROM = 'NC' THEN 1 ELSE 0 END) as OPEN_FAILCHAIN_COUNT\n" +
                "    FROM NonconformBase\n" +
                "    GROUP BY \n" +
                "        WORK_ORDER,\n" +
                "        BUSINESS_UNIT,\n" +
                "        OPERATION_CODE,\n" +
                "        STEP_ORDER,\n" +
                "        STEP_ORDER_SUB\n" +
                "),");
        sb.append("MinStepSN AS (\n" +
                "    SELECT \n" +
                "        OPERATION_CODE,\n" +
                "        STEP_ORDER,\n" +
                "        STEP_ORDER_SUB,\n" +
                "        WORK_ORDER,\n" +
                "        BUSINESS_UNIT,\n" +
                "        MIN(STEP_SN) as MIN_SN\n" +
                "    FROM G_WORK_ORDER_OPERATION_STEPS " + lockString + "\n" +
                "    GROUP BY \n" +
                "        OPERATION_CODE,\n" +
                "        STEP_ORDER,\n" +
                "        STEP_ORDER_SUB,\n" +
                "        WORK_ORDER,\n" +
                "        BUSINESS_UNIT\n" +
                "),\n");
        sb.append("BatchRecords AS (\n" +
                "    SELECT \n" +
                "        SNSN,\n" +
                "        BUSINESS_UNIT,\n" +
                "        COALESCE(SUM(quantity),0) AS totalQuantity\n" +
                "    FROM SFE_BATCH_RECORDS " + lockString + "\n" +
                "    GROUP BY \n" +
                "        SNSN,\n" +
                "        BUSINESS_UNIT\n" +
                "),\n");
   sb.append(codeMaintenanceUtilDAO.getNcCountsSubQuerySql(true, "OpenNcCountsStep"));

    }

    private void addWoOpStepItemsSubQueriesJoin(StringBuilder sb) {
        sb.append("LEFT JOIN IpCompletedQty ipq ON\n" +
                "    ipq.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
                "    AND ipq.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
                "    AND ipq.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
                "    AND ipq.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
                "    AND ipq.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n");
        sb.append("LEFT JOIN PrevFailedCount pfc ON\n" +
                "    pfc.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
                "    AND pfc.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
                "    AND pfc.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
                "    AND pfc.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
                "    AND pfc.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n");
        sb.append("LEFT JOIN NonconformCounts nc ON\n" +
                "    nc.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
                "    AND nc.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n" +
                "    AND nc.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
                "    AND nc.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
                "    AND nc.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n");
        sb.append(codeMaintenanceUtilDAO.getNcCountsJoinSql(true, "OpenNcCountsStep"));
        sb.append("LEFT JOIN MinStepSN msn ON\n" +
                "    msn.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
                "    AND msn.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
                "    AND msn.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
                "    AND msn.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
                "    AND msn.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n");
        sb.append("LEFT JOIN BatchRecords br ON\n" +
                "    msn.MIN_SN = br.SNSN\n" +
                "    AND msn.BUSINESS_UNIT IN (:businessUnitList)\n");

    }

    public List<GWorkOrders> getWorkOrders(List<String> businessUnits, String workOrder, String partNumber, String lotCode) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if (!isNullorEmpty(workOrder)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        }
        if (!isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        if (!isNullorEmpty(lotCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lotCode", lotCode));
        }
        return queryList(GWorkOrders.class, conditions);
    }

    public List<GWorkOrdersAudit> getApprovedWorkOrdersAudits(String workOrder, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "planApprovalStatus", "APPROVED"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "workOrderRevision"));
        return queryList(GWorkOrdersAudit.class, conditions, orders);
    }

    private String getStepCompositeKey() {
        List<String> pkList = new ArrayList<>(Arrays.asList(
                "G_WORK_ORDER_OPERATION_STEPS.STEP_SN",
                "G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT",
                "sbr.BATCH_NUMBER"
        ));


        return getNestedConcatString(pkList, "'|'").toString();
    }

    private void getQueryStringWorkOrder(String aliasName, StringBuilder sb) {
        List<String> columns = getWorkOrderColumnNames();
        for (int i = 0; i < columns.size(); i++) {
            String column = columns.get(i);
            sb.append(aliasName).append(".").append(column);
            
            // Add comma and newline for all columns except the last one
            if (i < columns.size() - 1) {
                sb.append(", \n");
            } else {
                sb.append(" \n");
            }
        }
    }

    /**
     * Returns the list of work order column names used in SQL queries.
     * This is the single source of truth for all work order columns.
     * 
     * @return List of work order column names in the order they should appear in SQL
     */
    private List<String> getWorkOrderColumnNames() {
        return Arrays.asList(
            "PART_NUMBER", "PART_REVISION", "WORK_ORDER_STATUS", "PRIORITY", "SN_PATTERN",
            "ADDDATE", "JOBDATE", "PROJECT", "CONTRACT", "SCH_COMPLETE_DATE", "PLANNER",
            "SUBJOB_NUM", "CUSTOMER_ID", "WO_OFFSET", "PART_STD_COST", "ACTUAL_COST",
            "TOTAL_INCURRED_COST", "WORK_ORDER_TYPE", "ACCT_CLASS_CODE", "CONFIG_EFF_DATE",
            "BOM_CONFIG_ID", "PRODUCT_GROUP", "PRODUCT_SUBGROUP", "FRACAS_IDENTIFIER",
            "WORK_SUPERVISOR", "TEMPLATE_ROUTE_CODE_USED", "TEMPLATE_ROUTE_REV_USED",
            "TEMPLATE_ROUTE_NUMBER_USED", "WO_ROUTING_TEMPLATE", "WO_ROUTING_TEMPLATE_REV",
            "WHO_MODIFIED_ROUTING", "DATE_MODIFIED_ROUTING", "ROUTING_FROM_HOST",
            "MRP_ROUTE_REV", "REPAIR_NUMBER", "ROUTE_RELEASED", "PART_IS_ON_HOLD",
            "PART_DESC", "WORK_ORDER_NOTE_MTSN", "TRACE_BY_SERIAL_NUMBER", "WO_SERIAL_COUNT",
            "WAREHOUSE", "FACTORY_CODE", "ATTACHMENT_GRP", "PART_FAMILY", "COMM_REF_NUM",
            "PART_CRITICALITY_CODE", "MSL_LEVEL", "UNIT_OF_MEASURE", "MANUFACTURING_PLAN_REQUIRED",
            "PROJECT_ID", "TASK_ID", "PLANNING_GROUP", "TASK_NAME", "ALTERNATE", "LOT_CODE",
            "PRIORITY_RATING", "PRIORITY_SEQUENCE", "HOST_WORK_ORDER_PRIORITY", "HOLD_STEP_ORDER",
            "HOLD_STEP_ORDER_SUB", "SHOP_FLOOR_HEADER_MTSN", "SHOP_FLOOR_HEADER_ATTACH_GRP",
            "SHOP_FLOOR_HEADER_ENABLE", "ROUTE_NUMBER", "PROJECT_DESC", "NEXT_OPERATION",
            "LAST_OPERATION", "NEXT_OPERATION_STEP_ORDER", "NEXT_OPERATION_STEP_ORDER_SUB",
            "CHANGE_COMMENTS_MTSN", "ATTACH_GRP_CHANGE_COMMENTS"
        );
    }

    /**
     * Adjusts filter strings to use proper table aliases instead of hardcoded table names.
     * This method replaces table.column references with alias.column references to work with CTE structures.
     * This fixes "multi-part identifier could not be bound" errors when using CTEs.
     *
     * @param aliasName The alias name to replace table names with (e.g., "WO")
     * @param filterString The original filter string containing table.column references
     * @return The adjusted filter string with correct table aliases
     */
    private String adjustFilterStringTableAlias(String aliasName, String filterString) {
        if (filterString == null || filterString.isEmpty()) {
            return filterString;
        }

        // Get the list of work order columns
        List<String> workOrderColumns = getWorkOrderColumnNames();
        
        String adjustedFilterString = filterString;

        // Replace table.column with alias.column if column exists in getWorkOrderColumnNames
        for (String column : workOrderColumns) {
            // Find any table.column pattern and replace table with alias
            String pattern = "\\b\\w+\\." + column + "\\b";
            String replacement = aliasName + "." + column;
            
            // Case-insensitive replacement
            adjustedFilterString = adjustedFilterString.replaceAll(
                    "(?i)" + pattern,
                    replacement
            );
        }

        return adjustedFilterString;
    }

    /**
     * Ensures that when elapsedTime or remainingTime are requested, their required
     * dependency columns (startTime, endTime, duration) are also added to customDataColumns
     * so they can be joined and referenced in SQL calculations.
     *
     * Dependencies:
     * - elapsedTime: startTime, endTime
     * - remainingTime: startTime, endTime, duration
     *
     * @param allColumns All columns requested in the query (from filter/sort/select)
     * @param customDataColumns Set of custom data columns to be joined (will be modified)
     */
    private void ensureTimeCalculationColumnsPresent(Set<String> allColumns, Set<String> customDataColumns) {
        // Check if calculated time columns are requested in the original request
        if (allColumns.contains("elapsedTime") || allColumns.contains("remainingTime")) {
            // Add all dependencies (startTime, endTime, duration)
            // This covers both elapsedTime (needs startTime, endTime) and
            // remainingTime (needs startTime, endTime, duration)
            customDataColumns.add("startTime");
            customDataColumns.add("endTime");
            customDataColumns.add("duration");
            logger.debug("SFE Pagination - Added time calculation column dependencies: startTime, endTime, duration");
        }
    }

    /**
     * Generates SQL expression for ELAPSED_TIME calculation for filtering.
     * Uses table aliases: scds_startTime and scds_endTime (inside CTE where tables are joined).
     */
    private String getElapsedTimeSqlExpressionForFilter() {
        String dbType = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL) ? "MSSQL" : "ORACLE";

        if ("MSSQL".equals(dbType)) {
            return """
                CASE
                    WHEN scds_endTime.ELEMENT_VALUE IS NOT NULL AND scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN DATEDIFF(MINUTE, CONVERT(DATETIME, scds_startTime.ELEMENT_VALUE, 120), CONVERT(DATETIME, scds_endTime.ELEMENT_VALUE, 120))
                    WHEN scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN DATEDIFF(MINUTE, CONVERT(DATETIME, scds_startTime.ELEMENT_VALUE, 120), GETDATE())
                    ELSE 0
                END
                """;
        } else {
            return """
                CASE
                    WHEN scds_endTime.ELEMENT_VALUE IS NOT NULL AND scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN ROUND((TO_DATE(scds_endTime.ELEMENT_VALUE, 'YYYY-MM-DD HH24:MI:SS') - TO_DATE(scds_startTime.ELEMENT_VALUE, 'YYYY-MM-DD HH24:MI:SS')) * 24 * 60)
                    WHEN scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN ROUND((SYSDATE - TO_DATE(scds_startTime.ELEMENT_VALUE, 'YYYY-MM-DD HH24:MI:SS')) * 24 * 60)
                    ELSE 0
                END
                """;
        }
    }

    /**
     * Generates SQL expression for ELAPSED_TIME calculation for sorting.
     * Uses column aliases: PR.cd_startTime and PR.cd_endTime (in final result set).
     */
    private String getElapsedTimeSqlExpressionForSort() {
        String dbType = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL) ? "MSSQL" : "ORACLE";

        if ("MSSQL".equals(dbType)) {
            return """
                CASE
                    WHEN PR.cd_endTime IS NOT NULL AND PR.cd_startTime IS NOT NULL
                        THEN DATEDIFF(MINUTE, CONVERT(DATETIME, PR.cd_startTime, 120), CONVERT(DATETIME, PR.cd_endTime, 120))
                    WHEN PR.cd_startTime IS NOT NULL
                        THEN DATEDIFF(MINUTE, CONVERT(DATETIME, PR.cd_startTime, 120), GETDATE())
                    ELSE 0
                END
                """;
        } else {
            return """
                CASE
                    WHEN PR.cd_endTime IS NOT NULL AND PR.cd_startTime IS NOT NULL
                        THEN ROUND((TO_DATE(PR.cd_endTime, 'YYYY-MM-DD HH24:MI:SS') - TO_DATE(PR.cd_startTime, 'YYYY-MM-DD HH24:MI:SS')) * 24 * 60)
                    WHEN PR.cd_startTime IS NOT NULL
                        THEN ROUND((SYSDATE - TO_DATE(PR.cd_startTime, 'YYYY-MM-DD HH24:MI:SS')) * 24 * 60)
                    ELSE 0
                END
                """;
        }
    }

    /**
     * Generates SQL expression for REMAINING_TIME calculation for filtering.
     * Uses table aliases: scds_duration and scds_startTime (inside CTE where tables are joined).
     */
    private String getRemainingTimeSqlExpressionForFilter() {
        String elapsedExpr = getElapsedTimeSqlExpressionForFilter();
        String dbType = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL) ? "MSSQL" : "ORACLE";

        if ("MSSQL".equals(dbType)) {
            return """
                CASE
                    WHEN scds_duration.ELEMENT_VALUE IS NOT NULL AND scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN CASE WHEN (CAST(scds_duration.ELEMENT_VALUE AS BIGINT) - (%s)) < 0 THEN 0 ELSE (CAST(scds_duration.ELEMENT_VALUE AS BIGINT) - (%s)) END
                    ELSE 0
                END
                """.formatted(elapsedExpr, elapsedExpr);
        } else {
            return """
                CASE
                    WHEN scds_duration.ELEMENT_VALUE IS NOT NULL AND scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN GREATEST(TO_NUMBER(scds_duration.ELEMENT_VALUE) - (%s), 0)
                    ELSE 0
                END
                """.formatted(elapsedExpr);
        }
    }

    /**
     * Generates SQL expression for REMAINING_TIME calculation for sorting.
     * Uses column aliases: PR.cd_duration and PR.cd_startTime (in final result set).
     */
    private String getRemainingTimeSqlExpressionForSort() {
        String elapsedExpr = getElapsedTimeSqlExpressionForSort();
        String dbType = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL) ? "MSSQL" : "ORACLE";

        if ("MSSQL".equals(dbType)) {
            return """
                CASE
                    WHEN PR.cd_duration IS NOT NULL AND PR.cd_startTime IS NOT NULL
                        THEN CASE WHEN (CAST(PR.cd_duration AS BIGINT) - (%s)) < 0 THEN 0 ELSE (CAST(PR.cd_duration AS BIGINT) - (%s)) END
                    ELSE 0
                END
                """.formatted(elapsedExpr, elapsedExpr);
        } else {
            return """
                CASE
                    WHEN PR.cd_duration IS NOT NULL AND PR.cd_startTime IS NOT NULL
                        THEN GREATEST(TO_NUMBER(PR.cd_duration) - (%s), 0)
                    ELSE 0
                END
                """.formatted(elapsedExpr);
        }
    }

    /**
     * Replaces #elapsedTime and #remainingTime placeholders in filter strings.
     * Uses scds_* table aliases (for filtering inside CTE where tables are joined).
     */
    private String applyTimeCalculationReplacementsForFilter(String sqlString) {
        if (sqlString == null || sqlString.isEmpty()) {
            return sqlString;
        }

        String result = sqlString;

        // Replace #elapsedTime with calculation expression
        if (result.contains("#elapsedTime")) {
            String elapsedExpr = getElapsedTimeSqlExpressionForFilter();
            result = result.replace("#elapsedTime", "(" + elapsedExpr.trim() + ")");
            logger.debug("SFE Pagination - Replaced #elapsedTime in filter with calculated expression");
        }

        // Replace #remainingTime with calculation expression
        if (result.contains("#remainingTime")) {
            String remainingExpr = getRemainingTimeSqlExpressionForFilter();
            result = result.replace("#remainingTime", "(" + remainingExpr.trim() + ")");
            logger.debug("SFE Pagination - Replaced #remainingTime in filter with calculated expression");
        }

        return result;
    }

    /**
     * Replaces #elapsedTime and #remainingTime placeholders in sort strings.
     * Uses PR.CD_* column aliases (for sorting in final result set).
     */
    private String applyTimeCalculationReplacementsForSort(String sqlString) {
        if (sqlString == null || sqlString.isEmpty()) {
            return sqlString;
        }

        String result = sqlString;

        // Replace #elapsedTime with calculation expression
        if (result.contains("#elapsedTime")) {
            String elapsedExpr = getElapsedTimeSqlExpressionForSort();
            result = result.replace("#elapsedTime", "(" + elapsedExpr.trim() + ")");
            logger.debug("SFE Pagination - Replaced #elapsedTime in sort with calculated expression");
        }

        // Replace #remainingTime with calculation expression
        if (result.contains("#remainingTime")) {
            String remainingExpr = getRemainingTimeSqlExpressionForSort();
            result = result.replace("#remainingTime", "(" + remainingExpr.trim() + ")");
            logger.debug("SFE Pagination - Replaced #remainingTime in sort with calculated expression");
        }

        return result;
    }
}
