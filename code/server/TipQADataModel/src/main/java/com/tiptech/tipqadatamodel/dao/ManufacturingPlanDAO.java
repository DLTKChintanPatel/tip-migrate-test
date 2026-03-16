// LINT_TAG 3922AC8466FBD8444599BA0A6B41A75FEAF01C20849F1ACCE7CBA2B315C5A2EE
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlanAudit;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationExt;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import com.tiptech.tipqadatamodel.domain.GPlanApprTypeApprGrp;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersAudit;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import jakarta.persistence.Tuple;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;


@Repository(value = "ManufacturingPlanDAO")
@Transactional
public class ManufacturingPlanDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(ManufacturingPlanDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    private SnSpecInstDAO snSpecInstDAO;
    
    @Autowired
    private GRouteCodeDAO routeCodeDAO;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private CustomElementDAO customElementDao;
    
    public List<ManufacturingPlanDTO> getManufacturingPlanQueryList(QueryOptionsDTO qOptions, String rStatus, String businessUnit, List<String> businessUnitList, String radio, int limit) {
        StringBuilder sql = new StringBuilder(4096);
        addManufacturingPlanQuerySelectString(sql);
        
        for(SelectDTO s : qOptions.getSelects()) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");
        
        sql.append("        FROM G_MANUFACTURING_PLAN");
        addManufacturingPlanDTOAllRevJoinString(sql);
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }
        
        sql.append("        WHERE G_MANUFACTURING_PLAN.BUSINESS_UNIT = :businessUnit \n");
        sql.append("        AND G_MANUFACTURING_PLAN.R_STATUS = :rStatus  \n");
        if("latestWip".equals(radio)){
            sql.append("  AND G_MANUFACTURING_PLAN.PLAN_REVISION = (SELECT MAX(PLAN_REVISION) FROM G_MANUFACTURING_PLAN P2 WHERE P2.BUSINESS_UNIT = G_MANUFACTURING_PLAN.BUSINESS_UNIT AND P2.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER)  \n");
        } else if("latestAppr".equals(radio)){
            sql.append("  AND G_MANUFACTURING_PLAN.PLAN_REVISION = (SELECT MAX(PLAN_REVISION) FROM G_MANUFACTURING_PLAN P2 WHERE P2.BUSINESS_UNIT = G_MANUFACTURING_PLAN.BUSINESS_UNIT AND P2.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER AND P2.PLAN_APPROVAL_STATUS = 'APPROVED') \n");
        }
//        else if("all".equals(radio)){
//            Do nothing this is already what is happening without radio select
//        }
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        sql.append("ORDER BY G_MANUFACTURING_PLAN.PLAN_NUMBER ASC, G_MANUFACTURING_PLAN.PLAN_REVISION DESC ");
        logger.debug(sql.toString());
                
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("rStatus", rStatus);
        query.setParameterList("businessUnitList", businessUnitList);
        if (limit > 0) {
            query.setMaxResults(limit);
        }
        
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        List<ManufacturingPlanDTO> response = new ArrayList();
        queryResponse.stream().map((element) -> new ManufacturingPlanDTO(element)).forEachOrdered((manufacturingPlanDTO) -> {
            response.add(manufacturingPlanDTO);
        });
        
        return response;
    }
    
    public ManufacturingPlanDTO getLatestManufacturingPlan(long planNumber, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(4096);
        addManufacturingPlanDTOSelectString(sql);
        sql.append("        FROM G_MANUFACTURING_PLAN");
        addManufacturingPlanDTOJoinString(sql);
        sql.append("        WHERE G_MANUFACTURING_PLAN.BUSINESS_UNIT = :businessUnit");
        sql.append("        AND G_MANUFACTURING_PLAN.PLAN_NUMBER = :planNumber");
        sql.append("        ORDER BY G_MANUFACTURING_PLAN.PLAN_REVISION DESC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("planNumber", planNumber);
        query.setParameter("businessUnitList", businessUnitList);
        
        List<Objects[]> elements = query.list();
        
        ManufacturingPlanDTO manufacturingPlan = null;
        if(elements != null && elements.size() > 0) {
            manufacturingPlan = new ManufacturingPlanDTO(elements.get(0));
        }
        
        return manufacturingPlan;
    }
    
    public List<GManufacturingPlan> getManufacturingPlans(Long planNumber, Long planRevision, String partNumber, String rStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList();
        if(planNumber != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        }
        
        if(planRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        }
        if(!isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        if(!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));

        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        return queryList(GManufacturingPlan.class, conditions);
    }

    public List<GManufacturingPlan> getManufacturingPlans(Long planNumber, Long planRevision, String partNumber, String partRevision, String routingRevision, String alternate, String planningApprovalType, String rStatus, List<String> businessUnitList, Long routeNumber) {
        return getManufacturingPlans(planNumber, planRevision, partNumber, partRevision, routingRevision, alternate, planningApprovalType, rStatus, businessUnitList, null, false, false, routeNumber);
    }

    public List<GManufacturingPlan> getManufacturingPlans(Long planNumber, Long planRevision, String partNumber, String partRevision, String routingRevision, String alternate, String planningApprovalType, String rStatus, List<String> businessUnitList,
                                                          String planApprovalStatus, boolean fetchLatestRevision, boolean ignoreFirstPlanRevisionForCm, Long routeNumber) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(4096);
        addGManufacturingPlanDomainSelectString(sql);

        sql.append(" FROM G_MANUFACTURING_PLAN gmp \n");
        sql.append("WHERE gmp.BUSINESS_UNIT in (:businessUnitList)\n");

        addConditionalChecksForGetManufacturingPlan(sql, planNumber, planRevision, partNumber, partRevision, routingRevision, alternate, planningApprovalType,
                rStatus, planApprovalStatus, fetchLatestRevision, ignoreFirstPlanRevisionForCm, routeNumber);

        NativeQuery query = session.createNativeQuery(sql.toString(), GManufacturingPlan.class);

        populateParametersForGetMfgPlanSql(query, planNumber, planRevision, partNumber, partRevision, routingRevision, alternate, planningApprovalType,
                rStatus, businessUnitList, planApprovalStatus, routeNumber);

        return query.list();
    }

    private void populateParametersForGetMfgPlanSql(NativeQuery query, Long planNumber, Long planRevision, String partNumber, String partRevision, String routingRevision, String alternate, String planningApprovalType, String rStatus, List<String> businessUnitList,
                                                    String planApprovalStatus, Long routeNumber) {
        query.setParameterList("businessUnitList", businessUnitList);
        if(planNumber != null) {
            query.setParameter("planNumber", planNumber);
        }

        if(planRevision != null) {
            query.setParameter("planRevision", planRevision);
        }
        if(!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullorEmpty(partRevision)) {
            query.setParameter("partRevision", partRevision);
        }
        if(!isNullorEmpty(routingRevision)) {
            query.setParameter("routingRevision", routingRevision);
        }
        if(!isNullorEmpty(alternate)) {
            query.setParameter("alternate", alternate);
        }
        if(!isNullorEmpty(planningApprovalType)) {
            query.setParameter("planningApprovalType", planningApprovalType);
        }
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
        if(!isNullorEmpty(planApprovalStatus)) {
            query.setParameter("planApprovalStatus", planApprovalStatus);
        }
        if(routeNumber != null) {
            query.setParameter("routeNumber", routeNumber);
        }
    }

    private void addConditionalChecksForGetManufacturingPlan(StringBuilder sql, Long planNumber, Long planRevision, String partNumber, String partRevision, String routingRevision, String alternate, String planningApprovalType, String rStatus,
                                                             String planApprovalStatus, boolean fetchLatestRevision, boolean ignoreFirstPlanRevisionForCm, Long routeNumber) {
        if(planNumber != null) {
            sql.append(" AND gmp.PLAN_NUMBER = :planNumber");
        }

        if(planRevision != null) {
            sql.append(" AND gmp.PLAN_REVISION = :planRevision");
        }
        if(!isNullorEmpty(partNumber)) {
            if(partNumber.contains("%") || partNumber.contains("_")) {
                sql.append(" AND gmp.PART_NUMBER LIKE :partNumber");
            } else {
                sql.append(" AND gmp.PART_NUMBER = :partNumber");
            }
        }
        if(!isNullorEmpty(partRevision)) {
            if(partRevision.contains("%") || partRevision.contains("_")) {
                sql.append(" AND gmp.PART_REVISION LIKE :partRevision");
            } else {
                sql.append(" AND gmp.PART_REVISION = :partRevision");
            }
        }
        if(!isNullorEmpty(routingRevision)) {
            if(routingRevision.contains("%") || routingRevision.contains("_")) {
                sql.append(" AND gmp.ROUTING_REVISION LIKE :routingRevision");
            } else {
                sql.append(" AND gmp.ROUTING_REVISION = :routingRevision");
            }
        }
        if(!isNullorEmpty(alternate)) {
            if(alternate.contains("%") || alternate.contains("_")) {
                sql.append(" AND gmp.ALTERNATE LIKE :alternate");
            } else {
                sql.append(" AND gmp.ALTERNATE = :alternate");
            }
        }
        if(!isNullorEmpty(planningApprovalType)) {
            if(planningApprovalType.contains("%") || planningApprovalType.contains("_")) {
                sql.append(" AND gmp.PLANNING_APPROVAL_TYPE LIKE :planningApprovalType");
            } else {
                sql.append(" AND gmp.PLANNING_APPROVAL_TYPE = :planningApprovalType");
            }
        }
        if(routeNumber != null) {
            sql.append(" AND gmp.ROUTE_NUMBER = :routeNumber");
        }
        if(!isNullorEmpty(rStatus)) {
            sql.append(" AND gmp.R_STATUS = :rStatus");
        }
        if(!isNullorEmpty(planApprovalStatus)) {
            sql.append(" AND gmp.PLAN_APPROVAL_STATUS = :planApprovalStatus");
        }
        if(fetchLatestRevision) {
            sql.append(" AND  gmp.PLAN_REVISION = (\n");
            sql.append(" SELECT MAX(PLAN_REVISION)\n");
            sql.append(" FROM G_MANUFACTURING_PLAN gmp2\n");
            sql.append(" WHERE gmp.PLAN_NUMBER = gmp2.PLAN_NUMBER\n");
            sql.append(" and gmp.BUSINESS_UNIT = gmp2.BUSINESS_UNIT)\n");
        }
        if(ignoreFirstPlanRevisionForCm) {
            sql.append("  AND gmp.PLAN_REVISION > 1\n");
            sql.append(" AND gmp.CM_RECORD_PK IS NULL\n");
        }
        sql.append(" ORDER BY gmp.PART_NUMBER ASC\n");
    }

    private void addGManufacturingPlanDomainSelectString(StringBuilder sql) {
        sql.append("SELECT gmp.G_MANUFACTURING_PLAN_PK ,\n");
        sql.append("gmp.PLAN_NUMBER,\n");
        sql.append("gmp.PLAN_REVISION,\n");
        sql.append("gmp.PART_NUMBER,\n");
        sql.append("gmp.PART_REVISION,\n");
        sql.append("gmp.PRIOR_PLAN_ON_HOLD,\n");
        sql.append("gmp.AUDIT_REVISION,\n");
        sql.append("gmp.R_STATUS,\n");
        sql.append("gmp.CHANGE_COMMENTS_MTSN,\n");
        sql.append("gmp.CHANGE_COMMENTS_ATTACHMENT_GRP,\n");
        sql.append("gmp.PLAN_COMMENTS_MTSN,\n");
        sql.append("gmp.PLAN_COMMENTS_ATTACHMENT_GRP,\n");
        sql.append("gmp.APPROVAL_MTSN,\n");
        sql.append("gmp.ATTACH_GRP_APPR,\n");
        sql.append("gmp.BUSINESS_UNIT,\n");
        sql.append("gmp.PLAN_APPROVAL_STATUS,\n");
        sql.append("gmp.PLANNING_APPROVAL_TYPE,\n");
        sql.append("gmp.PLANNING_TYPE,\n");
        sql.append("gmp.WHO_MODIFIED,\n");
        sql.append("gmp.DATE_MODIFIED,\n");
        sql.append("gmp.ALTERNATE,\n");
        sql.append("gmp.ROUTING_REVISION,\n");
        sql.append("gmp.CM_RECORD_PK,\n");
        sql.append("gmp.SHOP_FLOOR_HEADER_MTSN,\n");
        sql.append("gmp.SHOP_FLOOR_HEADER_ATTACH_GRP,\n");
        sql.append("gmp.SHOP_FLOOR_HEADER_ENABLE,\n");
        sql.append("gmp.ROUTE_NUMBER\n");
    }
    
     private void addManufacturingPlanDTOSelectString(StringBuilder sql) {
        sql.append("SELECT DISTINCT G_MANUFACTURING_PLAN.G_MANUFACTURING_PLAN_PK,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_NUMBER,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_REVISION,");
        sql.append("        G_MANUFACTURING_PLAN.PART_NUMBER,");
        sql.append("        G_MANUFACTURING_PLAN.PART_REVISION,");
        sql.append("        G_MANUFACTURING_PLAN.PRIOR_PLAN_ON_HOLD,");
        sql.append("        G_MANUFACTURING_PLAN.AUDIT_REVISION,");
        sql.append("        G_MANUFACTURING_PLAN.R_STATUS,");
        sql.append("        G_MANUFACTURING_PLAN.CHANGE_COMMENTS_MTSN,");
        sql.append("        G_MANUFACTURING_PLAN.CHANGE_COMMENTS_ATTACHMENT_GRP,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_COMMENTS_MTSN,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_COMMENTS_ATTACHMENT_GRP,");
        sql.append("        G_MANUFACTURING_PLAN.BUSINESS_UNIT,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS,");
        sql.append("        G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE,");
        sql.append("        G_MANUFACTURING_PLAN.PLANNING_TYPE,");
        sql.append("        G_MANUFACTURING_PLAN.WHO_MODIFIED,");
        sql.append("        G_MANUFACTURING_PLAN.DATE_MODIFIED,");
        sql.append("        G_MANUFACTURING_PLAN.ALTERNATE,");
        sql.append("        G_MANUFACTURING_PLAN.ROUTING_REVISION,");
        sql.append("        G_MANUFACTURING_PLAN2.LATEST_PLAN_REVISION,");
        sql.append("        G_ITEM_MASTER.PART_DESC,");
        sql.append("        G_ITEM_MASTER.PART_PLANNER,");
        sql.append("        G_ITEM_MASTER.PART_GROUP,");
        sql.append("        G_ITEM_MASTER.PROD_GROUP,");
        sql.append("        G_ITEM_MASTER.MODEL_NUMBER,");
        sql.append("        G_ITEM_MASTER.COMM_REF_NUM,");
        sql.append("        G_ITEM_MASTER.MSDS_NUMBER,");
        sql.append("        G_ROUTE_CODE.ROUTE_CODE,");
        sql.append("        G_ROUTE_CODE.ROUTE_NUMBER ROUTE_NUMBER_OF_ROUTING,");
         sql.append("       G_MANUFACTURING_PLAN.CM_RECORD_PK, ");
         sql.append("       CM_RECORD.CMNUMBER, \n");
         sql.append("       CM_RECORD.CM_DATE_CREAT, \n");
         sql.append("       CM_RECORD.CM_STATUS, \n");
         sql.append("       CM_RECORD.PROCESS_DATE_CLS, \n");
         sql.append("       G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_MTSN, \n");
         sql.append("       G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_ATTACH_GRP, \n");
         sql.append("       G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_ENABLE, \n");
         sql.append("       G_MANUFACTURING_PLAN.ROUTE_NUMBER, \n");
         sql.append("       G_MANUFACTURING_PLAN.ATTACH_GRP_APPR, \n");
         sql.append("       G_MANUFACTURING_PLAN.APPROVAL_MTSN \n");
    }
     
    private void addManufacturingPlanQuerySelectString(StringBuilder sql) {
        sql.append("SELECT DISTINCT G_MANUFACTURING_PLAN.G_MANUFACTURING_PLAN_PK, \n");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_NUMBER, \n");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_REVISION, \n");
        sql.append("        G_MANUFACTURING_PLAN.PART_NUMBER, \n");
        sql.append("        G_MANUFACTURING_PLAN.PART_REVISION, \n");
        sql.append("        G_MANUFACTURING_PLAN.PRIOR_PLAN_ON_HOLD, \n");
        sql.append("        G_MANUFACTURING_PLAN.AUDIT_REVISION, \n");
        sql.append("        G_MANUFACTURING_PLAN.R_STATUS, \n");
        sql.append("        G_MANUFACTURING_PLAN.CHANGE_COMMENTS_MTSN, \n");
        sql.append("        G_MANUFACTURING_PLAN.CHANGE_COMMENTS_ATTACHMENT_GRP, \n");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_COMMENTS_MTSN, \n");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_COMMENTS_ATTACHMENT_GRP, \n");
        sql.append("        G_MANUFACTURING_PLAN.BUSINESS_UNIT, \n");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS, \n");
        sql.append("        G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE, \n");
        sql.append("        G_MANUFACTURING_PLAN.PLANNING_TYPE, \n");
        sql.append("        G_MANUFACTURING_PLAN.WHO_MODIFIED, \n");
        sql.append("        G_MANUFACTURING_PLAN.DATE_MODIFIED, \n");
        sql.append("        G_MANUFACTURING_PLAN.ALTERNATE, \n");
        sql.append("        G_MANUFACTURING_PLAN.ROUTING_REVISION, \n");
        sql.append("        (SELECT MAX(PLAN_REVISION) FROM G_MANUFACTURING_PLAN P2 ");
        sql.append("WHERE P2.BUSINESS_UNIT = G_MANUFACTURING_PLAN.BUSINESS_UNIT "); 
        sql.append("AND P2.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER) AS LATEST_PLAN_REVISION, \n");
        sql.append("        G_ITEM_MASTER.PART_DESC, \n");
        sql.append("        G_ITEM_MASTER.PART_PLANNER, \n");
        sql.append("        G_ITEM_MASTER.PART_GROUP, \n");
        sql.append("        G_ITEM_MASTER.PROD_GROUP, \n");
        sql.append("        G_ITEM_MASTER.MODEL_NUMBER, \n");
        sql.append("        G_ITEM_MASTER.COMM_REF_NUM, \n");
        sql.append("        G_ITEM_MASTER.MSDS_NUMBER, \n");
        sql.append("        G_ROUTE_CODE.ROUTE_CODE, \n");
        sql.append("        G_ROUTE_CODE.ROUTE_NUMBER ROUTE_NUMBER_OF_ROUTING,");
        sql.append("        G_MANUFACTURING_PLAN.CM_RECORD_PK, ");
        sql.append("        CM_RECORD.CMNUMBER, \n");
        sql.append("        CM_RECORD.CM_DATE_CREAT, \n");
        sql.append("        CM_RECORD.CM_STATUS, \n");
        sql.append("        CM_RECORD.PROCESS_DATE_CLS, \n");
        sql.append("        G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_MTSN, \n");
        sql.append("        G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_ATTACH_GRP, \n");
        sql.append("        G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_ENABLE, \n");
        sql.append("        G_MANUFACTURING_PLAN.ROUTE_NUMBER, \n");
        sql.append("        G_MANUFACTURING_PLAN.ATTACH_GRP_APPR, \n");
        sql.append("        G_MANUFACTURING_PLAN.APPROVAL_MTSN \n");
    }
    
    private void addManufacturingPlanDTOAllRevJoinString(StringBuilder sql) {
        sql.append("        LEFT JOIN G_ITEM_MASTER ");
        sql.append("ON G_ITEM_MASTER.PART_NUMBER = G_MANUFACTURING_PLAN.PART_NUMBER ");
        sql.append("AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) \n");
        sql.append("        LEFT JOIN G_ROUTE_CODE ");
        sql.append("ON G_ROUTE_CODE.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER ");
        sql.append("AND G_ROUTE_CODE.PLAN_REVISION = G_MANUFACTURING_PLAN.PLAN_REVISION ");
        sql.append("AND G_ROUTE_CODE.R_STATUS = 'A' ");
        sql.append("AND G_ROUTE_CODE.BUSINESS_UNIT IN ( :businessUnitList ) \n");
        sql.append("LEFT JOIN CM_RECORD ");
        sql.append("ON CM_RECORD.CM_RECORD_PK = G_MANUFACTURING_PLAN.CM_RECORD_PK \n");
    }
    
    private void addManufacturingPlanDTOJoinString(StringBuilder sql) {
        sql.append("        INNER JOIN (SELECT PLAN_NUMBER, MAX(PLAN_REVISION) AS LATEST_PLAN_REVISION, BUSINESS_UNIT FROM G_MANUFACTURING_PLAN GROUP BY PLAN_NUMBER, BUSINESS_UNIT) G_MANUFACTURING_PLAN2");
        sql.append("        ON G_MANUFACTURING_PLAN.PLAN_NUMBER = G_MANUFACTURING_PLAN2.PLAN_NUMBER AND G_MANUFACTURING_PLAN.PLAN_REVISION = G_MANUFACTURING_PLAN2.LATEST_PLAN_REVISION");
        sql.append("        AND G_MANUFACTURING_PLAN.BUSINESS_UNIT = G_MANUFACTURING_PLAN2.BUSINESS_UNIT");
        sql.append("        LEFT JOIN G_ITEM_MASTER");
        sql.append("        ON G_ITEM_MASTER.PART_NUMBER = G_MANUFACTURING_PLAN.PART_NUMBER");
        sql.append("        AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        LEFT JOIN G_ROUTE_CODE");
        sql.append("        ON G_ROUTE_CODE.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER");
        sql.append("        AND G_ROUTE_CODE.PLAN_REVISION = G_MANUFACTURING_PLAN.PLAN_REVISION");
        sql.append("        AND G_ROUTE_CODE.R_STATUS = 'A'");
        sql.append("        AND G_ROUTE_CODE.BUSINESS_UNIT IN ( :businessUnitList ) \n");
        sql.append("        LEFT JOIN CM_RECORD ");
        sql.append("        ON CM_RECORD.CM_RECORD_PK = G_MANUFACTURING_PLAN.CM_RECORD_PK \n");
    }
    
    public List<ManufacturingPlanDTO> getManufacturingPlanForDashBoard(String respForAppr, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(4096);
        addManufacturingPlanDTOSelectString(sql);
        sql.append("        FROM G_MANUFACTURING_PLAN");
        addManufacturingPlanDTOJoinString(sql);
        sql.append("        INNER JOIN G_PLAN_APPR");
        sql.append("        ON G_MANUFACTURING_PLAN.PLAN_NUMBER = G_PLAN_APPR.PLAN_NUMBER");
        sql.append("        AND G_MANUFACTURING_PLAN.PLAN_REVISION = G_PLAN_APPR.PLAN_REVISION");
        sql.append("        AND G_MANUFACTURING_PLAN.BUSINESS_UNIT = G_PLAN_APPR.BUSINESS_UNIT");
        sql.append("        WHERE G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS != 'APPROVED'");
        sql.append("        AND G_PLAN_APPR.PLAN_ITEM IN ('PLAN HEADER', 'OPERATION CODE', 'INSTRUCTIONS', 'ROUTING')");
        sql.append("        AND G_MANUFACTURING_PLAN.BUSINESS_UNIT = :businessUnit");
        sql.append("        AND G_PLAN_APPR.APPROVEDBY").append(getCaseSensitiveCollation()).append("= :respForAppr ");
        sql.append("        AND G_PLAN_APPR.PLAN_APPROVAL_STATUS IS NULL");
        sql.append("        AND G_MANUFACTURING_PLAN.R_STATUS = 'A'");
        addManufacturingPlanDTOGroupByString(sql);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("respForAppr", respForAppr);

        List<Objects[]> elements = query.list();
        List<ManufacturingPlanDTO> manufacturingPlanList = new ArrayList();
        for(Object[] element : elements) {
            ManufacturingPlanDTO plan = new ManufacturingPlanDTO(element);
            manufacturingPlanList.add(plan);
        }
        
        return manufacturingPlanList;
    }
    
    public GManufacturingPlan getLatestManufacturingPlanByPlanNumber(Long planNumber, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(4096);
        sql.append(" SELECT A.* FROM G_MANUFACTURING_PLAN A  ");
        sql.append(" INNER JOIN ( ");
        sql.append(" SELECT MAX(PLAN_REVISION) PLAN_REVISION, PLAN_NUMBER, BUSINESS_UNIT FROM G_MANUFACTURING_PLAN ");
        sql.append(" GROUP BY PLAN_NUMBER, BUSINESS_UNIT ");
        sql.append(" ) B ");
        sql.append(" ON  ");
        sql.append(" A.PLAN_NUMBER = B.PLAN_NUMBER ");
        sql.append(" AND A.PLAN_REVISION = B.PLAN_REVISION ");
        sql.append(" AND A.BUSINESS_UNIT = B.BUSINESS_UNIT ");
        sql.append(" WHERE A.PLAN_NUMBER = :planNumber ");
        sql.append(" AND A.BUSINESS_UNIT IN ( :businessUnitList ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), GManufacturingPlan.class);
        query.setParameter("planNumber", planNumber);
        query.setParameterList("businessUnitList", businessUnitList);
        return (GManufacturingPlan) query.uniqueResult();
    }
    
    public long getNextManufacturingPlanNumber(String businessUnit) {
        ZNextId zNextId;
        zNextId = getNext("G_MANUFACTURING_PLAN", businessUnit, "PLAN_NUMBER");
        long planNumber = zNextId.getNextId();
        return planNumber;
    }
    
    public boolean saveOrUpdateManufacturingPlan(GManufacturingPlan manufacturingPlan, List<Object> additionalObjectsToSave){
        boolean isSuccess = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(manufacturingPlan);
            GManufacturingPlanAudit manufacturingPlanAudit = new GManufacturingPlanAudit();
            copyProperties(manufacturingPlan, manufacturingPlanAudit);
            session.save(manufacturingPlanAudit);
            if(additionalObjectsToSave != null) {
                additionalObjectsToSave.forEach((item) -> {
                    session.saveOrUpdate(item);
                });
            }
            tx.commit(); 
            isSuccess = true;
        } catch(Exception e) {
            if (tx != null) { 
                tx.rollback(); 
            } 
            throw e; 
        } finally {
            session.close();
        }
        
        return isSuccess;
    }
    
    public List<GManufacturingPlanAudit> getManufacturingPlanAuditList(long planNumber, long planRevision, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GManufacturingPlanAudit> manufacturingPlanAudits = queryList(GManufacturingPlanAudit.class, conditions);
        return manufacturingPlanAudits;
    }
    
    public GManufacturingPlan getPreviousApprovedManufacturingPlan(long planNumber, long planRevision, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("SELECT * FROM G_MANUFACTURING_PLAN");
        } else {
            sql.append("SELECT TOP 1 * FROM G_MANUFACTURING_PLAN");
        }
        
        sql.append("        WHERE PLAN_NUMBER = :planNumber");
        sql.append("        AND PLAN_REVISION < :planRevision");
        sql.append("        AND BUSINESS_UNIT = :businessUnit");
        sql.append("        AND PLAN_APPROVAL_STATUS = 'APPROVED'");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("    AND rownum = 1");
        }
        sql.append("        ORDER BY PLAN_REVISION DESC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), GManufacturingPlan.class);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        query.setParameter("businessUnit", businessUnit);
        GManufacturingPlan manufacturingPlan = (GManufacturingPlan) query.uniqueResult();
        return manufacturingPlan;
    }
    
    public GManufacturingPlan getManufacturingPlan(long planNumber, long planRevision, List<String> businessUnitlist, String planApprovalStatus) {
        Session session = sessionFactory.getCurrentSession();
        return getManufacturingPlan(planNumber, planRevision, businessUnitlist, planApprovalStatus, session);
    }

    public GManufacturingPlan getManufacturingPlan(long planNumber, long planRevision, List<String> businessUnitlist, String planApprovalStatus, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitlist));
        if (!isNullorEmpty(planApprovalStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planApprovalStatus", planApprovalStatus));
        }

        List<GManufacturingPlan> resultList = queryList(GManufacturingPlan.class, conditions, session);
        if (resultList.isEmpty()) {
            return null;
        }
        return resultList.stream()
                .filter(x -> x.getBusinessUnit().equals(businessUnitlist.get(0)))
                .findFirst().orElse(resultList.get(0));
    }
    
    public boolean cancelManufacturingPlanRevision(List<Object> objectToSaveOrUpdate, List<Object> objectToDelete, List<GOperation> operationCodes) {
        boolean isSuccess = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            
            if(objectToSaveOrUpdate != null) {
                objectToSaveOrUpdate.forEach(item -> {
                    session.saveOrUpdate(item);
                });
            }
            
            if(objectToDelete != null) {
                objectToDelete.forEach(item -> {
                    session.delete(item);
                });
            }
            
            for(GOperation operation : operationCodes) {
                session.saveOrUpdate(operation);
                GOperationExt ext = new GOperationExt();
                BeanUtils.copyProperties(operation, ext, new String[]{ "GOperationHistPk" });
                
                operation = getOperationByPlanNumber(session, operation.getOperationCode(), operation.getPlanNumber(), operation.getPlanRevision(), operation.getBusinessUnit());
                
                ext.setGOperationPk(operation.getGOperationPk());
                ext.setPlanNumber(operation.getPlanNumber());
                ext.setPlanRevision(operation.getPlanRevision());
                ext.setRevision(operation.getRevision());
                
                GOperationHist hist = new GOperationHist();
                BeanUtils.copyProperties(operation, hist, new String[]{ "GOperationHistPk" });
                
                session.save(ext);
                session.save(hist);
            }
            
            tx.commit();
        } catch(Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        
        return isSuccess;
    }
    
    public GOperation getOperationByPlanNumber(Session session, String operationCode, Long planNumber, Long planRevision, String businessUnit) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        return querySingle(session, GOperation.class, conditions);
    }


    public List<SnSpecInstructions> getSpecificInstructionWithFirstRevisionForPlan(long planNumber, long planRevision, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_SPEC_INSTRUCTIONS A");
        sql.append("        JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        WHERE A.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        AND EXT.PLAN_NUMBER = :planNumber");
        sql.append("        AND EXT.PLAN_REVISION = :planRevision");
        sql.append("        AND EXT.SPEC_INST_REV = 1");
        sql.append("        AND A.WORK_ORDER = 'N/A'");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnSpecInstructions.class);
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);

        List<SnSpecInstructions> specificInstructions = query.list();
        GManufacturingPlan manufacturingPlan = getManufacturingPlan(planNumber, planRevision, businessUnitList, null);
        if(specificInstructions != null && manufacturingPlan != null) {
            specificInstructions = specificInstructions
                    .stream()
                    .map(item -> {
                        item.setPlanNumber(manufacturingPlan.getPlanNumber());
                        item.setPlanRevision(manufacturingPlan.getPlanRevision());
                        item.setPlanApprovalStatus(manufacturingPlan.getPlanApprovalStatus());
                        item.setPlanningApprovalType(manufacturingPlan.getPlanningApprovalType());
                        return item;
                    })
                    .collect(Collectors.toList());
        }
        return specificInstructions;
    }
    
    public List<SnSpecInstructions> getSpecificInstructiosForPlan(long planNumber, long planRevision, List<String> businessUnitList, boolean filterWoAssociatedInstruction, String substituteWo) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_SPEC_INSTRUCTIONS A");
        sql.append("        LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        INNER JOIN (SELECT SPEC_INST_SN, BUSINESS_UNIT, MAX(SPEC_INST_REV)SPEC_INST_REV");
        sql.append("        FROM SN_SPEC_INSTRUCTIONS GROUP BY SPEC_INST_SN, BUSINESS_UNIT) B ");
        sql.append("        ON A.SPEC_INST_SN = B.SPEC_INST_SN");
        sql.append("        AND A.SPEC_INST_REV = B.SPEC_INST_REV");
        sql.append("        AND A.BUSINESS_UNIT = B.BUSINESS_UNIT");
        sql.append("        WHERE A.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        AND EXT.PLAN_NUMBER = :planNumber");
        sql.append("        AND EXT.PLAN_REVISION = :planRevision");
        if(filterWoAssociatedInstruction) {
            sql.append("        AND A.WORK_ORDER = '" + substituteWo +"'");    //Manufacturing plan report should not have work order specific instruction
        }
        sql.append("        AND A.R_STATUS = 'A' ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnSpecInstructions.class);
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        
        List<SnSpecInstructions> specificInstructions = query.list();
        return getSpecificInstructiosForPlan(specificInstructions, planNumber, planRevision, businessUnitList);
    }

    public List<SnSpecInstructions> getSpecificInstructiosForPlan (List<SnSpecInstructions> specificInstructions, long planNumber, long planRevision, List<String> businessUnitList) {
        GManufacturingPlan manufacturingPlan = getManufacturingPlan(planNumber, planRevision, businessUnitList, null);
        if(manufacturingPlan != null && specificInstructions != null) {
            specificInstructions = specificInstructions.stream()
                    .map(item -> {
                        item.setPlanNumber(manufacturingPlan.getPlanNumber());
                        item.setPlanRevision(manufacturingPlan.getPlanRevision());
                        item.setPlanApprovalStatus(manufacturingPlan.getPlanApprovalStatus());
                        item.setPlanningApprovalType(manufacturingPlan.getPlanningApprovalType());
                        return item;
                    })
                    .collect(Collectors.toList());
            for(SnSpecInstructions row: specificInstructions) {
                SnSpecInstructions instruction = snSpecInstDAO.getSpecificInstructionDetails(
                        row.getSpecInstSn(),
                        row.getBusinessUnit(),
                        null
                );
                BeanUtils.copyProperties(instruction, row);
            }
        }

        return specificInstructions;
    }

    public SnSpecInstructions getSnSpecificInstructionAtFirstRevision(SnSpecInstructions snSpecInstructions, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_SPEC_INSTRUCTIONS A");
        sql.append("        JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        WHERE A.BUSINESS_UNIT =  :businessUnit ");
        sql.append("        AND EXT.SPEC_INST_REV = 1");
        sql.append("        AND A.SPEC_INST_SN = :specInstSn");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnSpecInstructions.class);
        query.setParameter("businessUnit", snSpecInstructions.getBusinessUnit());
        query.setParameter("specInstSn", snSpecInstructions.getSpecInstSn());

        SnSpecInstructions specInstructions = (SnSpecInstructions) query.uniqueResult();
        GManufacturingPlan manufacturingPlan = getManufacturingPlan(snSpecInstructions.getPlanNumber(), snSpecInstructions.getPlanRevision(), businessUnitList, null);
        if(specInstructions != null && manufacturingPlan != null) {
            specInstructions.setPlanNumber(manufacturingPlan.getPlanNumber());
            specInstructions.setPlanRevision(manufacturingPlan.getPlanRevision());
            specInstructions.setPlanApprovalStatus(manufacturingPlan.getPlanApprovalStatus());
            specInstructions.setPlanningApprovalType(manufacturingPlan.getPlanningApprovalType());
        }
        return specInstructions;
    }
    
    public List<GManufacturingChangeRecord> getSummaryChangeEventRecord(Long planNumber, Long planRevision, List<String> businessUnitList, String changeEvent) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNullorEmpty(changeEvent)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "changeEvent", changeEvent));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        return queryList(GManufacturingChangeRecord.class, conditions);
    }

    public List<GManufacturingChangeRecord> getSummaryChangeEventRecord(Session session, Long planNumber, Long planRevision, List<String> businessUnitList, String changeEvent) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNullorEmpty(changeEvent)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "changeEvent", changeEvent));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        return queryList(GManufacturingChangeRecord.class, conditions, session);
    }
    
    public List<GPlanAppr> getGPlanApprovalList(String planItem, 
            Long planNumber, 
            Long planRevision, 
            List<String> businessUnitList, 
            boolean statusExist, 
            String itemValue,
            Long specInstSn){
        Session session = sessionFactory.getCurrentSession();
        return getGPlanApprovalList(planItem, planNumber, planRevision, businessUnitList, statusExist, itemValue, specInstSn, session);
    }
    public List<GPlanAppr> getGPlanApprovalList(String planItem, 
            Long planNumber, 
            Long planRevision, 
            List<String> businessUnitList, 
            boolean statusExist, 
            String itemValue,
            Long specInstSn,
            List<String> allowedApprovalGroupsList){
        Session session = sessionFactory.getCurrentSession();
        return getGPlanApprovalList(planItem, planNumber, planRevision, businessUnitList, statusExist, itemValue, specInstSn, allowedApprovalGroupsList, session);
    }
    
    public List<GPlanAppr> getGPlanApprovalList(String planItem, 
            Long planNumber, 
            Long planRevision, 
            List<String> businessUnitList, 
            boolean statusExist, 
            String itemValue, 
            Long specInstSn,
            Session session){
        return getGPlanApprovalList(planItem, planNumber, planRevision, businessUnitList, statusExist, itemValue, specInstSn, null, session);
    }
    public List<GPlanAppr> getGPlanApprovalList(String planItem, 
            Long planNumber, 
            Long planRevision, 
            List<String> businessUnitList, 
            boolean statusExist, 
            String itemValue, 
            Long specInstSn,
            List<String> allowedApprovalGroupsList,
            Session session){
        
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNullorEmpty(planItem)){
            conditions.add(new QueryCondition(ConditionType.EQ, "planItem", planItem));
        } else {
            List<String> planItemList = new ArrayList<>();
            planItemList.add("PLAN HEADER");
            planItemList.add("OPERATION CODE");
            planItemList.add("ROUTING");
            planItemList.add("INSTRUCTIONS");
        }
        if(planNumber != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        }
        if(planRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        }
        if (statusExist == true) {
            conditions.add(new QueryCondition(ConditionType.NOT_NULL, "planApprovalStatus", ""));
        }
        if(!isNullorEmpty(itemValue)){
            conditions.add(new QueryCondition(ConditionType.EQ, "itemValue", itemValue));
        }
        if(specInstSn != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        }
        if(allowedApprovalGroupsList != null && !allowedApprovalGroupsList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "approvedBy", allowedApprovalGroupsList));
        }
        List<GPlanAppr> responseList = queryList(GPlanAppr.class, conditions, session);
        
        sortPlanApprovalList(responseList);
        return responseList;
    }

    public Boolean saveUpdatePlanApprovals(List<Object> objectList, List<GPlanAppr> itemList, List<String> businessUnitList, Date now, String whoModified, String workOrder){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (Object object: objectList) {
                session.saveOrUpdate(object);
            }
            
            List<GManufacturingChangeRecord> changeRecordListOperation = getSummaryChangeEventRecord(
                        itemList.get(0).getPlanNumber(),
                        itemList.get(0).getPlanRevision(),
                        businessUnitList, 
                        "O");
            
            List<GManufacturingChangeRecord> changeRecordListRouting = getSummaryChangeEventRecord(
                        itemList.get(0).getPlanNumber(),
                        itemList.get(0).getPlanRevision(),
                        businessUnitList, 
                        "R");
            
            List<GManufacturingChangeRecord> changeRecordListSpecInst = getSummaryChangeEventRecord(
                        itemList.get(0).getPlanNumber(),
                        itemList.get(0).getPlanRevision(),
                        businessUnitList, 
                        "S");
            
            Boolean isOperationApproved = false;
            Boolean isRoutingApproved = false;
            Boolean isSpecInstApproved = false;
            
            for(GPlanAppr item: itemList) {
                List<GPlanAppr> count1 = getGPlanApprovalList(item.getPlanItem(),
                        item.getPlanNumber(),
                        item.getPlanRevision(),
                        businessUnitList,
                        false,
                        item.getItemValue(),
                        item.getSpecInstSn(),
                        session);
                List<GPlanAppr> count2 = getGPlanApprovalList(item.getPlanItem(),
                        item.getPlanNumber(),
                        item.getPlanRevision(),
                        businessUnitList,
                        true,
                        item.getItemValue(),
                        item.getSpecInstSn(),
                        session);
                if(count1 != null && count2 != null && count1.size() == count2.size()) {
                    processToApproved(item, session, now, whoModified, businessUnitList, workOrder);
                    if("OPERATION CODE".equals(item.getPlanItem())){
                        isOperationApproved = true;
                    } 
                    else if("INSTRUCTIONS".equals(item.getPlanItem())){
                        isSpecInstApproved = true;
                    }
                    else if("ROUTING".equals(item.getPlanItem())){
                        isRoutingApproved = true;
                    }
                }
            }
            if (isOperationApproved) {
                GManufacturingChangeRecord changeRecord = null;
                if(changeRecordListOperation != null && changeRecordListOperation.size() > 0) {
                    try {
                        changeRecord = changeRecordListOperation.get(0);
                        changeRecord.setApprovalStatus("APPROVED");
                        changeRecord.setDateModified(dateUtils.getCurrentUTCDate());
                        changeRecord.setWhoModified(whoModified);
                        changeRecord.setChanged("T");
                        trimObjectProperties(Arrays.asList(changeRecord));
                        session.merge(changeRecord);
                    } catch (Exception ex) {
                    }
                }
            }
            
            if (isSpecInstApproved) {
                GManufacturingChangeRecord changeRecord = null;
                if(changeRecordListSpecInst != null && changeRecordListSpecInst.size() > 0) {
                    try {
                        changeRecord = changeRecordListSpecInst.get(0);
                        changeRecord.setApprovalStatus("APPROVED");
                        changeRecord.setDateModified(dateUtils.getCurrentUTCDate());
                        changeRecord.setWhoModified(whoModified);
                        changeRecord.setChanged("T");
                        trimObjectProperties(Arrays.asList(changeRecord));
                        session.merge(changeRecord);
                    } catch (Exception ex) {
                    }
                }
            }
            
            if (isRoutingApproved) {
                GManufacturingChangeRecord changeRecord = null;
                if(changeRecordListRouting != null && changeRecordListRouting.size() > 0) {
                    try {
                        changeRecord = changeRecordListRouting.get(0);
                        changeRecord.setApprovalStatus("APPROVED");
                        changeRecord.setDateModified(dateUtils.getCurrentUTCDate());
                        changeRecord.setWhoModified(whoModified);
                        changeRecord.setChanged("T");
                        trimObjectProperties(Arrays.asList(changeRecord));
                        session.merge(changeRecord);
                    } catch (Exception ex) {
                    }
                }
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public void processToApproved(GPlanAppr item, Session session, Date now, String whoModified, List <String> businessUnitsList, String prevWorkOrder) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        if("OPERATION CODE".equals(item.getPlanItem())) {
            GOperation operation = operationDAO.getGOperationByPlanNumber(
                    session,
                    item.getItemValue(),
                    item.getPlanNumber(),
                    item.getPlanRevision(),
                    item.getBusinessUnit()
            );
            if(operation != null) {
                GOperationExt oldExt = operationDAO.getOperationCodeExtensionForPlanNumber(operation,session);
                if(oldExt != null) {
                    BeanUtils.copyProperties(oldExt, operation, "GOperationPk");
                }
                if(!"APPROVED".equals(operation.getPlanApprovalStatus())) {
                    operation.setPlanApprovalStatus("APPROVED");
                    GOperationExt ext = new GOperationExt();
                    GOperationHist hist = new GOperationHist();

                    // Save old revision before incrementing
                    long oldRevision = operation.getRevision();
                    operation.setRevision(operation.getRevision() + 1);
                    item.setRevision(String.valueOf(operation.getRevision()));
                    operation.setWhoModified(whoModified);
                    operation.setDateModified(now);

                    BeanUtils.copyProperties(operation, ext, new String[]{ "GOperationHistPk" });
                    BeanUtils.copyProperties(operation, hist, new String[]{ "GOperationHistPk" });

                    // Copy asset requirements from previous revision to new revision
                    List<OpCritRequiredTools> oldRequiredTools = operationDAO.getOpCriteriaReqToolList(
                        operation.getOperationCode(),
                        oldRevision,
                        operation.getBusinessUnit(),
                        operation.getPlanNumber(),
                        operation.getPlanRevision()
                    );

                    List<OpCritRequiredTools> newRequiredTools = new ArrayList<>();
                    if(oldRequiredTools != null && !oldRequiredTools.isEmpty()) {
                        for(OpCritRequiredTools oldTool : oldRequiredTools) {
                            OpCritRequiredTools newTool = new OpCritRequiredTools();
                            newTool.setAssetName(oldTool.getAssetName());
                            newTool.setAssetType(oldTool.getAssetType());
                            newTool.setOperationCode(operation.getOperationCode());
                            newTool.setRevision(operation.getRevision());
                            newTool.setBusinessUnit(operation.getBusinessUnit());
                            newTool.setPlanNumber(operation.getPlanNumber());
                            newTool.setPlanRevision(operation.getPlanRevision());
                            newRequiredTools.add(newTool);
                        }
                    }

                    session.saveOrUpdate(operation);

                    // Save copied asset requirements
                    for(OpCritRequiredTools tool : newRequiredTools) {
                        session.save(tool);
                    }
                    operation = operationDAO.getGOperationByPlanNumber(
                            session,
                            item.getItemValue(),
                            item.getPlanNumber(),
                            item.getPlanRevision(),
                            item.getBusinessUnit()
                    );
                    ext.setGOperationPk(operation.getGOperationPk());
                    session.save(ext);
                    session.save(hist);
                    updateRouteOperationStep(operation, session);
                }
            }

        } else if ("INSTRUCTIONS".equals(item.getPlanItem())) {
            SnSpecInstructions instruction = snSpecInstDAO.getSpecificInstructionDetails(
                    item.getSpecInstSn(),
                    item.getBusinessUnit(),
                    session
            );
            if(instruction != null && !"APPROVED".equals(instruction.getPlanApprovalStatus())) {
                SnSpecInstructions newInstruction = new SnSpecInstructions();
                BeanUtils.copyProperties(instruction, newInstruction);
                instruction.setRStatus("I");
                session.update(instruction);
                newInstruction.setSnSpecInstructionsPk(0L);
                newInstruction.setPlanApprovalStatus("APPROVED");
                newInstruction.setWhoModified(whoModified);
                newInstruction.setDateModified(now);
                newInstruction.setRStatus("A");
                newInstruction.setSpecInstRev(newInstruction.getSpecInstRev() + 1);
                item.setRevision(String.valueOf(newInstruction.getSpecInstRev()));

                SnSpecInstructionsExt ext = new SnSpecInstructionsExt();
                BeanUtils.copyProperties(newInstruction, ext);
                session.save(newInstruction);
                newInstruction = snSpecInstDAO.getSpecificInstructionDetails(
                        item.getSpecInstSn(),
                        item.getBusinessUnit(),
                        session
                );
                ext.setSnSpecInstructionsPk(newInstruction.getSnSpecInstructionsPk());
                session.save(ext);
            }
        } else if ("ROUTING".equals(item.getPlanItem())) {
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(item.getBusinessUnit());
            GRouteCode routeCode = routeCodeDAO.getRouteCodeByManufacturingPlan(item.getPlanNumber(), item.getPlanRevision(), businessUnitList, session);
            if(routeCode != null && !"APPROVED".equals(routeCode.getPlanApprovalStatus())) {
                routeCode.setPlanApprovalStatus("APPROVED");
                routeCode.setWhoModified(whoModified);
                routeCode.setDateModified(now);
                session.update(routeCode);
            }
        } else if ("PLAN HEADER".equals(item.getPlanItem())) {
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(item.getBusinessUnit());
            GManufacturingPlan plan = getManufacturingPlan(item.getPlanNumber(), item.getPlanRevision(), businessUnitList, null, session);
            if(!"APPROVED".equals(plan.getPlanApprovalStatus())) {
                plan.setPlanApprovalStatus("APPROVED");
                plan.setPriorPlanOnHold("F");  // Clear the hold flag when plan is approved
                plan.setWhoModified(whoModified);
                plan.setDateModified(now);
                plan.setAuditRevision(plan.getAuditRevision() + 1);
                item.setRevision(String.valueOf(plan.getAuditRevision()));

                GManufacturingPlanAudit hist = new GManufacturingPlanAudit();
                BeanUtils.copyProperties(plan, hist);
                session.update(plan);
                session.save(hist);
            }
        } else if ("WORK ORDER".equals(item.getPlanItem())) {
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(item.getBusinessUnit());
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", prevWorkOrder));
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", item.getPlanNumber()));
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", item.getPlanRevision()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", item.getBusinessUnit()));
            GWorkOrders workOrder = querySingle(session, GWorkOrders.class, conditions);

            workOrder.setPlanApprovalStatus("APPROVED");
            workOrder.setWhoModifiedRouting(whoModified);
            workOrder.setDateModifiedRouting(now);
            workOrder.setAuditTrailRevision(workOrder.getAuditTrailRevision() + 1);
            workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision()+1L);
            workOrder.setHoldStepOrder(null);
            workOrder.setHoldStepOrderSub(null);
            item.setRevision(String.valueOf(workOrder.getAuditTrailRevision()));
            GWorkOrdersAudit gWorkOrdersAudit = new GWorkOrdersAudit();
            session.update(workOrder);
            copyProperties(workOrder, gWorkOrdersAudit);
            session.save(gWorkOrdersAudit);
            
            List<GWorkOrderOperationSteps> gWorkOrderOperationStepses = workOrderDAO.getWorkOrderOpStepList(workOrder.getWorkOrder(), 
                    businessUnitList, 
                    workOrder.getAuditTrailRevision(),
                    true);
            if(gWorkOrderOperationStepses != null && gWorkOrderOperationStepses.size() > 0){
                gWorkOrderOperationStepses = gWorkOrderOperationStepses.stream()
                        .filter(element -> !"APPROVED".equals(element.getPlanApprovalStatus()))
                        .collect(Collectors.toList());

                if(gWorkOrderOperationStepses != null && gWorkOrderOperationStepses.size() > 0){
                    gWorkOrderOperationStepses.forEach(element -> {
                            element.setPlanApprovalStatus("APPROVED");
                            element.setAuditTrailRevision(workOrder.getAuditTrailRevision());
                            element.setDateModifiedStep(workOrder.getDateModifiedRouting());
                            element.setWhoModifiedStep(workOrder.getWhoModifiedRouting());
                        }
                    );
                }
                workOrderDAO.saveOrUpdateObjects(gWorkOrderOperationStepses);
            }
            
            List<SnSpecInstructions> instructionList = shopFloorDAO.getWorkinstructionListForWorkOrder(workOrder.getWorkOrder(), workOrder.getPlanNumber(), workOrder.getPlanRevision(), businessUnitList);
            if(instructionList != null && instructionList.size() > 0){
                instructionList = instructionList.stream()
                        .filter(element -> !element.getPlanApprovalStatus().equals("APPROVED"))
                        .collect(Collectors.toList());

                if(instructionList != null && instructionList.size() > 0){
                    instructionList.forEach(element -> {
                                        element.setPlanApprovalStatus("APPROVED");
                                        element.setDateModified(workOrder.getDateModifiedRouting());
                                        element.setWhoModified(workOrder.getWhoModifiedRouting());
                                    }
                                ); 
                    shopFloorDAO.saveOrUpdateSpecificInstructionList(instructionList);
                }
            }
            // apply routing
        }
        item.setPlanApprovalStatus("APPROVED"); // This item will be sent to client so that client can know the plan item is approved along with the revision
    }

    public void updateRouteOperationStep(GOperation gOperation, Session session) {
        try {
            if (session == null) {
                session = sessionFactory.getCurrentSession();
            }
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" UPDATE G_ROUTE_OPERATION_STEPS ");
            sql.append(" SET OPCODE_REVISION = :revision\n");
            sql.append(" WHERE \n");
            sql.append(" OPERATION_CODE = :operationCode\n");
            sql.append(" AND PLAN_NUMBER = :planNumber\n");
            sql.append(" AND PLAN_REVISION = :planRevision\n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit\n");
            sql.append(" AND AUDIT_TRAIL_REVISION = (select max(AUDIT_TRAIL_REVISION) from\n");
            sql.append(" G_ROUTE_OPERATION_STEPS\n");
            sql.append(" WHERE OPERATION_CODE = :operationCode \n");
            sql.append(" AND PLAN_NUMBER = :planNumber\n");
            sql.append(" AND PLAN_REVISION = :planRevision\n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit) ");
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("revision", gOperation.getRevision());
            query.setParameter("operationCode", gOperation.getOperationCode());
            query.setParameter("planNumber", gOperation.getPlanNumber());
            query.setParameter("planRevision", gOperation.getPlanRevision());
            query.setParameter("businessUnit", gOperation.getBusinessUnit());

            query.executeUpdate();
        } catch (Exception e) {
            throw e;
        }
    }

        public GManufacturingPlan UpdateGManufactoringPlan(Long planNumber, Long planRivision, String loginId, String businessUnit, Session session) throws Exception {
         if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        GManufacturingPlan response = new GManufacturingPlan();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRivision));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            GManufacturingPlan gManufacturingPlan = querySingle(session, GManufacturingPlan.class, conditions);
            long auditRivision = gManufacturingPlan.getAuditRevision();
            try {
                gManufacturingPlan.setPlanApprovalStatus("WAITING");
                gManufacturingPlan.setDateModified(dateUtils.getCurrentUTCDate());
                gManufacturingPlan.setWhoModified(loginId);            
                gManufacturingPlan.setAuditRevision(auditRivision + 1);
                GManufacturingPlanAudit hist = new GManufacturingPlanAudit();
                BeanUtils.copyProperties(gManufacturingPlan, hist);
                session.saveOrUpdate(gManufacturingPlan);
                session.saveOrUpdate(hist);
                response = querySingle(session, GManufacturingPlan.class, conditions);

            } catch (Exception e) {
               throw e;
            }
            tx.commit();
        } catch (Exception e) {
            if (tx != null) { 
                tx.rollback(); 
            } 
            throw e;
        }

        return response;
    }

    public GWorkOrders updateGWorkOrders(String workOrder, Long planNumber, Long planRevision,String businessUnit, String planningApprovalType, String loginId, Session session) throws Exception {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }

        GWorkOrders response = new GWorkOrders();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GWorkOrders gWorkOrders = querySingle(session, GWorkOrders.class, conditions);
        long auditTrailRevision = gWorkOrders.getAuditTrailRevision();

        try {
            gWorkOrders.setPlanApprovalStatus("WAITING");
            gWorkOrders.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
            gWorkOrders.setWhoModifiedRouting(loginId);
            gWorkOrders.setAuditTrailRevision(auditTrailRevision + 1);
            gWorkOrders.setWorkOrderRevision(gWorkOrders.getWorkOrderRevision()+1L);
            gWorkOrders.setPlanningApprovalType(planningApprovalType);
            GWorkOrdersAudit gWorkOrdersAudit = new GWorkOrdersAudit();
            session.saveOrUpdate(gWorkOrders);
            copyProperties(gWorkOrders, gWorkOrdersAudit);
            session.save(gWorkOrdersAudit);
            response = querySingle(session, GWorkOrders.class, conditions);

        } catch (Exception e) {
            throw e;
        }

        return response;
    }

    public BaseDTO cancelGWorkOrders(String workOrder, Long planNumber, Long planRevision,String businessUnit, String planningApprovalType, String loginId, List<String> businessUnitList, Session session) throws Exception {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }

        BaseDTO response = new BaseDTO();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GWorkOrders gWorkOrders = querySingle(session, GWorkOrders.class, conditions);
        long auditTrailRevision = gWorkOrders.getAuditTrailRevision();

        gWorkOrders.setPlanApprovalStatus("NEW");
        gWorkOrders.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
        gWorkOrders.setWhoModifiedRouting(loginId);
        gWorkOrders.setAuditTrailRevision(auditTrailRevision + 1);
        gWorkOrders.setWorkOrderRevision(gWorkOrders.getWorkOrderRevision() + 1L);
        gWorkOrders.setPlanningApprovalType(planningApprovalType);
        GWorkOrdersAudit gWorkOrdersAudit = new GWorkOrdersAudit();
        session.saveOrUpdate(gWorkOrders);
        copyProperties(gWorkOrders, gWorkOrdersAudit);
        session.save(gWorkOrdersAudit);

        List<GWorkOrderOperationSteps> gWorkOrderOperationStepses = workOrderDAO.getWorkOrderOpStepList(gWorkOrders.getWorkOrder(),
                businessUnitList,
                gWorkOrders.getAuditTrailRevision(),
                true);
        if (gWorkOrderOperationStepses != null && gWorkOrderOperationStepses.size() > 0) {
            gWorkOrderOperationStepses = gWorkOrderOperationStepses.stream()
                    .filter(element -> "WAITING".equals(element.getPlanApprovalStatus()))
                    .collect(Collectors.toList());

            if (gWorkOrderOperationStepses != null && gWorkOrderOperationStepses.size() > 0) {
                gWorkOrderOperationStepses.forEach(element -> {
                            element.setPlanApprovalStatus("NEW");
                            element.setAuditTrailRevision(gWorkOrders.getAuditTrailRevision());
                            element.setDateModifiedStep(gWorkOrders.getDateModifiedRouting());
                            element.setWhoModifiedStep(gWorkOrders.getWhoModifiedRouting());
                        }
                );
                workOrderDAO.saveOrUpdateObjects(gWorkOrderOperationStepses);
//                List<GManufacturingChangeRecord> changeRecordList = getSummaryChangeEventRecord(
//                        planNumber,
//                        planRevision,
//                        businessUnitList,
//                        "O");
//                GManufacturingChangeRecord changeRecord = null;
//                if(changeRecordList != null && changeRecordList.size() > 0) {
//                    changeRecord = changeRecordList.get(0);
//                    changeRecord.setApprovalStatus("NEW");
//                    changeRecord.setDateModified(dateUtils.getCurrentUTCDate());
//                    changeRecord.setWhoModified(loginId);
//                    changeRecord.setChanged("T");
//                    session.update(changeRecord);
//                }
            }


            List<SnSpecInstructions> instructionList = shopFloorDAO.getWorkinstructionListForWorkOrder(gWorkOrders.getWorkOrder(), gWorkOrders.getPlanNumber(), gWorkOrders.getPlanRevision(), businessUnitList);
            if (instructionList != null && instructionList.size() > 0) {
                instructionList = instructionList.stream()
                        .filter(element -> (element.getPlanApprovalStatus() == null || element.getPlanApprovalStatus().equals("WAITING")))
                        .collect(Collectors.toList());

                if (instructionList != null && instructionList.size() > 0) {
                    instructionList.forEach(element -> {
                                element.setPlanApprovalStatus(gWorkOrders.getPlanApprovalStatus());
                                element.setDateModified(gWorkOrders.getDateModifiedRouting());
                                element.setWhoModified(gWorkOrders.getWhoModifiedRouting());
                            }
                    );
                    shopFloorDAO.saveOrUpdateSpecificInstructionList(instructionList);
//                    List<GManufacturingChangeRecord> changeRecordList = getSummaryChangeEventRecord(
//                            planNumber,
//                            planRevision,
//                            businessUnitList,
//                            "S");
//                    GManufacturingChangeRecord changeRecord = null;
//                    if(changeRecordList != null && changeRecordList.size() > 0) {
//                        changeRecord = changeRecordList.get(0);
//                        changeRecord.setApprovalStatus("NEW");
//                        changeRecord.setDateModified(dateUtils.getCurrentUTCDate());
//                        changeRecord.setWhoModified(loginId);
//                        changeRecord.setChanged("T");
//                        session.update(changeRecord);
//                    }
                }
            }
        }

        return response;
    }

    public BaseDTO deletePlanApprs(Long planNumber, Long planRevision, String businessUnit, Session session) throws Exception {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        BaseDTO response = new BaseDTO();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GPlanAppr> gPlanApprList = queryList(GPlanAppr.class, conditions, session);

        for (GPlanAppr gPlanAppr : gPlanApprList) {
            session.delete(gPlanAppr);
        }

        return response;
    }

    public BaseDTO deleteGWorkOrdersPlanApprs(String workOrder, String businessUnit, Session session) throws Exception {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        BaseDTO response = new BaseDTO();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planItem", "WORK ORDER"));
        conditions.add(new QueryCondition(ConditionType.EQ, "itemValue", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GPlanAppr> gPlanApprList = queryList(GPlanAppr.class, conditions, session);

        for (GPlanAppr gPlanAppr : gPlanApprList) {
            session.delete(gPlanAppr);
        }

        return response;
    }

    public BaseDTO deleteGWorkOrdersPlanApprs(String workOrder, String businessUnit, String revision, Session session) throws Exception {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        BaseDTO response = new BaseDTO();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planItem", "WORK ORDER"));
        conditions.add(new QueryCondition(ConditionType.EQ, "itemValue", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
        List<GPlanAppr> gPlanApprList = queryList(GPlanAppr.class, conditions, session);

        for (GPlanAppr gPlanAppr : gPlanApprList) {
            session.delete(gPlanAppr);
        }

        return response;
    }

    public GOperation UpdateGOperation(Long planNumber, Long planRivision, String itemValue, String businessUnit, String loginId, Session session) throws Exception {
            if(session == null) {
                session = sessionFactory.getCurrentSession();
            }
           GOperation response = new GOperation();
           List<QueryCondition> conditions = new ArrayList<>();
           conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
           conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRivision));
           conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", itemValue));
           conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
           GOperation gOperation = querySingle(session, GOperation.class, conditions);
           GOperationExt oldExt = operationDAO.getOperationCodeExtensionForPlanNumber(gOperation,session);
           if(oldExt != null) {
            BeanUtils.copyProperties(oldExt, gOperation, "GOperationPk");
           }
           Long rivision = gOperation.getRevision();


            //ext
           try{
            gOperation.setPlanApprovalStatus("WAITING");
            gOperation.setDateModified(dateUtils.getCurrentUTCDate());
            gOperation.setWhoModified(loginId);
            gOperation.setRevision(rivision + 1);

            // Copy asset requirements from previous revision to new revision
            List<OpCritRequiredTools> oldRequiredTools = operationDAO.getOpCriteriaReqToolList(
                gOperation.getOperationCode(),
                rivision,
                gOperation.getBusinessUnit(),
                gOperation.getPlanNumber(),
                gOperation.getPlanRevision()
            );

            List<OpCritRequiredTools> newRequiredTools = new ArrayList<>();
            if(oldRequiredTools != null && !oldRequiredTools.isEmpty()) {
                for(OpCritRequiredTools oldTool : oldRequiredTools) {
                    OpCritRequiredTools newTool = new OpCritRequiredTools();
                    newTool.setAssetName(oldTool.getAssetName());
                    newTool.setAssetType(oldTool.getAssetType());
                    newTool.setOperationCode(gOperation.getOperationCode());
                    newTool.setRevision(gOperation.getRevision());
                    newTool.setBusinessUnit(gOperation.getBusinessUnit());
                    newTool.setPlanNumber(gOperation.getPlanNumber());
                    newTool.setPlanRevision(gOperation.getPlanRevision());
                    newRequiredTools.add(newTool);
                }
            }

            GOperationExt ext = new GOperationExt();
            GOperationHist hist = new GOperationHist();
            BeanUtils.copyProperties(gOperation, ext, new String[]{ "GOperationHistPk" });
            BeanUtils.copyProperties(gOperation, hist, new String[]{ "GOperationHistPk" });
            session.saveOrUpdate(gOperation);

            // Save copied asset requirements
            for(OpCritRequiredTools tool : newRequiredTools) {
                session.save(tool);
            }
            response = querySingle(session, GOperation.class, conditions);
            ext.setGOperationPk(response.getGOperationPk());
            hist.setGOperationPk(response.getGOperationPk());
            session.save(ext);
            session.save(hist);
           }catch(Exception e){
               throw e;
           }
            


        return response;
    }

    public BaseDTO cancelGOperation(Long planNumber, Long planRivision, String businessUnit, String loginId, Session session) throws Exception {
        BaseDTO response = new BaseDTO();
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRivision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GOperation> gOperationList = queryList(GOperation.class, conditions, session);
        for(GOperation gOperation : gOperationList) {
            GOperationExt oldExt = operationDAO.getOperationCodeExtensionForPlanNumber(gOperation, session);
            if (oldExt != null) {
                BeanUtils.copyProperties(oldExt, gOperation, "GOperationPk");
            }
            Long revision = gOperation.getRevision();


            //ext
            try {
                gOperation.setPlanApprovalStatus("NEW");
                gOperation.setDateModified(dateUtils.getCurrentUTCDate());
                gOperation.setWhoModified(loginId);
                gOperation.setRevision(revision + 1);
                GOperationExt ext = new GOperationExt();
                GOperationHist hist = new GOperationHist();
                BeanUtils.copyProperties(gOperation, ext, new String[]{ "GOperationHistPk" });
                BeanUtils.copyProperties(gOperation, hist, new String[]{ "GOperationHistPk" });
                session.saveOrUpdate(gOperation);
                ext.setGOperationPk(gOperation.getGOperationPk());
                hist.setGOperationPk(gOperation.getGOperationPk());
                session.save(ext);
                session.save(hist);
            } catch (Exception e) {
                throw e;
            }
        }

        return response;
    }
     public SnSpecInstructionsExt getSpecificInstructionExt(Long specInstSn, Long specInstRev, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstRev", specInstRev));
        return querySingle(SnSpecInstructionsExt.class, conditions);
    }
      
    public SnSpecInstructions UpdateGInstruction(Long specInstSn, String businessUnit, String loginId, Session session) throws Exception{
        if(session == null) {
          session = sessionFactory.getCurrentSession();
        }
        SnSpecInstructions response = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        SnSpecInstructions snSpecInstructionRecord  = querySingle(session, SnSpecInstructions.class, conditions); 
        
        if(snSpecInstructionRecord != null) {
          SnSpecInstructionsExt ext = getSpecificInstructionExt(snSpecInstructionRecord.getSpecInstSn(), snSpecInstructionRecord.getSpecInstRev(), snSpecInstructionRecord.getBusinessUnit());
          if(ext != null) {
              BeanUtils.copyProperties(ext, snSpecInstructionRecord);
          }
        }
          Long rivision = snSpecInstructionRecord.getSpecInstRev();
        try{
            SnSpecInstructions newInstruction = new SnSpecInstructions();
            BeanUtils.copyProperties(snSpecInstructionRecord, newInstruction);
            snSpecInstructionRecord.setRStatus("I");
            session.update(snSpecInstructionRecord);
            newInstruction.setSnSpecInstructionsPk(0);
            newInstruction.setPlanApprovalStatus("WAITING");
            newInstruction.setDateModified(dateUtils.getCurrentUTCDate());
            newInstruction.setWhoModified(loginId);            
            newInstruction.setSpecInstRev(rivision + 1);
            newInstruction.setRStatus("A");
            SnSpecInstructionsExt ext = new SnSpecInstructionsExt();
            BeanUtils.copyProperties(newInstruction, ext);
            session.saveOrUpdate(newInstruction);
            response = querySingle(session, SnSpecInstructions.class, conditions); 
            ext.setSnSpecInstructionsPk(response.getSnSpecInstructionsPk());
            session.save(ext);
        }
        catch(Exception e){
            throw e;
        }
            
     
        return response;
    }

    public Map<SnSpecInstructions,SnSpecInstructions> cancelGInstruction(long planNumber, long planRevision, String businessUnit, String loginId, Session session) throws Exception{
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        Map<SnSpecInstructions,SnSpecInstructions> response = new HashMap<>();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        List<SnSpecInstructionsExt> results = queryList(SnSpecInstructionsExt.class, conditions, session);

        for(SnSpecInstructionsExt ext : results) {
            conditions.clear();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", ext.getSpecInstSn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "specInstRev", ext.getSpecInstRev()));
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
            SnSpecInstructions snSpecInstructionRecord = querySingle(session, SnSpecInstructions.class, conditions);

            if (snSpecInstructionRecord != null) {
                BeanUtils.copyProperties(ext, snSpecInstructionRecord);
                Long revision = snSpecInstructionRecord.getSpecInstRev();
                try {
                    SnSpecInstructions newInstruction = new SnSpecInstructions();
                    BeanUtils.copyProperties(snSpecInstructionRecord, newInstruction);
                    snSpecInstructionRecord.setRStatus("I");
                    session.update(snSpecInstructionRecord);
                    newInstruction.setSnSpecInstructionsPk(0);
                    newInstruction.setPlanApprovalStatus("NEW");
                    newInstruction.setDateModified(dateUtils.getCurrentUTCDate());
                    newInstruction.setWhoModified(loginId);
                    newInstruction.setSpecInstRev(revision + 1);
                    newInstruction.setRStatus("A");
                    SnSpecInstructionsExt newExt = new SnSpecInstructionsExt();
                    BeanUtils.copyProperties(newInstruction, newExt);
                    session.saveOrUpdate(newInstruction);
                    response.put(snSpecInstructionRecord, newInstruction);
                    newExt.setSnSpecInstructionsPk(newInstruction.getSnSpecInstructionsPk());
                    session.save(newExt);
                } catch (Exception e) {
                    throw e;
                }
            }
        }
        return response;
    }

    public BaseDTO revertGInstruction(Long specInstSn, long changeEventNum, String businessUnit, Session session) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        BaseDTO response = new BaseDTO();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "changeEventNum", changeEventNum));
        List<SnSpecInstructions> snSpecInstructionRecordList = queryList(SnSpecInstructions.class, conditions, session);

        if(!isNull(snSpecInstructionRecordList)) {
            for (SnSpecInstructions snSpecInstructionRecord : snSpecInstructionRecordList) {
                SnSpecInstructionsExt ext = snSpecInstDAO.getSpecificInstructionExt(snSpecInstructionRecord.getSpecInstSn(),
                        snSpecInstructionRecord.getSpecInstRev(),
                        snSpecInstructionRecord.getBusinessUnit(),
                        session);
                session.delete(snSpecInstructionRecord);
                session.delete(ext);
            }
            // After delete all the revision related to current change event, all the previous revision are left
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<SnSpecInstructions> criteria = builder.createQuery(SnSpecInstructions.class);
            Root<SnSpecInstructions> root = criteria.from(SnSpecInstructions.class);

            List<Predicate> predicates = new ArrayList<>();
            predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
            predicates.add(builder.equal(root.get("specInstSn"), specInstSn));
            predicates.add(builder.equal(root.get("RStatus"), "I"));


            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            criteria.orderBy(builder.desc(root.get("specInstRev")));

            Query<SnSpecInstructions> query = session.createQuery(criteria);
            query.setMaxResults(1);

            SnSpecInstructions oldSnSpecInstructionRecord = query.uniqueResult();

            if(!isNull(oldSnSpecInstructionRecord)) {

              SnSpecInstructions newSnSpecInstructionRecord = new SnSpecInstructions();
              copyProperties(oldSnSpecInstructionRecord, newSnSpecInstructionRecord);
              newSnSpecInstructionRecord.setSnSpecInstructionsPk(0L);
              newSnSpecInstructionRecord.setRStatus("A");
              newSnSpecInstructionRecord.setChangeEventNum(changeEventNum - 1);
              newSnSpecInstructionRecord.setSpecInstRev(oldSnSpecInstructionRecord.getSpecInstRev() + 1);
              session.save(newSnSpecInstructionRecord);
              SnSpecInstructionsExt oldExt = getSpecificInstructionExt(oldSnSpecInstructionRecord.getSpecInstSn(),
                       oldSnSpecInstructionRecord.getSpecInstRev(),
                      businessUnit);
              SnSpecInstructionsExt newExt = new SnSpecInstructionsExt();
              copyProperties(oldExt, newExt);
              String[] ignoreProperties = {"planNumber" , "planRevision"};
              copyProperties(newSnSpecInstructionRecord, newExt , ignoreProperties);
              session.save(newExt);
              //Here get gui custom record using the moduleFK (property of GUI custom data ) which is snSpecInstructionsPk and update that


                GUiCustomRecords latestCustomRecord = null;

                if (session != null) {
                    latestCustomRecord = customElementDao.getMaxVersionedCustomRecord(session, oldSnSpecInstructionRecord.getSnSpecInstructionsPk(), oldSnSpecInstructionRecord.getSpecInstRev(), "SNS");
                } else {
                    latestCustomRecord = customElementDao.getMaxVersionedCustomRecord(oldSnSpecInstructionRecord.getSnSpecInstructionsPk(), oldSnSpecInstructionRecord.getSpecInstRev(), "SNS");
                }

                List<GUiRecordsToElements> recordsToElementsRel = new ArrayList<>();
                if(latestCustomRecord != null){
                    GUiCustomRecords newCustomRecord = new GUiCustomRecords();
                    copyProperties(latestCustomRecord,newCustomRecord);
                    newCustomRecord.setModuleFk(newSnSpecInstructionRecord.getSnSpecInstructionsPk());
                    newCustomRecord.setModuleRev(newSnSpecInstructionRecord.getSpecInstRev());
                    session.save(newCustomRecord);

                    if(session != null) {
                        recordsToElementsRel = customElementDao.getElementsByCustomRecord(session, latestCustomRecord.getGUiCustomRecordsPk(), "specificInstructions");
                    } else {
                        recordsToElementsRel = customElementDao.getElementsByCustomRecord(latestCustomRecord.getGUiCustomRecordsPk(), "specificInstructions");
                    }

                    if(recordsToElementsRel != null && recordsToElementsRel.size() > 0 && newCustomRecord != null){
                        for(GUiRecordsToElements gRecordsToElements : recordsToElementsRel){
                            if(gRecordsToElements != null){
                                GUiRecordsToElements newGUiRecordsToElements = new GUiRecordsToElements();
                                copyProperties(gRecordsToElements, newGUiRecordsToElements);
                                newGUiRecordsToElements.setGUiCustomRecordsPk(newCustomRecord.getGUiCustomRecordsPk());
                                session.save(newGUiRecordsToElements);
                            }
                        }

                    }

                }

              
            }
        }
        return response;
    }

    public GRouteCode UpdateGRouteCode(Long planNumber, Long planRevision, String businessUnit, String loginId, Session session) throws Exception{
         if(session == null) {
             session = sessionFactory.getCurrentSession();
        }
        GRouteCode response = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GRouteCode gRouteCodeRecord = querySingle(session, GRouteCode.class, conditions);
      
            gRouteCodeRecord.setPlanApprovalStatus("WAITING");
            gRouteCodeRecord.setDateModified(dateUtils.getCurrentUTCDate());
            gRouteCodeRecord.setWhoModified(loginId);            
            session.saveOrUpdate(gRouteCodeRecord);
            response = querySingle(session, GRouteCode.class, conditions);
     
        return response;
    }

    public GRouteCode cancelGRouteCode(Long planNumber, Long planRevision, String businessUnit, String loginId, Session session) throws Exception{
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        GRouteCode response = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GRouteCode gRouteCodeRecord = querySingle(session, GRouteCode.class, conditions);

        if(!isNull(gRouteCodeRecord)) {
            gRouteCodeRecord.setPlanApprovalStatus("NEW");
            gRouteCodeRecord.setDateModified(dateUtils.getCurrentUTCDate());
            gRouteCodeRecord.setWhoModified(loginId);
            session.saveOrUpdate(gRouteCodeRecord);
            response = querySingle(session, GRouteCode.class, conditions);
        }

        return response;
    }
    
    public List<GPlanApprTypeApprGrp> getGPlanApprTypeApprGrp(String gPlanningApprovalType, String businessUnit , Session session){
         if(session == null) {
             session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planningApprovalType", gPlanningApprovalType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        List<GPlanApprTypeApprGrp> response = queryList(GPlanApprTypeApprGrp.class, conditions,session);
        return response;
        
    
    } 
    
    private void addManufacturingPlanDTOGroupByString(StringBuilder sql) {
        sql.append(" GROUP BY G_MANUFACTURING_PLAN.G_MANUFACTURING_PLAN_PK,");
        sql.append(" G_MANUFACTURING_PLAN.PLAN_NUMBER,");
        sql.append(" G_MANUFACTURING_PLAN.PLAN_REVISION,");
        sql.append(" G_MANUFACTURING_PLAN.PART_NUMBER,");
        sql.append(" G_MANUFACTURING_PLAN.PART_REVISION,");
        sql.append(" G_MANUFACTURING_PLAN.PRIOR_PLAN_ON_HOLD,");
        sql.append(" G_MANUFACTURING_PLAN.AUDIT_REVISION,");
        sql.append(" G_MANUFACTURING_PLAN.R_STATUS,");
        sql.append(" G_MANUFACTURING_PLAN.CM_RECORD_PK,");
        sql.append(" G_MANUFACTURING_PLAN.CHANGE_COMMENTS_MTSN,");
        sql.append(" G_MANUFACTURING_PLAN.CHANGE_COMMENTS_ATTACHMENT_GRP,");
        sql.append(" G_MANUFACTURING_PLAN.PLAN_COMMENTS_MTSN,");
        sql.append(" G_MANUFACTURING_PLAN.PLAN_COMMENTS_ATTACHMENT_GRP,");
        sql.append(" G_MANUFACTURING_PLAN.BUSINESS_UNIT,");
        sql.append(" G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS,");
        sql.append(" G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE,");
        sql.append(" G_MANUFACTURING_PLAN.PLANNING_TYPE,");
        sql.append(" G_MANUFACTURING_PLAN.WHO_MODIFIED,");
        sql.append(" G_MANUFACTURING_PLAN.DATE_MODIFIED,");
        sql.append(" G_MANUFACTURING_PLAN.ALTERNATE,");
        sql.append(" G_MANUFACTURING_PLAN.ROUTING_REVISION,");
        sql.append(" G_MANUFACTURING_PLAN2.LATEST_PLAN_REVISION,");
        sql.append(" G_ITEM_MASTER.PART_DESC,");
        sql.append(" G_ITEM_MASTER.PART_PLANNER,");
        sql.append(" G_ITEM_MASTER.PART_GROUP,");
        sql.append(" G_ITEM_MASTER.PROD_GROUP,");
        sql.append(" G_ITEM_MASTER.MODEL_NUMBER,");
        sql.append(" G_ITEM_MASTER.COMM_REF_NUM,");
        sql.append(" G_ITEM_MASTER.MSDS_NUMBER,");
        sql.append(" G_ROUTE_CODE.ROUTE_CODE,");
        sql.append(" G_ROUTE_CODE.ROUTE_NUMBER, ");
        sql.append(" CM_RECORD.CMNUMBER,");
        sql.append(" CM_RECORD.CM_DATE_CREAT,");
        sql.append(" CM_RECORD.CM_STATUS,");
        sql.append(" CM_RECORD.PROCESS_DATE_CLS,");
        sql.append(" G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_MTSN,");
        sql.append(" G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_ATTACH_GRP,");
        sql.append(" G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_ENABLE,");
        sql.append(" G_MANUFACTURING_PLAN.ROUTE_NUMBER,");
        sql.append(" G_MANUFACTURING_PLAN.ATTACH_GRP_APPR,");
        sql.append(" G_MANUFACTURING_PLAN.APPROVAL_MTSN ");
    }
    
    public List<SnSpecInstructions> getSpecificInstructionsByOperationCodeAndPlanNumber(String operationCode, Long planNumber, Long PlanRevision, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("    SELECT DISTINCT SI.*\n");
        sql.append("    FROM SN_SPEC_INSTRUCTIONS SI\n");
        sql.append("    JOIN SN_SPEC_INSTRUCTIONS_EXT SIE ON SI.SPEC_INST_SN = SIE.SPEC_INST_SN\n");
        sql.append("    JOIN G_ROUTE_OPERATION_STEPS OPS ON SI.OPERATION_CODE = OPS.OPERATION_CODE\n");
        sql.append("    AND OPS.PLAN_NUMBER = SIE.PLAN_NUMBER\n");
        sql.append("    AND OPS.PLAN_REVISION = SIE.PLAN_REVISION\n");
        sql.append("    AND OPS.BUSINESS_UNIT = SIE.BUSINESS_UNIT\n");
        sql.append("    WHERE OPS.OPERATION_CODE = :operationCode\n");
        sql.append("    AND OPS.PLAN_NUMBER = :planNumber\n");
        sql.append("    AND OPS.PLAN_REVISION = :planRevision\n");
        sql.append("    AND OPS.BUSINESS_UNIT in :businessUnitList\n");
        sql.append("    AND SI.WORK_ORDER = 'N/A'\n");

        NativeQuery query = session.createNativeQuery(sql.toString(), SnSpecInstructions.class);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", PlanRevision);
        query.setParameter("operationCode", operationCode);
        query.setParameter("businessUnitList", businessUnits);
        List<SnSpecInstructions> snSpecInstructions = query.list();
        
        return snSpecInstructions;       
    }

    public ManufacturingPlanDTO getManufacturingPlanForReport(Long planNumber, Long planRevision, String businessUnit, List <String> businessUnitList) {
        StringBuilder sql = new StringBuilder(4096);
        addManufacturingPlanQuerySelectString(sql);
        sql.append(" \n");
        sql.append("        FROM G_MANUFACTURING_PLAN");
        addManufacturingPlanDTOAllRevJoinString(sql);
        sql.append("WHERE G_MANUFACTURING_PLAN.PLAN_NUMBER = :planNumber \n");
        sql.append("    AND G_MANUFACTURING_PLAN.PLAN_REVISION = :planRevision \n");
        sql.append("    AND G_MANUFACTURING_PLAN.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);
        
        Object[] element = (Object[]) query.uniqueResult();
        
        ManufacturingPlanDTO manufacturingPlan = new ManufacturingPlanDTO(element);
        return manufacturingPlan;
    }

    public List<SnSpecInstructions> getSpecificInstructionsWithNoWorkOrderForPlan(long planNumber, long planRevision, List<String> businessUnitList) {
        return getSpecificInstructionsWithNoWorkOrderForPlan(planNumber, planRevision, businessUnitList, null, null);
    }
    public List<SnSpecInstructions> getSpecificInstructionsWithNoWorkOrderForPlan(long planNumber, long planRevision, List<String> businessUnitList, String operationCode, String partNumber) {
        return getSpecificInstructionsWithNoWorkOrderForPlan(planNumber, planRevision, businessUnitList, operationCode, partNumber, false, null, null, false);
    }

    public List<SnSpecInstructions> getSpecificInstructionsWithNoWorkOrderForPlan(long planNumber, long planRevision, List<String> businessUnitList, String operationCode, String partNumber, boolean withNoRouteCode, Long stepOrder, Long stepOrderSub, boolean includeInstructionsWithNoSteps){
        return getSpecificInstructionsWithNoWorkOrderForPlan(planNumber, planRevision, businessUnitList, operationCode, partNumber, withNoRouteCode, stepOrder, stepOrderSub, includeInstructionsWithNoSteps, false);
    }

    public List<SnSpecInstructions> getSpecificInstructionsWithNoWorkOrderForPlan(long planNumber, long planRevision, List<String> businessUnitList, String operationCode, String partNumber, boolean withNoRouteCode, Long stepOrder, Long stepOrderSub, boolean includeInstructionsWithNoSteps, boolean ignoreWorkOrder) {
        return getSpecificInstructionsWithNoWorkOrderForPlan(planNumber, planRevision, businessUnitList, operationCode, partNumber, withNoRouteCode, stepOrder, stepOrderSub, includeInstructionsWithNoSteps, ignoreWorkOrder, null);
    }

    public List<SnSpecInstructions> getSpecificInstructionsWithNoWorkOrderForPlan(long planNumber, long planRevision,
                                                                                  List<String> businessUnitList, String operationCode,
                                                                                  String partNumber, boolean withNoRouteCode,
                                                                                  Long stepOrder, Long stepOrderSub,
                                                                                  boolean includeInstructionsWithNoSteps, boolean ignoreWorkOrder, String workOrder) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_SPEC_INSTRUCTIONS A");
        sql.append("        LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        WHERE A.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        AND EXT.PLAN_NUMBER = :planNumber");
        sql.append("        AND EXT.PLAN_REVISION = :planRevision");
        sql.append("        AND A.R_STATUS = 'A'");

        if(!ignoreWorkOrder) {
            String workOrderInClause = "( 'N/A' ";
            if(workOrder != null) {
                workOrderInClause = workOrderInClause + ", :workOrder)";
            } else {
                workOrderInClause = workOrderInClause + ")";
            }
            sql.append("        AND A.WORK_ORDER IN " + workOrderInClause);
        } else if(workOrder != null) {
            sql.append("        AND A.WORK_ORDER IN ( :workOrder ) ");
        }

        if(partNumber != null) {
            sql.append("        AND A.PART_NUMBER = :partNumber ");
        }
        if(operationCode != null) {
            sql.append("        AND A.OPERATION_CODE = :operationCode ");
        }
        if (withNoRouteCode) {
            sql.append(" AND ( ")
                    .append(" A.ROUTE_CODE IS NULL ")
                    .append(" OR A.ROUTE_CODE = '' ")
                    .append(") ");
        }

        List<String> conditionForStep = new ArrayList<>();
        if(stepOrder != null && stepOrderSub != null) {
            conditionForStep.add(" (A.STEP_ORDER = :stepOrder AND A.STEP_ORDER_SUB = :stepOrderSub) ");
        }
        if(includeInstructionsWithNoSteps) {
            conditionForStep.add(" (A.STEP_ORDER IS NULL AND A.STEP_ORDER_SUB IS NULL) ");
        }
        if(!conditionForStep.isEmpty()) {
            sql.append(" AND (")
                    .append(String.join("OR", conditionForStep))
                    .append(" ) ");
        }

        sql.append("        AND NOT EXISTS (");
        sql.append("            SELECT 1 FROM SN_SPEC_INSTRUCTIONS B");
        sql.append("            WHERE B.SPEC_INST_SN = A.SPEC_INST_SN");
        sql.append("            AND B.BUSINESS_UNIT = A.BUSINESS_UNIT");
        sql.append("            AND B.SPEC_INST_REV > A.SPEC_INST_REV");
        sql.append("        )");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnSpecInstructions.class);
        if(workOrder != null) {
            query.setParameter("workOrder", workOrder);
        }
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        if(partNumber != null) {
            query.setParameter("partNumber", partNumber);
        }
        if(operationCode != null) {
            query.setParameter("operationCode", operationCode);
        }
        if(stepOrder != null && stepOrderSub != null) {
            query.setParameter("stepOrder", stepOrder);
            query.setParameter("stepOrderSub", stepOrderSub);
        }

        List<SnSpecInstructions> specificInstructions = query.list();

//        GManufacturingPlan manufacturingPlan = getManufacturingPlan(planNumber, planRevision, businessUnitList, null);

        if(specificInstructions != null) {
            // commenting as these properties are being overwritten again by snSpecInstDAO.getSpecificInstructionDetails
//            specificInstructions = specificInstructions.stream()
//                    .map(item -> {
//                        item.setPlanNumber(manufacturingPlan.getPlanNumber());
//                        item.setPlanRevision(manufacturingPlan.getPlanRevision());
//                        item.setPlanApprovalStatus(manufacturingPlan.getPlanApprovalStatus());
//                        item.setPlanningApprovalType(manufacturingPlan.getPlanningApprovalType());
//                        return item;
//                    })
//                    .collect(Collectors.toList());
            for(SnSpecInstructions row: specificInstructions) {
                SnSpecInstructions instruction = snSpecInstDAO.getSpecificInstructionDetails(
                        row.getSpecInstSn(),
                        row.getBusinessUnit(),
                        null
                );
                BeanUtils.copyProperties(instruction, row);
            }
        }

        return specificInstructions;
    }

    public List<GManufacturingPlan> getAllPlanMatchingHeader(String partNumber,
                                                             String partRevision,
                                                             String alternate,
                                                             String routingRevision,
                                                             List<String> busienssUnitList,
                                                             Long ignoringPlanNumber,
                                                             long routeNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit" ,busienssUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber" ,partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partRevision" ,partRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        conditions.add(new QueryCondition(isNullorEmpty(alternate) ? ConditionType.NULL: ConditionType.EQ, "alternate", alternate));
        conditions.add(new QueryCondition(isNullorEmpty(routingRevision) ? ConditionType.NULL: ConditionType.EQ, "routingRevision", routingRevision));
        if(ignoringPlanNumber != null){
            conditions.add(new QueryCondition(ConditionType.NE, "planNumber" ,ignoringPlanNumber));
        }
        return queryList(GManufacturingPlan.class, conditions);
    }

    public List<SnSpecInstructions> getSpecificInstructionsForMfgPlan(String operationCode,
                                                                      Long stepOrder,
                                                                      Long stepOrderSub,
                                                                      long planNumber,
                                                                      long planRevision,
                                                                      String partNumber,
                                                                      String partRevision,
                                                                      String routingRevision,
                                                                      String alternate,
                                                                      List<String> businessUnitList,
                                                                      String substituteWorkOrder) {
        return getSpecificInstructionsForMfgPlan(
                operationCode,
                stepOrder,
                stepOrderSub,
                planNumber,
                planRevision,
                partNumber,
                partRevision,
                routingRevision,
                alternate,
                businessUnitList,
                substituteWorkOrder,
                        false);
    }

    public List<SnSpecInstructions> getSpecificInstructionsForMfgPlan(String operationCode,
                                                                      Long stepOrder,
                                                                      Long stepOrderSub,
                                                                      long planNumber,
                                                                      long planRevision,
                                                                      String partNumber,
                                                                      String partRevision,
                                                                      String routingRevision,
                                                                      String alternate,
                                                                      List<String> businessUnitList,
                                                                      String substituteWorkOrder,
                                                                      boolean shouldIncludeNullStep) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_SPEC_INSTRUCTIONS A");
        sql.append("        LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        WHERE A.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        AND A.OPERATION_CODE = :operationCode");

        if (planNumber > 0L && planRevision > 0L) {
            sql.append("        AND EXT.PLAN_NUMBER = :planNumber");
            sql.append("        AND EXT.PLAN_REVISION = :planRevision");
        }

        if (!isNullorEmpty(partNumber)) {
            sql.append("        AND A.PART_NUMBER = :partNumber");
        }

        if (!isNullorEmpty(partRevision)) {
            sql.append("        AND A.PART_REVISION = :partRevision");
        }

        if (!isNullorEmpty(routingRevision)) {
            sql.append("        AND A.ROUTING_REVISION = :routingRevision");
        }

        if (!isNullorEmpty(alternate)) {
            sql.append("        AND A.ALTERNATE = :alternate");
        }

        if (stepOrder != null) {
            if (shouldIncludeNullStep) {
                sql.append("        AND (A.STEP_ORDER = :stepOrder OR A.STEP_ORDER is NULL)");
            } else {
                sql.append("        AND A.STEP_ORDER = :stepOrder");
            }
        }

        if (stepOrderSub != null) {
            if (shouldIncludeNullStep) {
                sql.append("        AND (A.STEP_ORDER_SUB = :stepOrderSub OR A.STEP_ORDER_SUB is NULL)");
            } else {
                sql.append("        AND A.STEP_ORDER_SUB = :stepOrderSub");
            }
        }

        sql.append("        AND A.R_STATUS = 'A'");
        sql.append(" AND A.WORK_ORDER = :substituteWorkOrder ");
        sql.append("        AND NOT EXISTS (");
        sql.append("            SELECT 1 FROM SN_SPEC_INSTRUCTIONS B");
        sql.append("            WHERE B.SPEC_INST_SN = A.SPEC_INST_SN");
        sql.append("            AND B.BUSINESS_UNIT = A.BUSINESS_UNIT");
        sql.append("            AND B.SPEC_INST_REV > A.SPEC_INST_REV");
        sql.append("        )");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnSpecInstructions.class);
        query.setParameter("operationCode", operationCode);

        if (planNumber > 0L && planRevision > 0L) {
            query.setParameter("planNumber", planNumber);
            query.setParameter("planRevision", planRevision);
        }

        if (!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }

        if (!isNullorEmpty(partRevision)) {
            query.setParameter("partRevision", partRevision);
        }

        query.setParameterList("businessUnitList", businessUnitList);

        if (!isNullorEmpty(routingRevision)) {
            query.setParameter("routingRevision", routingRevision);
        }

        if (!isNullorEmpty(alternate)) {
            query.setParameter("alternate", alternate);
        }

        if (stepOrder != null) {
            query.setParameter("stepOrder", stepOrder);
        }

        if (stepOrderSub != null) {
            query.setParameter("stepOrderSub", stepOrderSub);
        }

        query.setParameter("substituteWorkOrder", substituteWorkOrder);

        List<SnSpecInstructions> specificInstructions = query.list();

        return specificInstructions;
    }

    /**
     * Batch pre-fetches all active spec instructions for a plan in a single query.
     * Uses NOT EXISTS for max-revision selection to avoid full table scan.
     * Called once before a per-step loop to avoid N+1 queries.
     */
    public List<SnSpecInstructions> getAllSpecInstForPlanBatch(long planNumber, long planRevision, List<String> businessUnitList, String workOrder) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_SPEC_INSTRUCTIONS A");
        sql.append("        LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        WHERE A.BUSINESS_UNIT IN (:businessUnitList)");
        sql.append("        AND EXT.PLAN_NUMBER = :planNumber");
        sql.append("        AND EXT.PLAN_REVISION = :planRevision");
        sql.append("        AND A.R_STATUS = 'A'");
        sql.append("        AND A.WORK_ORDER = :workOrder");
        sql.append("        AND NOT EXISTS (");
        sql.append("            SELECT 1 FROM SN_SPEC_INSTRUCTIONS B");
        sql.append("            WHERE B.SPEC_INST_SN = A.SPEC_INST_SN");
        sql.append("            AND B.BUSINESS_UNIT = A.BUSINESS_UNIT");
        sql.append("            AND B.SPEC_INST_REV > A.SPEC_INST_REV");
        sql.append("        )");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnSpecInstructions.class);
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        query.setParameter("workOrder", workOrder != null ? workOrder : "N/A");

        List<SnSpecInstructions> instructions = query.list();
        if (instructions != null) {
            for (SnSpecInstructions row : instructions) {
                SnSpecInstructions enriched = snSpecInstDAO.getSpecificInstructionDetails(
                        row.getSpecInstSn(), row.getBusinessUnit(), null);
                if (enriched != null) {
                    BeanUtils.copyProperties(enriched, row);
                }
            }
        }
        return instructions != null ? instructions : Collections.emptyList();
    }

    public void updateChildWorkOrdersApprovalStatus(Session session, String workOrder, String approvalStatus, String planApprovalType, String businessUnit, String loginId) {

        List<GWorkOrders> workOrderList = workOrderDAO.getChildWorkOrders(session, workOrder, businessUnit);
        Date now = dateUtils.getCurrentUTCDate();
        for (GWorkOrders childWO : workOrderList) {
            childWO.setDateModifiedRouting(now);
            childWO.setWhoModifiedRouting(loginId);
            childWO.setPlanApprovalStatus(approvalStatus);
            childWO.setPlanningApprovalType(planApprovalType);
            childWO.setAuditTrailRevision(childWO.getAuditTrailRevision() + 1);
            childWO.setWorkOrderRevision(childWO.getWorkOrderRevision() + 1);
            GWorkOrdersAudit workOrderAudit = new GWorkOrdersAudit();
            copyProperties(childWO, workOrderAudit);
            session.saveOrUpdate(childWO);
            session.saveOrUpdate(workOrderAudit);
        }
    }

    public List<GPlanAppr> getGPlanApprList(Session session, String planItem, String itemValue, long planNumber, long planRevision, String revision, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planItem", planItem));
        conditions.add(new QueryCondition(ConditionType.EQ, "itemValue", itemValue));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GPlanAppr.class, conditions, session);
    }

    public void sortPlanApprovalList(List<GPlanAppr> planApprListToSort) {
        Map<String, Long> planItemMap = new HashMap<>();
        planItemMap.put("PLAN HEADER", 1L);
        planItemMap.put("OPERATION CODE", 2L);
        planItemMap.put("ROUTING", 3L);
        planItemMap.put("INSTRUCTIONS", 4L);
        planApprListToSort.sort((GPlanAppr a, GPlanAppr b) -> {
            int returnVal;
            if (Objects.equals(planItemMap.get(a.getPlanItem()), planItemMap.get(b.getPlanItem()))) {
                if (a.getItemValue().compareTo(b.getItemValue()) == 0) {
                    if (Objects.equals(a.getAsmntOrder(), b.getAsmntOrder())) {
                        returnVal = (int) (a.getgPlanApprPk() - b.getgPlanApprPk());
                    } else if(a.getAsmntOrder() == null){
                        returnVal = -b.getAsmntOrder().intValue();
                    } else if(b.getAsmntOrder() == null){
                        returnVal = a.getAsmntOrder().intValue();
                    } else {
                        returnVal = (int) (a.getAsmntOrder() - b.getAsmntOrder());
                    }
                } else {
                    returnVal = a.getItemValue().compareTo(b.getItemValue());
                }
            } else {
                returnVal = 0;
                if(planItemMap.get(a.getPlanItem()) != null && planItemMap.get(b.getPlanItem()) != null) {
                    returnVal = (int) (planItemMap.get(a.getPlanItem()) - planItemMap.get(b.getPlanItem()));
                }
            }
            return returnVal;
        });
    }

    public List<String> getMatchingApprovalGrpListByLoginIdThroughSupplierRelation(String loginId, String businessUnit, Boolean siteCodeActivated) {
        List<String> result = new ArrayList<>();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT DISTINCT A.APPROVAL_GROUP FROM G_APPR_GRP_SUPP_REL A").append(getNolockString())
                .append("INNER JOIN AC_ID_SUPPLIER_REL B").append(getNolockString());
        sql.append("ON A.SUPPLIER_NUMBER  = B.SUPPLIER_NUMBER\n");
        if(siteCodeActivated) {
            sql.append("AND A.SITE_CODE = B.SITE_CODE \n");
        }
        sql.append("AND A.BUSINESS_UNIT = B.BUSINESS_UNIT \n");
        sql.append("WHERE B.LOGINID = :loginid and B.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginId);
        query.setParameter("businessUnit", businessUnit);

        List<Object> queryResponse = query.list();
        for (Object item : queryResponse) {
            result.add((String)item);
        };

        return result;
    }

    public List<Tuple> getManufacturingPlanForDashBoard(List<String> loginIds) {
        StringBuilder sql = new StringBuilder(1024);
        addLatestPlanRevisionSubQuery(sql);
        sql.append("SELECT \n")
                .append("   idToBum.BUSINESS_UNIT AS businessUnit, \n")
                .append("   idToBum.LOGINID AS loginId, \n")
                .append("   COUNT(DISTINCT mfgPlan.G_MANUFACTURING_PLAN_PK) AS planCount \n")
                .append("FROM AC_IDS_BUM idToBum").append(getNolockString())
                .append("JOIN G_MANUFACTURING_PLAN mfgPlan").append(getNolockString())
                .append("   ON mfgPlan.BUSINESS_UNIT = idToBum.BUSINESS_UNIT \n")
                .append("JOIN mfgPlanSubQuery\n")
                .append("   ON mfgPlan.PLAN_NUMBER = mfgPlanSubQuery.PLAN_NUMBER\n")
                .append("   AND mfgPlan.BUSINESS_UNIT = mfgPlanSubQuery.BUSINESS_UNIT\n")
                .append("   AND mfgPlan.PLAN_REVISION = mfgPlanSubQuery.LATEST_PLAN_REVISION\n")
                .append("JOIN G_PLAN_APPR planAppr").append(getNolockString())
                .append("   ON mfgPlan.PLAN_NUMBER = planAppr.PLAN_NUMBER \n")
                .append("   AND mfgPlan.PLAN_REVISION = planAppr.PLAN_REVISION \n")
                .append("   AND mfgPlan.BUSINESS_UNIT = planAppr.BUSINESS_UNIT \n")
                .append("LEFT JOIN AC_ID_SECGRP_REL idToSec").append(getNolockString())
                .append("   ON idToSec.LOGINID = idToBum.LOGINID \n")
                .append("   AND idToSec.BUSINESS_UNIT = idToBum.BUSINESS_UNIT \n")
                .append("LEFT JOIN G_SEC_TO_APPR_GRP secToAppr").append(getNolockString())
                .append("   ON secToAppr.SECURITY_GROUP = idToSec.SECURITY_GROUP \n")
                .append("   AND secToAppr.BUSINESS_UNIT = idToSec.BUSINESS_UNIT \n")
                .append("WHERE \n")
                .append("   idToBum.LOGINID IN (:loginIds) \n")
                .append("   AND mfgPlan.PLAN_APPROVAL_STATUS != 'APPROVED' \n")
                .append("   AND mfgPlan.R_STATUS = 'A' \n")
                .append("   AND ( \n")
                .append("       planAppr.APPROVEDBY").append(getCaseSensitiveCollation()).append("= secToAppr.APPROVAL_GROUP \n")
                .append("       OR planAppr.APPROVEDBY ").append(getCaseSensitiveCollation()).append("= idToBum.LOGINID \n")
                .append("   ) \n")
                .append("   AND planAppr.PLAN_ITEM IN ('PLAN HEADER', 'OPERATION CODE', 'INSTRUCTIONS', 'ROUTING') \n")
                .append("   AND planAppr.PLAN_APPROVAL_STATUS IS NULL \n")
                .append("GROUP BY \n")
                .append("   idToBum.BUSINESS_UNIT, idToBum.LOGINID");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<Tuple> query = session.createNativeQuery(sql.toString(), Tuple.class);
        query.setParameter("loginIds", loginIds);
        return query.list();
    }

    private void addLatestPlanRevisionSubQuery(StringBuilder sql) {
        sql.append("WITH mfgPlanSubQuery AS (\n")
                .append("    SELECT subPlan.PLAN_NUMBER, subPlan.BUSINESS_UNIT, MAX(subPlan.PLAN_REVISION) AS LATEST_PLAN_REVISION\n")
                .append("    FROM G_MANUFACTURING_PLAN subPlan").append(getNolockString())
                .append("    GROUP BY subPlan.PLAN_NUMBER, subPlan.BUSINESS_UNIT\n")
                .append(")\n");
    }

    public List<Tuple> getManufacturingPlanForDashBoard(List<String> approvalGroups, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        addLatestPlanRevisionSubQuery(sql);
        sql.append("SELECT \n")
                .append("   planAppr.APPROVEDBY AS approvalGroup, \n")
                .append("   COUNT(DISTINCT mfgPlan.G_MANUFACTURING_PLAN_PK) AS planCount \n")
                .append("FROM G_MANUFACTURING_PLAN mfgPlan").append(getNolockString())
                .append("JOIN mfgPlanSubQuery\n")
                .append("   ON mfgPlan.PLAN_NUMBER = mfgPlanSubQuery.PLAN_NUMBER\n")
                .append("   AND mfgPlan.BUSINESS_UNIT = mfgPlanSubQuery.BUSINESS_UNIT\n")
                .append("   AND mfgPlan.PLAN_REVISION = mfgPlanSubQuery.LATEST_PLAN_REVISION\n")
                .append("JOIN G_PLAN_APPR planAppr").append(getNolockString())
                .append("   ON mfgPlan.PLAN_NUMBER = planAppr.PLAN_NUMBER \n")
                .append("   AND mfgPlan.PLAN_REVISION = planAppr.PLAN_REVISION \n")
                .append("   AND mfgPlan.BUSINESS_UNIT = planAppr.BUSINESS_UNIT \n")
                .append("WHERE \n")
                .append("   mfgPlan.PLAN_APPROVAL_STATUS != 'APPROVED' \n")
                .append("   AND mfgPlan.R_STATUS = 'A' \n")
                .append("   AND mfgPlan.BUSINESS_UNIT = :businessUnit \n")
                .append("   AND planAppr.PLAN_ITEM IN ('PLAN HEADER', 'OPERATION CODE', 'INSTRUCTIONS', 'ROUTING') \n")
                .append("   AND planAppr.PLAN_APPROVAL_STATUS IS NULL \n")
                .append("   AND planAppr.APPROVEDBY").append(getCaseSensitiveCollation()).append("IN (:approvalGroups) \n")
                .append("GROUP BY \n")
                .append("   planAppr.APPROVEDBY");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<Tuple> query = session.createNativeQuery(sql.toString(), Tuple.class);
        query.setParameter("approvalGroups", approvalGroups);
        query.setParameter("businessUnit", businessUnit);
        return query.list();
    }

    public List<Tuple> getGPlanApprovalList(List<String> loginIds) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT \n")
                .append("   idToBum.BUSINESS_UNIT AS businessUnit, \n")
                .append("   idToBum.LOGINID AS loginId, \n")
                .append("   COUNT(DISTINCT planAppr.ITEM_VALUE) AS woCount \n")
                .append("FROM AC_IDS_BUM idToBum").append(getNolockString())
                .append("LEFT JOIN AC_ID_SECGRP_REL idToSec").append(getNolockString())
                .append("   ON idToSec.LOGINID = idToBum.LOGINID \n")
                .append("   AND idToSec.BUSINESS_UNIT = idToBum.BUSINESS_UNIT \n")
                .append("LEFT JOIN G_SEC_TO_APPR_GRP secToAppr").append(getNolockString())
                .append("   ON secToAppr.SECURITY_GROUP = idToSec.SECURITY_GROUP \n")
                .append("   AND secToAppr.BUSINESS_UNIT = idToSec.BUSINESS_UNIT \n")
                .append("JOIN G_PLAN_APPR planAppr").append(getNolockString())
                .append("   ON ( \n")
                .append("       planAppr.APPROVEDBY ").append(getCaseSensitiveCollation()).append("= secToAppr.APPROVAL_GROUP \n")
                .append("       OR planAppr.APPROVEDBY ").append(getCaseSensitiveCollation()).append("= idToBum.LOGINID \n")
                .append("   ) \n")
                .append("   AND planAppr.BUSINESS_UNIT = idToBum.BUSINESS_UNIT \n")
                .append("WHERE \n")
                .append("   idToBum.LOGINID IN (:loginIds) \n")
                .append("   AND planAppr.PLAN_ITEM = 'WORK ORDER' \n")
                .append("   AND planAppr.PLAN_APPROVAL_STATUS IS NULL \n")
                .append("GROUP BY \n")
                .append("   idToBum.BUSINESS_UNIT, idToBum.LOGINID");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<Tuple> query = session.createNativeQuery(sql.toString(), Tuple.class);
        query.setParameter("loginIds", loginIds);
        return query.list();
    }

    public List<Tuple> getGPlanApprovalList(List<String> approvalGroups, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT \n")
                .append("   planAppr.APPROVEDBY AS approvalGroup, \n")
                .append("   COUNT(DISTINCT planAppr.ITEM_VALUE) AS woCount \n")
                .append("FROM G_PLAN_APPR planAppr").append(getNolockString())
                .append("WHERE \n")
                .append("   planAppr.APPROVEDBY").append(getCaseSensitiveCollation()).append("IN (:approvalGroups) \n")
                .append("   AND planAppr.PLAN_ITEM = 'WORK ORDER' \n")
                .append("   AND planAppr.PLAN_APPROVAL_STATUS IS NULL \n")
                .append("   AND planAppr.BUSINESS_UNIT = :businessUnit \n")
                .append("GROUP BY \n")
                .append("   planAppr.APPROVEDBY");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<Tuple> query = session.createNativeQuery(sql.toString(), Tuple.class);
        query.setParameter("approvalGroups", approvalGroups);
        query.setParameter("businessUnit", businessUnit);
        return query.list();
    }
}
