// LINT_TAG 39FA14B8B332C0F4299D539A2266D86FAC20FFD9EE48D4DF4BF20F20000CB44B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import com.tiptech.tipqadatamodel.dto.FindFormRouteCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GRouteOperationStepsDetailsDTO;
import com.tiptech.tipqadatamodel.dto.RouteCodeDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListRequestDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

import static java.util.Objects.isNull;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.util.Pair;
import java.io.IOException;
import java.util.stream.Collectors;

/**
 *
 * @author mwi
 */
@Repository(value = "GRouteCodeDAO")
@Transactional
public class GRouteCodeDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    PaginationUtilDAO paginationUtilDAO;

    private static enum RouteCodeListColumns {
        routeCode(Map.of("dbName", "rc", "columnName1", "ROUTE_CODE", "dataType", "string")),
        routeDesc(Map.of("dbName", "rc", "columnName1", "ROUTE_DESC", "dataType", "string")),
        auditTrailRevision(Map.of("dbName", "rc", "columnName1", "AUDIT_TRAIL_REVISION", "dataType", "number")),
        rStatus(Map.of("dbName", "rc", "columnName1", "R_STATUS", "dataType", "string")),
        whoModified(Map.of("dbName", "rc", "columnName1", "WHO_MODIFIED", "dataType", "string")),
        dateModified(Map.of("dbName", "rc", "columnName1", "DATE_MODIFIED", "dataType", "date", "skipDateConversion", "true")),
        businessUnit(Map.of("dbName", "rc", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
        ncsn(Map.of("dbName", "rc", "columnName1", "NCSN", "dataType", "number")),
        ncNumber(Map.of("dbName", "rc", "columnName1", "NCNUMBER", "dataType", "string")),
        ncLetter(Map.of("dbName", "rc", "columnName1", "NC_LETTER", "dataType", "string")),
        lineNumber(Map.of("dbName", "rc", "columnName1", "LINE_NUMBER", "dataType", "number")),
        origRouteCode(Map.of("dbName", "rc", "columnName1", "ORIG_ROUTE_CODE", "dataType", "string")),
        workOrder(Map.of("dbName", "rc", "columnName1", "WORK_ORDER", "dataType", "string")),
        routingRevision(Map.of("dbName", "rc", "columnName1", "ROUTING_REVISION", "dataType", "string")),
        supersedePrev(Map.of("dbName", "rc", "columnName1", "SUPERSEDE_PREV", "dataType", "string")),
        hostMrpType(Map.of("dbName", "rc", "columnName1", "HOST_MRP_TYPE", "dataType", "string")),
        hostOrganization(Map.of("dbName", "rc", "columnName1", "HOST_ORGANIZATION", "dataType", "string")),
        hostManaged(Map.of("dbName", "rc", "columnName1", "HOST_MANAGED", "dataType", "string")),
        hostLastImportDate(Map.of("dbName", "rc", "columnName1", "HOST_LAST_IMPORT_DATE", "dataType", "date", "skipDateConversion", "true")),
        routeType(Map.of("dbName", "rc", "columnName1", "ROUTE_TYPE", "dataType", "string")),
        routeReleased(Map.of("dbName", "rc", "columnName1", "ROUTE_RELEASED", "dataType", "string")),
        routeNumber(Map.of("dbName", "rc", "columnName1", "ROUTE_NUMBER", "dataType", "number")),
        routingSequenceId(Map.of("dbName", "rc", "columnName1", "ROUTING_SEQUENCE_ID", "dataType", "number")),
        alternate(Map.of("dbName", "rc", "columnName1", "ALTERNATE", "dataType", "string")),
        grouteCodePk(Map.of("dbName", "rc", "columnName1", "G_ROUTE_CODE_PK", "dataType", "number")),
        planNumber(Map.of("dbName", "rc", "columnName1", "PLAN_NUMBER", "dataType", "number")),
        planRevision(Map.of("dbName", "rc", "columnName1", "PLAN_REVISION", "dataType", "number")),
        partNumber(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "PART_NUMBER", "dataType", "string")),
        partRevision(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "PART_REVISION", "dataType", "string")),

        // Operation Step related columns with table prefix 'op'
        operationCode(Map.of("dbName", "op", "columnName1", "OPERATION_CODE", "tableAlias", "op", "dataType", "string")),
        workCenter(Map.of("dbName", "op", "columnName1", "WORK_CENTER", "tableAlias", "op", "dataType", "string")),
        departmentCode(Map.of("dbName", "op", "columnName1", "DEPT_CODE", "tableAlias", "op", "dataType", "string")),
        processCode(Map.of("dbName", "op", "columnName1", "PROCESS_CODE", "tableAlias", "op", "dataType", "string")),
        toolNumber(Map.of("dbName", "op", "columnName1", "TOOL_NUM", "tableAlias", "op", "dataType", "string")),
        skillLevel(Map.of("dbName", "op", "columnName1", "SKILL_LEVEL", "tableAlias", "op", "dataType", "string")),

        // Work Center related columns
        workCenterDesc(Map.of("dbName", "G_WORK_CENTER", "columnName1", "WC_DESC", "dataType", "string"));

        private Map<String, String> routeCodeListColumnIndicator;

        private RouteCodeListColumns(Map<String, String> routeCodeListColumnIndicator) {
            this.routeCodeListColumnIndicator = routeCodeListColumnIndicator;
        }

        public Map<String, String> getRouteCodeListColumnIndicator() {
            return routeCodeListColumnIndicator;
        }

        public static Map<String, String> getMappedColumn(String key) {
            for (RouteCodeListColumns mapper : RouteCodeListColumns.values()) {
                if (mapper.name().equalsIgnoreCase(key)) {
                    return mapper.getRouteCodeListColumnIndicator();
                }
            }
            return null;
        }

        public static Map<String, Map<String, String>> toMap() {
            return Arrays.stream(values())
                    .collect(Collectors.toMap(
                            Enum::name,
                            GRouteCodeDAO.RouteCodeListColumns::getRouteCodeListColumnIndicator
                    ));
        }
    }



    
    public List<Object> getRouteCodeList (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT ROUTE_CODE routeCode \n");
        sql.append("FROM G_ROUTE_CODE \n");
        sql.append("WHERE BUSINESS_UNIT IN :buList \n");
        sql.append("AND R_STATUS = :rStatus \n");
        sql.append("AND PLAN_NUMBER = :pNumber \n");
        sql.append("AND PLAN_REVISION = :pRevision \n");
        sql.append("ORDER BY ROUTE_CODE ASC \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnitList);
        query.setParameter("rStatus", "A");
        query.setParameter("pNumber", 0L);
        query.setParameter("pRevision", 0L);
        List<Object> RouteCodeList = query.list();
        return RouteCodeList;
    }
    
    public List<GRouteCode> getRouteCodeAuditList (String routeCode, long routingSequenceId, List<String> businessUnitList,
                                                   Long routeNumber, String routingRevision, String alternate, Long planNumber, Long planRevision){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber == null ? 0L: routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber == null ? 0L: planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision == null ? 0L: planRevision));
        if (routingRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", routingRevision));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "routingRevision", null));
        }

        if (!StringHelper.isNullorEmpty(alternate)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }
        return queryList(GRouteCode.class, conditions, session);
    }
        
    public List<GRouteCode> getRouteCodeList (FindFormRouteCodeRequestDTO req, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(4092);
        sql.append(" SELECT DISTINCT rc.ROUTE_CODE, ");
        sql.append("rc.ROUTE_DESC, ");
        sql.append("rc.AUDIT_TRAIL_REVISION, ");
        sql.append("rc.R_STATUS, ");
        sql.append("rc.WHO_MODIFIED, ");
        sql.append("rc.DATE_MODIFIED, ");
        sql.append("rc.BUSINESS_UNIT, ");
        sql.append("rc.NCSN, ");
        sql.append("rc.NCNUMBER, ");
        sql.append("rc.NC_LETTER, ");
        sql.append("rc.LINE_NUMBER, ");
        sql.append("rc.ORIG_ROUTE_CODE, ");
        sql.append("rc.WORK_ORDER, ");
        sql.append("rc.ROUTING_REVISION, ");
        sql.append("rc.SUPERSEDE_PREV, ");
        sql.append("rc.HOST_MRP_TYPE, ");
        sql.append("rc.HOST_ORGANIZATION, ");
        sql.append("rc.HOST_LAST_IMPORT_DATE, ");
        sql.append("rc.ROUTE_TYPE, ");
        sql.append("rc.ROUTE_RELEASED, ");
        sql.append("rc.ROUTE_NUMBER, ");
        sql.append("rc.ROUTING_SEQUENCE_ID, ");
        sql.append("rc.ALTERNATE, ");
        sql.append("rc.G_ROUTE_CODE_PK, ");
        sql.append("rc.PLAN_NUMBER, ");
        sql.append("rc.PLAN_REVISION, ");
        sql.append("rc.PLAN_APPROVAL_STATUS, ");
        sql.append("rc.APPROVAL_MTSN, ");
        sql.append("rc.ATTACH_GRP_APPR ");
        sql.append(" FROM G_ROUTE_CODE rc ");
        getRouteMaxRevisionJoinSql(sql, "rc");
        sql.append(" WHERE rc.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND rc.R_STATUS = 'A' ");

        if(!StringHelper.isNullorEmpty(req.getAlternate())){
            if(req.getAlternate().contains("%") || req.getAlternate().contains("_")){
                sql.append(" AND rc.ALTERNATE LIKE :alternate ");
            }else{
                sql.append(" AND rc.ALTERNATE = :alternate ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                sql.append(" AND rc.ROUTE_DESC LIKE :description ");
            }else{
                sql.append(" AND rc.ROUTE_DESC = :description ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
            if(req.getHostOrganization().contains("%") || req.getHostOrganization().contains("_")){
                sql.append(" AND rc.HOST_ORGANIZATION LIKE :hostOrganization ");
            }else{
                sql.append(" AND rc.HOST_ORGANIZATION = :hostOrganization ");
            }
        }

        // TFS-2093935-JMW-0003.03: Host Managed filter (tri-state)
        if(!StringHelper.isNullorEmpty(req.getHostManaged())){
            sql.append(" AND rc.HOST_MANAGED = :hostManaged ");
        }

        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            if(req.getRouteCode().contains("%") || req.getRouteCode().contains("_")){
                sql.append(" AND rc.ROUTE_CODE LIKE :routeCode ");
            }else{
                sql.append(" AND rc.ROUTE_CODE = :routeCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingRevision())){
            if(req.getRoutingRevision().contains("%") || req.getRoutingRevision().contains("_")){
                sql.append(" AND rc.ROUTING_REVISION LIKE :routingRevision ");
            }else{
                sql.append(" AND rc.ROUTING_REVISION = :routingRevision ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
            if(req.getOrgRouteCode().contains("%") || req.getOrgRouteCode().contains("_")){
                sql.append(" AND rc.ORIG_ROUTE_CODE LIKE :orgRouteCode ");
            }else{
                sql.append(" AND rc.ORIG_ROUTE_CODE = :orgRouteCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
            if(req.getNcNumber().contains("%") || req.getNcNumber().contains("_")){
                sql.append(" AND rc.NCNUMBER LIKE :ncNumber ");
            }else{
                sql.append(" AND rc.NCNUMBER = :ncNumber ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingType())){
            if(req.getRoutingType().contains("%") || req.getRoutingType().contains("_")){
                sql.append(" AND rc.ROUTE_TYPE LIKE :routingType ");
            }else{
                sql.append(" AND rc.ROUTE_TYPE = :routingType ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
            sql.append(" AND rc.ROUTE_RELEASED = :routingReleased ");
            if(req.getRoutingReleased().contains("%") || req.getRoutingReleased().contains("_")){
                sql.append(" AND rc.ROUTE_RELEASED LIKE :routingReleased ");
            }else{
                sql.append(" AND rc.ROUTE_RELEASED = :routingReleased ");
            }
        }

        if(req.getRoutingNumber() != null){
            sql.append(" AND rc.ROUTE_NUMBER = :routingNumber ");
        }

        if( !isNull(req.getAuditTrailRevision()) && req.getAuditTrailRevision() != 0){
            sql.append(" AND rc.AUDIT_TRAIL_REVISION = :auditTrailRevision ");
        }

        if( req.getParentPlanNumber() != -1 ) {
            sql.append(" AND rc.PLAN_NUMBER = 0 ");
        } else if(req.getPlanNumber() != null){
            sql.append(" AND rc.PLAN_NUMBER = :planNumber ");
        } 

        if(req.getPlanRevision() != null){
            sql.append(" AND rc.PLAN_REVISION = :planRevision ");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);

        if(!StringHelper.isNullorEmpty(req.getAlternate())){
            query.setParameter("alternate", req.getAlternate());
        }

        if(!StringHelper.isNullorEmpty(req.getDescription())){
            query.setParameter("description", req.getDescription());
        }

        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
            query.setParameter("hostOrganization", req.getHostOrganization());
        }

        // TFS-2093935-JMW-0003.03: Host Managed parameter binding
        if(!StringHelper.isNullorEmpty(req.getHostManaged())){
            query.setParameter("hostManaged", req.getHostManaged());
        }

        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            query.setParameter("routeCode", req.getRouteCode());
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingRevision())){
            query.setParameter("routingRevision", req.getRoutingRevision());
        }

        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
            query.setParameter("orgRouteCode", req.getOrgRouteCode());
        }

        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
            query.setParameter("ncNumber", req.getNcNumber());
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingType())){
            query.setParameter("routingType", req.getRoutingType());
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
            query.setParameter("routingReleased", req.getRoutingReleased());
        }

        if(req.getRoutingNumber() != null ){
            query.setParameter("routingNumber", req.getRoutingNumber());
        }

        if( !isNull(req.getAuditTrailRevision()) && req.getAuditTrailRevision() != 0){
            query.setParameter("auditTrailRevision", req.getAuditTrailRevision());
        }

        if( req.getParentPlanNumber() == -1 && req.getPlanNumber() != null){
            query.setParameter("planNumber", req.getPlanNumber());
        }

        if(req.getPlanRevision()!= null){
            query.setParameter("planRevision", req.getPlanRevision());
        }

        List<Object[]> queryResult = query.list();
        List<GRouteCode> response = new ArrayList<>();

        for (Object[] record : queryResult){
            response.add(new GRouteCode(record));
        }

        return response;
    }
    
    public Boolean saveOrUpdateRouteCode(GRouteCode gRouteCode, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            saveOrUpdateRouteCodeCommon(session, gRouteCode, isNew);
            tx.commit();
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) {
                tx.rollback();
            }
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }

    public Boolean saveOrUpdateRouteCodeInCurrentTransaction(GRouteCode gRouteCode, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        Boolean isSuccess = false;
        try {
            saveOrUpdateRouteCodeCommon(session, gRouteCode, isNew);
            isSuccess = true;
        } catch (Exception e) {
            throw e;
        }
        return isSuccess;
    }

    public void saveOrUpdateRouteCodeCommon(Session session, GRouteCode gRouteCode, boolean isNew) {
        if(isNew){
            session.save(gRouteCode);
        } else{
            session.update(gRouteCode);
        }
    }
    
    public Boolean saveOrUpdateRouteCodeOpStep(GRouteOperationSteps operationStep, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isNew){
                session.save(operationStep);
            } else{
                session.update(operationStep);
            }
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public static String getSQLToJoinRouteOperationStepsAndRouteCode(String routeCodeAlias, String routeStepAlias, boolean joinRouteOperationStep, String joinType) {
        StringBuilder sql = new StringBuilder();
        
        if(joinType == null) {
            joinType = "LEFT";
        }
        sql.append(" ");
        sql.append(joinType).append(" JOIN ").append(joinRouteOperationStep ? "G_ROUTE_OPERATION_STEPS ":"G_ROUTE_CODE ");
        
        if(routeCodeAlias == null) {
            routeCodeAlias = "G_ROUTE_CODE";
        } else if (joinRouteOperationStep == false) {
            sql.append(routeCodeAlias);
        }
        
        if(routeStepAlias == null) {
            routeStepAlias = "G_ROUTE_OPERATION_STEPS";
        } else if (joinRouteOperationStep) {
            sql.append(routeStepAlias);
        }
        List<String> associatedColumns = new ArrayList<>();
        associatedColumns.add("ROUTE_CODE");
        associatedColumns.add("BUSINESS_UNIT");
        associatedColumns.add("AUDIT_TRAIL_REVISION");
        associatedColumns.add("ROUTING_SEQUENCE_ID");
        associatedColumns.add("PLAN_NUMBER");
        associatedColumns.add("PLAN_REVISION");
        
        List<String> associatedNullableColumns = new ArrayList<>();
        associatedNullableColumns.add("ROUTING_REVISION");
        associatedNullableColumns.add("ALTERNATE");
        String prefix = " ON ";
        for(String column: associatedColumns) {
            sql.append(prefix).append(getFormattedConditionToJoinRouteAndSteps(routeCodeAlias, routeStepAlias, column, false));
            prefix = " AND ";
        }
        for(String column: associatedNullableColumns) {
            sql.append(prefix).append(getFormattedConditionToJoinRouteAndSteps(routeCodeAlias, routeStepAlias, column, true));
            prefix = " AND ";
        }
        return sql.toString();
    }
    
    private static String getFormattedConditionToJoinRouteAndSteps(String routeCodeAlias, String routeStepAlias, String column, boolean isNullable) {
        StringBuilder sql = new StringBuilder();
        sql.append(" (");
        sql.append(routeCodeAlias).append(".").append(column).append(" = ").append(routeStepAlias).append(".").append(column);
        if(isNullable) {
            sql.append(" OR ( ")                                                                            // OR (
                    .append(routeCodeAlias).append(".").append(column).append(" IS NULL ")                  // G_ROUTE_CODE.COLUMN IS NULL
                    .append(" AND ").append(routeStepAlias).append(".").append(column).append(" IS NULL ")  // AND G_ROUTE_OPREATION_STEPS.COLUMN IS NULL
                    .append(" ) ");                                                                         // )
        }
        sql.append(") ");
        return sql.toString();
    }

    @Transactional
    public Map<Long, List<RoutingListDTO>> getRouteCodeQueryWithPagination(RoutingListRequestDTO req, List<String> businessUnitList, String loginId) {
        StringBuilder sql = new StringBuilder(2048);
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
        } else {
            currentDate = "SYSDATE";
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }

//        if(loadOptions.containsKey("filter")){
//            try{
//                JsonNode rootNode = objectMapper.readTree(loadOptions.get("filter"));
//                filterString = parseFilterOptionsToSqlString(rootNode);
//            }catch (IOException e){
//                e.printStackTrace();
//            }
//        }

        if(loadOptions.containsKey("filter")){
            String filterOptions = loadOptions.get("filter");
            Map<String, Map<String,String>> columnMapping = GRouteCodeDAO.RouteCodeListColumns.toMap();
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
        Map<Long, List<RoutingListDTO>> resultMap = new HashMap<>();

        sql.append("WITH FinalResults AS (");
        sql.append("SELECT DISTINCT ");
        sql.append("rc.ROUTE_CODE, ");
        sql.append("rc.ROUTE_DESC, ");
        sql.append("rc.AUDIT_TRAIL_REVISION, ");
        sql.append("rc.R_STATUS, ");
        sql.append("rc.WHO_MODIFIED, ");
        sql.append("rc.DATE_MODIFIED, ");
        sql.append("rc.BUSINESS_UNIT, ");
        sql.append("rc.NCSN, ");
        sql.append("rc.NCNUMBER, ");
        sql.append("rc.NC_LETTER, ");
        sql.append("rc.LINE_NUMBER, ");
        sql.append("rc.ORIG_ROUTE_CODE, ");
        sql.append("rc.WORK_ORDER, ");
        sql.append("rc.ROUTING_REVISION, ");
        sql.append("rc.SUPERSEDE_PREV, ");
        sql.append("rc.HOST_MRP_TYPE, ");
        sql.append("rc.HOST_ORGANIZATION, ");
        sql.append("rc.HOST_LAST_IMPORT_DATE, ");
        sql.append("rc.ROUTE_TYPE, ");
        sql.append("rc.ROUTE_RELEASED, ");
        sql.append("rc.ROUTE_NUMBER, ");
        sql.append("rc.ROUTING_SEQUENCE_ID, ");
        sql.append("rc.ALTERNATE, ");
        sql.append("rc.G_ROUTE_CODE_PK, ");
        sql.append("rc.PLAN_NUMBER, ");
        sql.append("rc.PLAN_REVISION, ");
        sql.append("G_MANUFACTURING_PLAN.PART_NUMBER, ");
        sql.append("G_MANUFACTURING_PLAN.PART_REVISION, ");
        sql.append("rc.HOST_MANAGED ");
        sql.append("FROM G_ROUTE_CODE rc ").append(lockString).append(" ");

        sql.append(GRouteCodeDAO.getSQLToJoinRouteOperationStepsAndRouteCode("rc", "op", true, null));
        sql.append(" LEFT JOIN G_WORK_CENTER ").append(lockString).append(" ON (G_WORK_CENTER.WORK_CENTER = op.WORK_CENTER AND G_WORK_CENTER.BUSINESS_UNIT = op.BUSINESS_UNIT) ");
        sql.append(" LEFT JOIN G_MANUFACTURING_PLAN ").append(lockString).append(" ON (rc.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER AND rc.PLAN_REVISION = G_MANUFACTURING_PLAN.PLAN_REVISION AND rc.BUSINESS_UNIT = G_MANUFACTURING_PLAN.BUSINESS_UNIT) ");

        getRouteMaxRevisionJoinSql(sql, "rc");

        sql.append(" WHERE rc.BUSINESS_UNIT IN (:businessUnitList) ");

        if(!StringHelper.isNullorEmpty(req.getrStatus())){
            if(req.getrStatus().equals("A")){
                sql.append(" AND rc.R_STATUS = 'A' ");
            }else{
                sql.append(" AND rc.R_STATUS = 'I' ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            if(req.getRouteCode().contains("%") || req.getRouteCode().contains("_")){
                sql.append(" AND rc.ROUTE_CODE LIKE :routeCode ");
            }else{
                sql.append(" AND rc.ROUTE_CODE = :routeCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                sql.append(" AND rc.ROUTE_DESC LIKE :description ");
            }else{
                sql.append(" AND rc.ROUTE_DESC = :description ");
            }
        }

        if(req.getRoutingNumber() != null){
            sql.append(" AND rc.ROUTE_NUMBER = :routingNumber ");
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
            sql.append(" AND rc.ROUTE_RELEASED = :routingReleased ");
        }

        if(req.getAuditTrailRevision()!= null){
            sql.append(" AND rc.AUDIT_TRAIL_REVISION = :auditTrailRevision ");
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingRevision())){
            if(req.getRoutingRevision().contains("%") || req.getRoutingRevision().contains("_")){
                sql.append(" AND rc.ROUTING_REVISION LIKE :routingRevision ");
            }else{
                sql.append(" AND rc.ROUTING_REVISION = :routingRevision ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getAlternate())){
            if(req.getAlternate().contains("%") || req.getAlternate().contains("_")){
                sql.append(" AND rc.ALTERNATE LIKE :alternate ");
            }else{
                sql.append(" AND rc.ALTERNATE = :alternate ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
            if(req.getHostOrganization().contains("%") || req.getHostOrganization().contains("_")){
                sql.append(" AND rc.HOST_ORGANIZATION LIKE :hostOrganization ");
            }else{
                sql.append(" AND rc.HOST_ORGANIZATION = :hostOrganization ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
            if(req.getOrgRouteCode().contains("%") || req.getOrgRouteCode().contains("_")){
                sql.append(" AND rc.ORIG_ROUTE_CODE LIKE :orgRouteCode ");
            }else{
                sql.append(" AND rc.ORIG_ROUTE_CODE = :orgRouteCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
            if(req.getNcNumber().contains("%") || req.getNcNumber().contains("_")){
                sql.append(" AND rc.NCNUMBER LIKE :ncNumber ");
            }else{
                sql.append(" AND rc.NCNUMBER = :ncNumber ");
            }
        }

        if(!isNull(req.getRoutingTypeList()) && req.getRoutingTypeList().size() > 0){
            sql.append(" AND rc.ROUTE_TYPE in (:routingTypeList) ");
        }

        if(req.getDateRevisedFrom() != null){
            sql.append(" AND rc.DATE_MODIFIED >= :dateRevisedFrom ");
        }
        if(req.getDateRevisedTo() != null){
            sql.append(" AND rc.DATE_MODIFIED <= :dateRevisedTo ");
        }

        if(!StringHelper.isNullorEmpty(req.getWhoModified())){
            if(req.getWhoModified().contains("%") || req.getWhoModified().contains("_")){
                sql.append(" AND rc.WHO_MODIFIED LIKE :whoModified ");
            }else{
                sql.append(" AND rc.WHO_MODIFIED = :whoModified ");
            }
        }

        if(req.getPlanNumber() != null ){
            sql.append(" AND rc.PLAN_NUMBER = :planNumber ");
        }
        if(req.getPlanRevision() != null ){
            sql.append(" AND rc.PLAN_REVISION = :planRevision ");
        }

        if(!StringHelper.isNullorEmpty(req.getOperationCode())){
            if(req.getOperationCode().contains("%") || req.getOperationCode().contains("_")){
                sql.append(" AND op.OPERATION_CODE LIKE :operationCode ");
            }else{
                sql.append(" AND op.OPERATION_CODE = :operationCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getWorkCenter())){
            if(req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")){
                sql.append(" AND op.WORK_CENTER LIKE :workCenter ");
            }else{
                sql.append(" AND op.WORK_CENTER = :workCenter ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDepartmentCode())){
            if(req.getDepartmentCode().contains("%") || req.getDepartmentCode().contains("_")){
                sql.append(" AND op.DEPT_CODE LIKE :departmentCode ");
            }else{
                sql.append(" AND op.DEPT_CODE = :departmentCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getProcessCode())){
            if(req.getProcessCode().contains("%") || req.getProcessCode().contains("_")){
                sql.append(" AND op.PROCESS_CODE LIKE :processCode ");
            }else{
                sql.append(" AND op.PROCESS_CODE = :processCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getToolNumber())){
            if(req.getToolNumber().contains("%") || req.getToolNumber().contains("_")){
                sql.append(" AND op.TOOL_NUM LIKE :toolNumber ");
            }else{
                sql.append(" AND op.TOOL_NUM = :toolNumber ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getSkillLevel())){
            if(req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")){
                sql.append(" AND op.SKILL_LEVEL LIKE :skillLevel ");
            }else{
                sql.append(" AND op.SKILL_LEVEL = :skillLevel ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getWorkCenterDesc())){
            if(req.getWorkCenterDesc().contains("%") || req.getWorkCenterDesc().contains("_")){
                sql.append(" AND G_WORK_CENTER.WC_DESC LIKE :workCenterDesc ");
            }else{
                sql.append(" AND G_WORK_CENTER.WC_DESC = :workCenterDesc ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_")){
                sql.append(" AND G_MANUFACTURING_PLAN.PART_NUMBER LIKE :partNumber ");
            }else{
                sql.append(" AND G_MANUFACTURING_PLAN.PART_NUMBER = :partNumber ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getPartRevision())){
            if(req.getPartRevision().contains("%") || req.getPartRevision().contains("_")){
                sql.append(" AND G_MANUFACTURING_PLAN.PART_REVISION LIKE :partRevision ");
            }else{
                sql.append(" AND G_MANUFACTURING_PLAN.PART_REVISION = :partRevision ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getHostManaged())){
            sql.append(" AND rc.HOST_MANAGED = :hostManaged ");
        }
        if(!filterString.isEmpty()) {
            sql.append(" AND ").append(filterString);
        }

        sql.append(")");

        sql.append(" SELECT FinalResults.*, COUNT(*) OVER() as TOTAL_COUNT FROM FinalResults ");


        if (!sortOptions.isEmpty()) {
            sql.append(" ORDER BY ");
            for (int i = 0; i < sortOptions.size(); i++) {
                if (i > 0) {
                    sql.append(", ");
                }
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String,String> mappedColumn = RouteCodeListColumns.getMappedColumn(sortSelector);
                String selectoString = mappedColumn != null ?
                    mappedColumn.get("columnName1") :
                    sortSelector.toUpperCase();
                // Bug 2441819: Apply case-insensitive sorting for string columns when dataType is available
                if (mappedColumn != null && "string".equals(mappedColumn.get("dataType"))) {
                    selectoString = "UPPER(COALESCE(" + selectoString + ", ''))";
                }
                sql.append(selectoString).append(" ").append(sortOrder);
                
                // Add Oracle-specific NULL handling to match SQL Server behavior
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    if ("ASC".equalsIgnoreCase(sortOrder)) {
                        sql.append(" NULLS FIRST");  // Blanks first in ascending
                    } else {
                        sql.append(" NULLS LAST");   // Blanks last in descending  
                    }
                }
            }
        } else {
            sql.append(" ORDER BY G_ROUTE_CODE_PK DESC ");
        }

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sql.append(" OFFSET :skipRows ROWS ");
            if(takeRows > 0) {
                sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
            }
        }
        else {
          sql.append(" OFFSET :skipRows ROWS ");
            if(takeRows > 0) {
                 sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
              }
         }

        logger.debug(sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());

        // **ALL EXISTING PARAMETER BINDING REMAINS THE SAME**
        // **REASON: Preserving existing query logic**
        query.setParameterList("businessUnitList", businessUnitList);

        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            query.setParameter("routeCode", req.getRouteCode());
        }

        if(!StringHelper.isNullorEmpty(req.getDescription())){
            query.setParameter("description", req.getDescription());
        }

        if(req.getRoutingNumber() != null ){
            query.setParameter("routingNumber", req.getRoutingNumber());
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
            query.setParameter("routingReleased", req.getRoutingReleased());
        }

        if(req.getAuditTrailRevision()!= null){
            query.setParameter("auditTrailRevision", req.getAuditTrailRevision());
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingRevision())){
            query.setParameter("routingRevision", req.getRoutingRevision());
        }

        if(!StringHelper.isNullorEmpty(req.getAlternate())){
            query.setParameter("alternate", req.getAlternate());
        }

        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
            query.setParameter("hostOrganization", req.getHostOrganization());
        }

        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
            query.setParameter("orgRouteCode", req.getOrgRouteCode());
        }

        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
            query.setParameter("ncNumber", req.getNcNumber());
        }

        if(!isNull(req.getRoutingTypeList()) && req.getRoutingTypeList().size() > 0){
            query.setParameterList("routingTypeList", req.getRoutingTypeList());
        }

        if(!StringHelper.isNullorEmpty(req.getOperationCode())){
            query.setParameter("operationCode", req.getOperationCode());
        }

        if(!StringHelper.isNullorEmpty(req.getWorkCenter())){
            query.setParameter("workCenter", req.getWorkCenter());
        }

        if(!StringHelper.isNullorEmpty(req.getDepartmentCode())){
            query.setParameter("departmentCode", req.getDepartmentCode());
        }

        if(!StringHelper.isNullorEmpty(req.getProcessCode())){
            query.setParameter("processCode", req.getProcessCode());
        }

        if(!StringHelper.isNullorEmpty(req.getToolNumber())){
            query.setParameter("toolNumber", req.getToolNumber());
        }

        if(!StringHelper.isNullorEmpty(req.getSkillLevel())){
            query.setParameter("skillLevel", req.getSkillLevel());
        }

        if(!StringHelper.isNullorEmpty(req.getWhoModified())){
            query.setParameter("whoModified", req.getWhoModified());
        }

        if(req.getPlanNumber() != null){
            query.setParameter("planNumber", req.getPlanNumber());
        }

        if(req.getPlanRevision() != null){
            query.setParameter("planRevision", req.getPlanRevision());
        }

        if(req.getDateRevisedFrom() != null){
            query.setParameter("dateRevisedFrom", req.getDateRevisedFrom());
        }

        if(req.getDateRevisedTo() != null){
            query.setParameter("dateRevisedTo", dateUtils.addDay(req.getDateRevisedTo(), 1));
        }

        if(!StringHelper.isNullorEmpty(req.getWorkCenterDesc())){
            query.setParameter("workCenterDesc", req.getWorkCenterDesc());
        }

        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            query.setParameter("partNumber", req.getPartNumber());
        }

        if(!StringHelper.isNullorEmpty(req.getPartRevision())){
            query.setParameter("partRevision", req.getPartRevision());
        }
        if(!StringHelper.isNullorEmpty(req.getHostManaged())){
            query.setParameter("hostManaged", req.getHostManaged());
        }

//        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
//            query.setParameter("skipRows", skipRows);
//            if(takeRows > 0) {
//                query.setParameter("takeRows", takeRows);
//            }
//        }

        query.setParameter("skipRows", skipRows);
            if(takeRows > 0) {
              query.setParameter("takeRows", takeRows);
           }


        List<Object[]> queryResponseList = query.list();
        List<RoutingListDTO> response = new ArrayList<>();

        for (Object[] element : queryResponseList) {
            totalCount = ((Number) element[element.length-1]).longValue();
            Object[] routingData = new Object[element.length - 1];
            System.arraycopy(element, 0, routingData, 0, element.length - 1);
            response.add(new RoutingListDTO(routingData));
        }

        resultMap.put(totalCount, response);
        return resultMap;
    }

    private String parseFilterOptionsToSqlString(JsonNode filterOptions) {
        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual() &&
                isComparisonOperator(filterOptions.get(1).asText())) {
            String dbColumnInfo = "";
            StringBuilder baseResultInfo = new StringBuilder();
            String column = filterOptions.get(0).asText();
            String operator = filterOptions.get(1).asText();
            String value = "";

            Map<String, String> mappedColumn = RouteCodeListColumns.getMappedColumn(column);

            if(mappedColumn != null) {
                if(mappedColumn.containsKey("dbName") && mappedColumn.containsKey("columnName1") && !mappedColumn.containsKey("columnName2")) {
                    String tablePrefix = mappedColumn.containsKey("tableAlias") ? mappedColumn.get("tableAlias") + "." : "rc.";
                    dbColumnInfo = tablePrefix + mappedColumn.get("columnName1");
                }
            } else {
                dbColumnInfo = "rc." + column.toUpperCase();
            }

            if (filterOptions.get(2).isTextual()) {
                value = filterOptions.get(2).asText();
            } else if (!filterOptions.get(2).isNull()) {
                value = filterOptions.get(2).asText();
            }

            if ("=".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" = '").append(value).append("'");
            } else if ("<>".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" <> '").append(value).append("'");
            } else if (">".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" > '").append(value).append("'");
            } else if (">=".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" >= '").append(value).append("'");
            } else if ("<".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" < '").append(value).append("'");
            } else if ("<=".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" <= '").append(value).append("'");
            } else if ("startswith".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" LIKE '").append(value).append("%'");
            } else if ("endswith".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" LIKE '%").append(value).append("'");
            } else if ("contains".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" LIKE '%").append(value).append("%'");
            } else if ("notcontains".equals(operator)) {
                baseResultInfo.append(dbColumnInfo).append(" NOT LIKE '%").append(value).append("%'");
            }

            return baseResultInfo.toString();
        } else if (filterOptions.isArray() && filterOptions.size() > 0) {
            // Handle complex filter arrays (AND/OR operations)
            if (filterOptions.size() >= 3 && filterOptions.get(1).isTextual()) {
                String operator = filterOptions.get(1).asText();
                if ("and".equals(operator) || "or".equals(operator)) {
                    StringBuilder filterString = new StringBuilder();
                    filterString.append("(");

                    String firstCondition = parseFilterOptionsToSqlString(filterOptions.get(0));
                    filterString.append(firstCondition);

                    for (int i = 2; i < filterOptions.size(); i += 2) {
                        if (i < filterOptions.size()) {
                            filterString.append(" ").append(operator.toUpperCase()).append(" ");
                            String condition = parseFilterOptionsToSqlString(filterOptions.get(i));
                            filterString.append(condition);
                        }
                    }

                    filterString.append(")");
                    return filterString.toString();
                }
            } else if (filterOptions.get(0).isTextual()) {
                String operator = filterOptions.get(0).asText();
                StringBuilder filterString = new StringBuilder();

                if ("and".equals(operator) || "or".equals(operator)) {
                    filterString.append("(");
                    for (int i = 1; i < filterOptions.size(); i++) {
                        JsonNode innerNode = filterOptions.get(i);
                        String innerFilterString = parseFilterOptionsToSqlString(innerNode);
                        if (i > 1) {
                            filterString.append(" ").append(operator.toUpperCase()).append(" ");
                        }
                        filterString.append(innerFilterString);
                    }
                    filterString.append(")");
                    return filterString.toString();
                } else if ("!".equals(operator) && filterOptions.size() > 1) {
                    return "NOT (" + parseFilterOptionsToSqlString(filterOptions.get(1)) + ")";
                }
            }
        }
        return "";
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
    
    public List<RoutingListDTO> getRouteCodeQuery (RoutingListRequestDTO req, List<String> businessUnitList, int limit){

        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT ");
        if (limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("TOP(:maxRecordCount) ");
        }
        sql.append("rc.ROUTE_CODE, ");
        sql.append("rc.ROUTE_DESC, ");
        sql.append("rc.AUDIT_TRAIL_REVISION, ");
        sql.append("rc.R_STATUS, ");
        sql.append("rc.WHO_MODIFIED, ");
        sql.append("rc.DATE_MODIFIED, ");
        sql.append("rc.BUSINESS_UNIT, ");
        sql.append("rc.NCSN, ");
        sql.append("rc.NCNUMBER, ");
        sql.append("rc.NC_LETTER, ");
        sql.append("rc.LINE_NUMBER, ");
        sql.append("rc.ORIG_ROUTE_CODE, ");
        sql.append("rc.WORK_ORDER, ");
        sql.append("rc.ROUTING_REVISION, ");
        sql.append("rc.SUPERSEDE_PREV, ");
        sql.append("rc.HOST_MRP_TYPE, ");
        sql.append("rc.HOST_ORGANIZATION, ");
        sql.append("rc.HOST_LAST_IMPORT_DATE, ");
        sql.append("rc.ROUTE_TYPE, ");
        sql.append("rc.ROUTE_RELEASED, ");
        sql.append("rc.ROUTE_NUMBER, ");
        sql.append("rc.ROUTING_SEQUENCE_ID, ");
        sql.append("rc.ALTERNATE, ");
        sql.append("rc.G_ROUTE_CODE_PK, ");
        sql.append("rc.PLAN_NUMBER, ");
        sql.append("rc.PLAN_REVISION, ");
        sql.append("G_MANUFACTURING_PLAN.PART_NUMBER, ");
        sql.append("G_MANUFACTURING_PLAN.PART_REVISION ");
        sql.append(" FROM G_ROUTE_CODE rc ");

//        if(!StringHelper.isNullorEmpty(req.getOperationCode()) 
//                || !StringHelper.isNullorEmpty(req.getWorkCenter()) 
//                || !StringHelper.isNullorEmpty(req.getDepartmentCode()) 
//                || !StringHelper.isNullorEmpty(req.getProcessCode()) 
//                || !StringHelper.isNullorEmpty(req.getToolNumber()) 
//                || !StringHelper.isNullorEmpty(req.getWorkCenterDesc()) 
//                || !StringHelper.isNullorEmpty(req.getSkillLevel())){
            sql.append(GRouteCodeDAO.getSQLToJoinRouteOperationStepsAndRouteCode("rc", "op", true, null));
            sql.append(" LEFT JOIN G_WORK_CENTER ON (G_WORK_CENTER.WORK_CENTER = op.WORK_CENTER AND G_WORK_CENTER.BUSINESS_UNIT = op.BUSINESS_UNIT) ");
            sql.append(" LEFT JOIN G_MANUFACTURING_PLAN ON (rc.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER AND rc.PLAN_REVISION = G_MANUFACTURING_PLAN.PLAN_REVISION AND rc.BUSINESS_UNIT = G_MANUFACTURING_PLAN.BUSINESS_UNIT) ");
//        }
//        if(!StringHelper.isNullorEmpty(req.getWorkCenterDesc()))
        
        getRouteMaxRevisionJoinSql(sql, "rc");

        sql.append(" WHERE rc.BUSINESS_UNIT IN (:businessUnitList) ");
        
        if(!StringHelper.isNullorEmpty(req.getrStatus())){
            if(req.getrStatus().equals("A")){
                sql.append(" AND rc.R_STATUS = 'A' ");
            }else{
                sql.append(" AND rc.R_STATUS = 'I' ");
            }
             
         }
        
        
        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            if(req.getRouteCode().contains("%") || req.getRouteCode().contains("_")){
                sql.append(" AND rc.ROUTE_CODE LIKE :routeCode "); 
            }else{
                sql.append(" AND rc.ROUTE_CODE = :routeCode "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                sql.append(" AND rc.ROUTE_DESC LIKE :description "); 
            }else{
                sql.append(" AND rc.ROUTE_DESC = :description "); 
            }
        }
        
        if(req.getRoutingNumber() != null){
            sql.append(" AND rc.ROUTE_NUMBER = :routingNumber "); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
            sql.append(" AND rc.ROUTE_RELEASED = :routingReleased ");  
        }
        
        if(req.getAuditTrailRevision()!= null){
            sql.append(" AND rc.AUDIT_TRAIL_REVISION = :auditTrailRevision "); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getRoutingRevision())){
            if(req.getRoutingRevision().contains("%") || req.getRoutingRevision().contains("_")){
                sql.append(" AND rc.ROUTING_REVISION LIKE :routingRevision "); 
            }else{
                sql.append(" AND rc.ROUTING_REVISION = :routingRevision "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getAlternate())){
            if(req.getAlternate().contains("%") || req.getAlternate().contains("_")){
                sql.append(" AND rc.ALTERNATE LIKE :alternate "); 
            }else{
                sql.append(" AND rc.ALTERNATE = :alternate "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
            if(req.getHostOrganization().contains("%") || req.getHostOrganization().contains("_")){
                sql.append(" AND rc.HOST_ORGANIZATION LIKE :hostOrganization "); 
            }else{
                sql.append(" AND rc.HOST_ORGANIZATION = :hostOrganization "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
            if(req.getOrgRouteCode().contains("%") || req.getOrgRouteCode().contains("_")){
                sql.append(" AND rc.ORIG_ROUTE_CODE LIKE :orgRouteCode "); 
            }else{
                sql.append(" AND rc.ORIG_ROUTE_CODE = :orgRouteCode "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
            if(req.getNcNumber().contains("%") || req.getNcNumber().contains("_")){
                sql.append(" AND rc.NCNUMBER LIKE :ncNumber "); 
            }else{
                sql.append(" AND rc.NCNUMBER = :ncNumber "); 
            }
        }
        
        if(!isNull(req.getRoutingTypeList()) && req.getRoutingTypeList().size() > 0){
            sql.append(" AND rc.ROUTE_TYPE in (:routingTypeList) ");
        }
        
        if(req.getDateRevisedFrom() != null){
            sql.append(" AND rc.DATE_MODIFIED >= :dateRevisedFrom "); 
        }
        if(req.getDateRevisedTo() != null){
            sql.append(" AND rc.DATE_MODIFIED <= :dateRevisedTo "); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getWhoModified())){
            if(req.getWhoModified().contains("%") || req.getWhoModified().contains("_")){
                sql.append(" AND rc.WHO_MODIFIED LIKE :whoModified "); 
            }else{
                sql.append(" AND rc.WHO_MODIFIED = :whoModified "); 
            }
        }

        //needs to be null because querying for 0 is a valid query
        if(req.getPlanNumber() != null ){
            sql.append(" AND rc.PLAN_NUMBER = :planNumber "); 
        }
        if(req.getPlanRevision() != null ){
            sql.append(" AND rc.PLAN_REVISION = :planRevision ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getOperationCode())){
            if(req.getOperationCode().contains("%") || req.getOperationCode().contains("_")){
                sql.append(" AND op.OPERATION_CODE LIKE :operationCode "); 
            }else{
                sql.append(" AND op.OPERATION_CODE = :operationCode "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())){
            if(req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")){
                sql.append(" AND op.WORK_CENTER LIKE :workCenter "); 
            }else{
                sql.append(" AND op.WORK_CENTER = :workCenter "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getDepartmentCode())){
            if(req.getDepartmentCode().contains("%") || req.getDepartmentCode().contains("_")){
                sql.append(" AND op.DEPT_CODE LIKE :departmentCode "); 
            }else{
                sql.append(" AND op.DEPT_CODE = :departmentCode "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getProcessCode())){
            if(req.getProcessCode().contains("%") || req.getProcessCode().contains("_")){
                sql.append(" AND op.PROCESS_CODE LIKE :processCode "); 
            }else{
                sql.append(" AND op.PROCESS_CODE = :processCode "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getToolNumber())){
            if(req.getToolNumber().contains("%") || req.getToolNumber().contains("_")){
                sql.append(" AND op.TOOL_NUM LIKE :toolNumber "); 
            }else{
                sql.append(" AND op.TOOL_NUM = :toolNumber "); 
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getSkillLevel())){
            if(req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")){
                sql.append(" AND op.SKILL_LEVEL LIKE :skillLevel "); 
            }else{
                sql.append(" AND op.SKILL_LEVEL = :skillLevel "); 
            }
        }
        
        
            
        
        
        if(!StringHelper.isNullorEmpty(req.getWorkCenterDesc())){
            if(req.getWorkCenterDesc().contains("%") || req.getWorkCenterDesc().contains("_")){
                sql.append(" AND G_WORK_CENTER.WC_DESC LIKE :workCenterDesc "); 
            }else{
                sql.append(" AND G_WORK_CENTER.WC_DESC = :workCenterDesc "); 
            }
        }

        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_")){
                sql.append(" AND G_MANUFACTURING_PLAN.PART_NUMBER LIKE :partNumber ");
            }else{
                sql.append(" AND G_MANUFACTURING_PLAN.PART_NUMBER = :partNumber ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getPartRevision())){
            if(req.getPartRevision().contains("%") || req.getPartRevision().contains("_")){
                sql.append(" AND G_MANUFACTURING_PLAN.PART_REVISION LIKE :partRevision ");
            }else{
                sql.append(" AND G_MANUFACTURING_PLAN.PART_REVISION = :partRevision ");
            }
        }

        if (limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("AND ROWNUM <= :maxRecordCount \n ");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnitList", businessUnitList);
                
        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
           query.setParameter("routeCode", req.getRouteCode()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getDescription())){
           query.setParameter("description", req.getDescription()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getDescription())){
           query.setParameter("description", req.getDescription()); 
        }
        
        if(req.getRoutingNumber() != null ){
            query.setParameter("routingNumber", req.getRoutingNumber()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
           query.setParameter("routingReleased", req.getRoutingReleased()); 
        }
        
        if(req.getAuditTrailRevision()!= null){
            query.setParameter("auditTrailRevision", req.getAuditTrailRevision()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getRoutingRevision())){
           query.setParameter("routingRevision", req.getRoutingRevision()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getAlternate())){
           query.setParameter("alternate", req.getAlternate()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
           query.setParameter("hostOrganization", req.getHostOrganization()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
           query.setParameter("orgRouteCode", req.getOrgRouteCode()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
           query.setParameter("ncNumber", req.getNcNumber()); 
        }

        if(!isNull(req.getRoutingTypeList()) && req.getRoutingTypeList().size() > 0){
            query.setParameterList("routingTypeList", req.getRoutingTypeList());
        }
        
        if(!StringHelper.isNullorEmpty(req.getOperationCode())){
           query.setParameter("operationCode", req.getOperationCode()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())){
           query.setParameter("workCenter", req.getWorkCenter()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getDepartmentCode())){
           query.setParameter("departmentCode", req.getDepartmentCode()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getProcessCode())){
           query.setParameter("processCode", req.getProcessCode()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getToolNumber())){
           query.setParameter("toolNumber", req.getToolNumber()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getSkillLevel())){
           query.setParameter("skillLevel", req.getSkillLevel()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getWhoModified())){
           query.setParameter("whoModified", req.getWhoModified()); 
        }
        
        if(req.getPlanNumber() != null){
            query.setParameter("planNumber", req.getPlanNumber()); 
        }

        if(req.getPlanRevision() != null){
            query.setParameter("planRevision", req.getPlanRevision());
        }

        if(req.getDateRevisedFrom() != null){
           query.setParameter("dateRevisedFrom", req.getDateRevisedFrom()); 
        }
                
        if(req.getDateRevisedTo() != null){
           query.setParameter("dateRevisedTo", dateUtils.addDay(req.getDateRevisedTo(), 1)); 
        }
                
        if(!StringHelper.isNullorEmpty(req.getWorkCenterDesc())){
            query.setParameter("workCenterDesc", req.getWorkCenterDesc()); 
        }
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            query.setParameter("partNumber", req.getPartNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getPartRevision())){
            query.setParameter("partRevision", req.getPartRevision());
        }
        if (limit > 0) {
            query.setParameter("maxRecordCount", limit);
        }
                
        List<Object[]> queryResult = query.list();
        
        List<RoutingListDTO> response = new ArrayList<>();
        
         for (Object[] record : queryResult){
             response.add(new RoutingListDTO(record));
         }
         
         return response;
    }

    public void getRouteMaxRevisionJoinSql(StringBuilder sql, String tableAlias) {
        sql.append(" inner join ( select ROUTE_CODE, PLAN_NUMBER, PLAN_REVISION, max(AUDIT_TRAIL_REVISION) as maxRev, ROUTING_SEQUENCE_ID, ROUTE_NUMBER, BUSINESS_UNIT, ROUTING_REVISION, ALTERNATE from G_ROUTE_CODE ");
        sql.append(" group by ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ROUTING_REVISION, ALTERNATE) rd ");
        sql.append(" on " + tableAlias +".ROUTE_CODE = rd.ROUTE_CODE ");
        sql.append(" AND " + tableAlias +".AUDIT_TRAIL_REVISION = rd.maxRev ");
        sql.append(" AND " + tableAlias +".ROUTING_SEQUENCE_ID = rd.ROUTING_SEQUENCE_ID ");
        sql.append(" AND " + tableAlias +".ROUTE_NUMBER = rd.ROUTE_NUMBER ");
        sql.append(" AND " + tableAlias +".BUSINESS_UNIT = rd.BUSINESS_UNIT ");
        sql.append(" AND " + tableAlias +".PLAN_NUMBER = rd.PLAN_NUMBER ");
        sql.append(" AND " + tableAlias +".PLAN_REVISION = rd.PLAN_REVISION ");
        sql.append(" AND ").append(getFormattedConditionToJoinRouteAndSteps(tableAlias, "rd", "ROUTING_REVISION", true));
        sql.append(" AND ").append(getFormattedConditionToJoinRouteAndSteps(tableAlias, "rd", "ALTERNATE", true));
    }
    
    public GRouteCode getRouteCodeDetail (String routeCode,Long auditTrailRevision, Long routingSequenceId,
            List<String> businessUnitList, String rStatus, long routeNumber, String routingRevision, String alternate){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        if (auditTrailRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "auditTrailRevision", auditTrailRevision));
        }

        if (routingRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", routingRevision));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "routingRevision", null));
        }

        if (alternate != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }
        List<GRouteCode> response = queryList(GRouteCode.class, conditions, session);
        if(response.size() == 1) {
            return response.get(0);
        } else if(response.isEmpty()) {
            return null;
        } else {
            for(GRouteCode code : response) {
                if(code.getBusinessUnit().equals(businessUnitList.get(0))) {
                    return code;
                }
            }
            return response.get(0);
        }
    }
    
    public GRouteCode getRouteCodeDetail (String routeCode, Long auditTrailRevision,
            Long routingSequenceId, List<String> businessUnitList,
            String rStatus, Long planNumber, Long planRevision, String routingRevision, String alternate) {
        
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        if (auditTrailRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "auditTrailRevision", auditTrailRevision));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        if (routingRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", routingRevision));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "routingRevision", null));
        }
        
        if (alternate != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }
        
        List<GRouteCode> response = queryList(GRouteCode.class, conditions, session);
        if(response.size() == 1) {
            return response.get(0);
        } else if(response.isEmpty()) {
            return null;
        } else {
            for(GRouteCode code : response) {
                if(code.getBusinessUnit().equals(businessUnitList.get(0))) {
                    return code;
                }
            }
            return response.get(0);
        }
    }
    
    public List<GRouteCode> getRouteCodeList (String routeCode,Long auditTrailRevision, Long routeNumber, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(routeCode)){
            conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        }
        if(auditTrailRevision != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "auditTrailRevision", auditTrailRevision));
        } 
        if(routeNumber != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        }
        List<GRouteCode> response = queryList(GRouteCode.class, conditions, session);
        return response;
    }
    
    public List<GRouteOperationSteps> getRouteOperationDetail (String routeCode,Long auditTrailRevision, Long routingSequenceId,
            List<String> businessUnitList, long routeNumber, Long planNumber, Long planRevision,
            String routingRevision, String alternate){
        return getRouteOperationDetail(routeCode, auditTrailRevision, routingSequenceId, businessUnitList, routeNumber, planNumber,
                planRevision, routingRevision, alternate,null);
    }

    public List<GRouteOperationSteps> getRouteOperationDetail (String routeCode,Long auditTrailRevision, Long routingSequenceId,
                                                               List<String> businessUnitList, long routeNumber, Long planNumber, Long planRevision,
                                                               String routingRevision, String alternate, List<String> launchExternalTypes){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        if(auditTrailRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "auditTrailRevision", auditTrailRevision));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        if(routingRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", routingRevision));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "routingRevision", null));
        }
        if(alternate != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }
        if(!isNull(launchExternalTypes) && launchExternalTypes.size() > 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "launchExternalType", launchExternalTypes));
        }

        List<GRouteOperationSteps> RouteStepList = queryList(GRouteOperationSteps.class, conditions, session);
        return RouteStepList;
    }

    public GRouteCode getRouteCode(String routeCode, List<String> businessUnitList, long routingSequenceId, long routeNumber,
                                   long planNumber, long planRevision, String routingRevision, String alternate) {
        return getRouteCode(routeCode, businessUnitList, routingSequenceId, routeNumber, planNumber, planRevision,
                routingRevision, alternate, "A");
    }

    public GRouteCode getRouteCode(String routeCode, List<String> businessUnitList, long routingSequenceId, long routeNumber,
                                   long planNumber, long planRevision, String routingRevision, String alternate, String rStatus) {
        if (StringHelper.isNullorEmpty(rStatus)) {
            rStatus = "A";
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        if (!StringHelper.isNullorEmpty(routingRevision)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", routingRevision));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "routingRevision", null));
        }
        
        if (!StringHelper.isNullorEmpty(alternate)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }

        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "auditTrailRevision"));
//        cr.setMaxResults(1);

        List<GRouteCode> routeCodeObjects = queryList(GRouteCode.class, conditions, orderConditions, session, 1);
        return routeCodeObjects.size() > 0 ? routeCodeObjects.get(0) : null;
    }

    //Not plan specific (ignoring routingRevision here)
    public GRouteCode getRouteCode(String routeCode, List<String> businessUnitList, long routingSequenceId, long routeNumber,
                                   long planNumber, long planRevision, String alternate ){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));

        if (!StringHelper.isNullorEmpty(alternate)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }

        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "auditTrailRevision"));

        List<GRouteCode> routeCodeObjects = queryList(GRouteCode.class, conditions, orderConditions, session, null, 1);
        return routeCodeObjects.size() > 0 ? routeCodeObjects.get(0) : null;
    }
    
    public GRouteCode getInactiveRouteCodeWithMaxRevision(String routeCode, List<String> businessUnitList, long routingSequenceId,
            long routeNumber, String routingRevision, String alternate  ){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "routingSequenceId", routingSequenceId));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "I"));
        if (!StringHelper.isNullorEmpty(routingRevision)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", routingRevision));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "routingRevision", null));
        }

        if (!StringHelper.isNullorEmpty(alternate)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "auditTrailRevision"));

        List<GRouteCode> routeCodeObjects = queryList(GRouteCode.class, conditions, orderConditions, session, null, 1);
        return routeCodeObjects.size() > 0 ? routeCodeObjects.get(0) : null;
    }
    
    public List<GWorkOrderOperationSteps> getOpCodesFromWo(String workOrder, List<String> businessUnitList, List<String> launchExternalTypeList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        if (!isNull(launchExternalTypeList) && launchExternalTypeList.size() > 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "launchExternalType", launchExternalTypeList));
        }
        List<GWorkOrderOperationSteps> opCodes = queryList(GWorkOrderOperationSteps.class, conditions, session);
        return opCodes;
    }

    public List<GRouteOperationStepsDetailsDTO> getRouteOperationStepList(String routeCode, Long auditTrailRevision, Long routeNumber,
                                                                          Long routingSequenceId, String businessUnit, List<String> businessUnitList, Long planNumber, Long planRevision,
                                                                          String routingRevision, String alternate) {
        return getRouteOperationStepList(routeCode, auditTrailRevision, routeNumber, routingSequenceId, businessUnit, businessUnitList, planNumber, planRevision,
                routingRevision, alternate, null);
    }
    
    public List<GRouteOperationStepsDetailsDTO> getRouteOperationStepList(String routeCode, Long auditTrailRevision, Long routeNumber,
            Long routingSequenceId, String businessUnit, List<String> businessUnitList, Long planNumber, Long planRevision,
            String routingRevision, String alternate, List<String> launchExternalTypeList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT G_ROUTE_OPERATION_STEPS.STEP_ORDER, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.STEP_ORDER_DESC, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.STEP_ORDER_SUB, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.OPERATION_CODE, ");
        sql.append(" G_OPERATION_HIST.OPERATION_DESC, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.OP_CONTROL_INSPECTION, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.OP_CONTROL_MANUFACTURING, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.OP_CONTROL_OSP, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.OPCODE_REVISION, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.REWORK_STEP, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.ALT_OPERATION, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.FROM_HOST, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.ROUTING_SEQUENCE_ID, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.ROUTE_NUMBER, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.OPERATION_HOURS, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT, ");
        sql.append(" G_OPERATION_EXT.COMMON_OPERATION, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.REWORK_TYPE, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.DEPT_CODE, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.WORK_CENTER, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.PRIORITY_OVERRIDE_TYPE, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.ROUTING_REVISION, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.ALTERNATE, ");
        sql.append(" G_OPERATION_HIST.PREVENT_IF_PRIOR_INCOMPLETE, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.ALTERNATE_GRP, ");
        sql.append(" G_ROUTE_OPERATION_STEPS.G_OPERATION_HIST_PK ");
        sql.append(" FROM G_ROUTE_OPERATION_STEPS  ");
        sql.append(" LEFT JOIN G_OPERATION_HIST ON (G_OPERATION_HIST.G_OPERATION_HIST_PK = G_ROUTE_OPERATION_STEPS.G_OPERATION_HIST_PK) ");
        sql.append(" LEFT JOIN G_OPERATION_EXT ON (G_OPERATION_HIST.G_OPERATION_PK = G_OPERATION_EXT.G_OPERATION_PK) AND (G_ROUTE_OPERATION_STEPS.OPCODE_REVISION = G_OPERATION_EXT.REVISION)\n");
        sql.append(" WHERE     ( G_ROUTE_OPERATION_STEPS.ROUTE_CODE = :routeCode )  ");
        sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.AUDIT_TRAIL_REVISION = :auditTrailRevision )  ");
        sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.ROUTE_NUMBER = :routeNumber )  ");
        sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit )  ");
        sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.ROUTING_SEQUENCE_ID = :routingSequenceId )  ");
        sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.PLAN_NUMBER = :planNumber )  ");
        sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.PLAN_REVISION = :planRevision )  ");
        if(routingRevision == null) {
            sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.ROUTING_REVISION IS NULL )  ");
        } else {
            sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.ROUTING_REVISION = :routingRevision )  ");
        }
        if(alternate == null) {
            sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.ALTERNATE IS NULL )  ");
        } else {
            sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.ALTERNATE = :alternate )  ");
        }
        if (!isNull(launchExternalTypeList) && launchExternalTypeList.size() > 0) {
            sql.append(" AND       ( G_ROUTE_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE IN (:launchExternalTypeList) )  ");
        }
        sql.append(" AND ( (G_OPERATION_HIST.OPERATION_CODE IS NULL) OR "); // Since left join, operation code could be null
        sql.append(" (G_OPERATION_HIST.PLAN_NUMBER = G_ROUTE_OPERATION_STEPS.PLAN_NUMBER AND G_OPERATION_HIST.PLAN_REVISION = G_ROUTE_OPERATION_STEPS.PLAN_REVISION )");
        sql.append("  OR (G_ROUTE_OPERATION_STEPS.PLAN_NUMBER != 0 AND G_OPERATION_EXT.COMMON_OPERATION = 'T' AND (");
        sql.append("  SELECT COUNT(*) FROM G_OPERATION OP2 ");
        sql.append("    WHERE OP2.OPERATION_CODE = G_ROUTE_OPERATION_STEPS.OPERATION_CODE ");
        sql.append("      AND OP2.PLAN_NUMBER = G_ROUTE_OPERATION_STEPS.PLAN_NUMBER ");
        sql.append("      AND OP2.PLAN_REVISION = G_ROUTE_OPERATION_STEPS.PLAN_REVISION ");
        sql.append("      AND OP2.BUSINESS_UNIT in (:businessUnitList) ) = 0 ) ");
        sql.append(" ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("routeCode", routeCode);
        query.setParameter("auditTrailRevision", auditTrailRevision);
        query.setParameter("routeNumber", routeNumber);
        query.setParameter("routingSequenceId", routingSequenceId);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        if (!isNull(launchExternalTypeList) && launchExternalTypeList.size() > 0) {
            query.setParameter("launchExternalTypeList", launchExternalTypeList);
        }
        if(routingRevision != null) {
            query.setParameter("routingRevision", routingRevision);
        } 
        if(alternate != null) {
            query.setParameter("alternate", alternate);
        } 
        List<Object[]> result = query.list();
        List<GRouteOperationStepsDetailsDTO> response = new ArrayList<>();
        result.forEach(element -> {
            response.add(new GRouteOperationStepsDetailsDTO(element));
        });
        return response;
    }

    
    public GRouteCode getRouteCodeByManufacturingPlan(Long planNumber, Long planRevision, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getRouteCodeByManufacturingPlan(planNumber, planRevision, businessUnitList, session);
    }
    public GRouteCode getRouteCodeByManufacturingPlan(Long planNumber, Long planRevision, List<String> businessUnitList, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(session, GRouteCode.class, conditions);
    }
    
    public List<GRouteCode> getRouteCodeListByManufacturingPlan(String routeCode, Long planNumber, Long planRevision, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        return queryList(GRouteCode.class, conditions);
    }

    public GRouteCode getLatestRouteCodeByManufacturingPlan(Long planNumber, Long planRevision,
                                                            List<String> businessUnitList, String rStatus) {
        return getLatestRouteCodeByManufacturingPlan(planNumber, planRevision, businessUnitList, rStatus, null);
    }
    
    public GRouteCode getLatestRouteCodeByManufacturingPlan(Long planNumber, Long planRevision,
                                                            List<String> businessUnitList, String rStatus, String routeCode) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * FROM G_ROUTE_CODE");
        sql.append("        WHERE PLAN_NUMBER = :planNumber");
        sql.append("        AND PLAN_REVISION = :planRevision");
        sql.append("        AND BUSINESS_UNIT IN ( :businessUnitList )");
        if(!StringHelper.isNullorEmpty(rStatus)){
            sql.append("        AND R_STATUS = :rStatus");
        }
        if(!StringHelper.isNullorEmpty(routeCode)) {
            sql.append("  AND ROUTE_CODE = :routeCode");
        }
        sql.append("        ORDER BY AUDIT_TRAIL_REVISION DESC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), GRouteCode.class);
        
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        query.setParameter("businessUnitList", businessUnitList);
        if(!StringHelper.isNullorEmpty(rStatus)){
            query.setParameter("rStatus", rStatus);
        }
        if(!StringHelper.isNullorEmpty(routeCode)){
            query.setParameter("routeCode", routeCode);
        }
        query.setFirstResult(0);
        query.setMaxResults(1);
        return (GRouteCode) query.uniqueResult();
    }
    
    public List<SnSpecInstructions> getSnSpecInstForOperationAndPlan(String operationCode, String partNumber, String partRevision, long planNumber, long planRevision, Long stepOrder, Long stepOrderSub, List<String> businessUnitList) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT SPEC_A.* FROM SN_SPEC_INSTRUCTIONS SPEC_A");
        sb.append("     LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT SPEC_EXT");
        sb.append("     ON SPEC_A.SPEC_INST_SN = SPEC_EXT.SPEC_INST_SN");
        sb.append("     AND SPEC_A.BUSINESS_UNIT = SPEC_EXT.BUSINESS_UNIT");
        sb.append("     AND SPEC_A.SPEC_INST_REV = SPEC_EXT.SPEC_INST_REV");
        sb.append("     INNER JOIN (SELECT SPEC_INST_SN, BUSINESS_UNIT, MAX(SPEC_INST_REV) SPEC_INST_REV");
        sb.append("     FROM SN_SPEC_INSTRUCTIONS GROUP BY SPEC_INST_SN, BUSINESS_UNIT) SPEC_B");
        sb.append("     ON SPEC_A.SPEC_INST_SN = SPEC_B.SPEC_INST_SN");
        sb.append("     AND SPEC_A.SPEC_INST_REV = SPEC_B.SPEC_INST_REV");
        sb.append("     AND SPEC_A.BUSINESS_UNIT = SPEC_B.BUSINESS_UNIT");
        sb.append("     WHERE SPEC_A.OPERATION_CODE = :operationCode");
        sb.append("     AND SPEC_A.WORK_ORDER = 'N/A'");
        sb.append("     AND SPEC_A.R_STATUS = 'A'");
        
        if(StringHelper.isNullorEmpty(partNumber)) {
            sb.append("     AND SPEC_A.PART_NUMBER = 'N/A'");
        } else {
            sb.append("     AND SPEC_A.PART_NUMBER = :partNumber");
        }
        if(StringHelper.isNullorEmpty(partRevision)) {
            sb.append("     AND SPEC_A.PART_REVISION = 'N/A'");
        } else {
            sb.append("     AND SPEC_A.PART_REVISION = :partRevision");
        }
        if(stepOrder != null) {
            sb.append("     AND SPEC_A.STEP_ORDER = :stepOrder");
        }
        if(stepOrderSub != null) {
            sb.append("     AND SPEC_A.STEP_ORDER_SUB = :stepOrderSub");
        }
        
        sb.append("     AND SPEC_EXT.PLAN_NUMBER = :planNumber");
        sb.append("     AND SPEC_EXT.PLAN_REVISION = :planRevision");
        sb.append("     AND SPEC_A.BUSINESS_UNIT IN (:businessUnitList)");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString(), SnSpecInstructions.class);
        query.setParameter("operationCode", operationCode);
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        if(!StringHelper.isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if(!StringHelper.isNullorEmpty(partRevision)) {
            query.setParameter("partRevision", partRevision);
        }
        if(stepOrder != null) {
            query.setParameter("stepOrder", stepOrder);
        }
        if(stepOrderSub != null) {
            query.setParameter("stepOrderSub", stepOrderSub);
        }
        
        return query.list();
    }
    
    public SnSpecInstructions getSnSpecInstructionBySnAndRev(Session session, Long specInstSn, Long specInstRev, List<String> businessUnitList) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstRev", specInstRev));
        return querySingle(session, SnSpecInstructions.class, conditions);
    }
    
    public List<SnSpecInstructions> getSnSpecInstructionByPlan(List<String> businessUnitList, Long planNumber, Long planRevision){
        List<SnSpecInstructions> instructionList = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT A.*\n"
                + " FROM SN_SPEC_INSTRUCTIONS A "
                + " INNER JOIN SN_SPEC_INSTRUCTIONS_EXT C "
                + " ON A.SN_SPEC_INSTRUCTIONS_PK = C.SN_SPEC_INSTRUCTIONS_PK ");
        
        sb.append(" WHERE C.PLAN_NUMBER = :planNumber ");
        sb.append(" AND A.R_STATUS = 'A' ");
        sb.append(" AND C.PLAN_REVISION = :planRevision ");
        sb.append(" AND A.BUSINESS_UNIT IN (:businessUnitList) ");
        NativeQuery query = session.createNativeQuery(sb.toString()).addEntity(SnSpecInstructions.class);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        instructionList = query.list();
        return instructionList;
    }

    public List<SnSpecInstructionsExt> getSnSpecInstructionExtByPlan(List<String> businessUnitList, Long planNumber, Long planRevision){
        List<SnSpecInstructionsExt> instructionList = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT C.*\n"
                + " FROM SN_SPEC_INSTRUCTIONS A "
                + " INNER JOIN SN_SPEC_INSTRUCTIONS_EXT C "
                + " ON A.SN_SPEC_INSTRUCTIONS_PK = C.SN_SPEC_INSTRUCTIONS_PK ");

        sb.append(" WHERE C.PLAN_NUMBER = :planNumber ");
        sb.append(" AND A.R_STATUS = 'A' ");
        sb.append(" AND C.PLAN_REVISION = :planRevision ");
        sb.append(" AND A.BUSINESS_UNIT IN (:businessUnitList) ");
        NativeQuery query = session.createNativeQuery(sb.toString()).addEntity(SnSpecInstructionsExt.class);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        instructionList = query.list();
        return instructionList;
    }

    public List<GRouteOperationSteps> getRouteOperationStepsByOperation(String operationCode, Long planNumber, Long planRevision, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList();
        
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        if(planNumber != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        }
        if(planRevision != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        return queryList(GRouteOperationSteps.class, conditions);
    }
    
    public GRouteCode getLatestRouteCode(String routeCode, Long routeNumber, List<String> businessUnitList, Long routingSequenceNum,
            Long planNumber, Long planRevision, String routingRevision, String alternate) {
        StringBuilder sql = new StringBuilder(1024);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("SELECT * FROM G_ROUTE_CODE");
        } else {
            sql.append("SELECT TOP 1 * FROM G_ROUTE_CODE");
        }
        
        sql.append("        WHERE ROUTE_CODE = :routeCode");
        sql.append("        AND ROUTE_NUMBER = :routeNumber");
        sql.append("        AND ROUTING_SEQUENCE_ID = :routingSequenceNum");
        sql.append("        AND BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        AND PLAN_NUMBER = :planNumber");
        sql.append("        AND PLAN_REVISION = :planRevision");
        if(StringHelper.isNullorEmpty(routingRevision)) {
            sql.append(" AND       ( ROUTING_REVISION IS NULL )  ");
        } else {
            sql.append(" AND       ( ROUTING_REVISION = :routingRevision )  ");
        }
        if(StringHelper.isNullorEmpty(alternate)) {
            sql.append(" AND       ( ALTERNATE IS NULL )  ");
        } else {
            sql.append(" AND       ( ALTERNATE = :alternate )  ");
        }
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("    AND rownum = 1");
        }
        sql.append("        ORDER BY AUDIT_TRAIL_REVISION DESC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), GRouteCode.class);
        
        query.setParameter("routeCode", routeCode);
        query.setParameter("routeNumber", routeNumber);
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("routingSequenceNum", routingSequenceNum);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        if (!StringHelper.isNullorEmpty(routingRevision)) {
            query.setParameter("routingRevision", routingRevision);
        }
        
        if (!StringHelper.isNullorEmpty(alternate)) {
            query.setParameter("alternate", alternate);
        }
        
        return (GRouteCode) query.uniqueResult();
    }
    
    public List<RouteCodeDTO> getRouteCodeFindFormList (FindFormRouteCodeRequestDTO req, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(4092);
        sql.append(" SELECT DISTINCT ");
        sql.append("rc.ROUTE_CODE, ");
        sql.append("rc.ROUTE_DESC, ");
        sql.append("rc.AUDIT_TRAIL_REVISION, ");
        sql.append("rc.R_STATUS, ");
        sql.append("rc.WHO_MODIFIED, ");
        sql.append("rc.DATE_MODIFIED, ");
        sql.append("rc.BUSINESS_UNIT, ");
        sql.append("rc.NCSN, ");
        sql.append("rc.NCNUMBER, ");
        sql.append("rc.NC_LETTER, ");
        sql.append("rc.LINE_NUMBER, ");
        sql.append("rc.ORIG_ROUTE_CODE, ");
        sql.append("rc.WORK_ORDER, ");
        sql.append("rc.ROUTING_REVISION, ");
        sql.append("rc.SUPERSEDE_PREV, ");
        sql.append("rc.HOST_MRP_TYPE, ");
        sql.append("rc.HOST_ORGANIZATION, ");
        sql.append("rc.HOST_LAST_IMPORT_DATE, ");
        sql.append("rc.ROUTE_TYPE, ");
        sql.append("rc.ROUTE_RELEASED, ");
        sql.append("rc.ROUTE_NUMBER, ");
        sql.append("rc.ROUTING_SEQUENCE_ID, ");
        sql.append("rc.ALTERNATE, ");
        sql.append("rc.G_ROUTE_CODE_PK, ");
        sql.append("rc.PLAN_NUMBER, ");
        sql.append("rc.PLAN_REVISION, ");
        sql.append("rc.PLAN_APPROVAL_STATUS, ");
        sql.append("rc.APPROVAL_MTSN, ");
        sql.append("rc.ATTACH_GRP_APPR, ");
        sql.append("rc.HOST_MANAGED, ");
        sql.append(" gmp.PART_NUMBER, ");
        sql.append(" gmp.PART_REVISION ");
        sql.append(" FROM G_ROUTE_CODE rc ");
//        if (req.getParentPlanNumber() != -1) {
//            sql.append(" INNER JOIN ( SELECT ROUTE_CODE, PLAN_NUMBER, PLAN_REVISION, ROUTING_SEQUENCE_ID, ROUTE_NUMBER, BUSINESS_UNIT, max(AUDIT_TRAIL_REVISION) as maxRev  from G_ROUTE_CODE ");
//            sql.append(" group by ROUTE_CODE, PLAN_NUMBER, PLAN_REVISION, ROUTING_SEQUENCE_ID, ROUTE_NUMBER, BUSINESS_UNIT) rd ");
//            sql.append(" on rc.ROUTE_CODE = rd.ROUTE_CODE AND rc.BUSINESS_UNIT = rd.BUSINESS_UNIT AND rc.AUDIT_TRAIL_REVISION = rd.maxRev AND rc.PLAN_NUMBER = rd.PLAN_NUMBER AND rc.PLAN_REVISION = rd.PLAN_REVISION  ");
//        }
//        else {
//            sql.append(" INNER JOIN ( SELECT ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_NUMBER, BUSINESS_UNIT, max(AUDIT_TRAIL_REVISION) as maxRev  from G_ROUTE_CODE ");
//            sql.append(" group by ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_NUMBER, BUSINESS_UNIT) rd ");
//            sql.append(" on rc.ROUTE_CODE = rd.ROUTE_CODE AND rc.BUSINESS_UNIT = rd.BUSINESS_UNIT AND rc.AUDIT_TRAIL_REVISION = rd.maxRev ");
//        }
        getRouteMaxRevisionJoinSql(sql, "rc");
        sql.append(" LEFT JOIN G_MANUFACTURING_PLAN gmp ON gmp.PLAN_NUMBER = rc.PLAN_NUMBER AND gmp.PLAN_REVISION = rc.PLAN_REVISION AND gmp.BUSINESS_UNIT = rc.BUSINESS_UNIT ");
        sql.append(" WHERE rc.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND rc.R_STATUS = 'A' ");

        if(!StringHelper.isNullorEmpty(req.getAlternate())){
            if(req.getAlternate().contains("%") || req.getAlternate().contains("_")){
                sql.append(" AND rc.ALTERNATE LIKE :alternate ");
            }else{
                sql.append(" AND rc.ALTERNATE = :alternate ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                sql.append(" AND rc.ROUTE_DESC LIKE :description ");
            }else{
                sql.append(" AND rc.ROUTE_DESC = :description ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
            if(req.getHostOrganization().contains("%") || req.getHostOrganization().contains("_")){
                sql.append(" AND rc.HOST_ORGANIZATION LIKE :hostOrganization ");
            }else{
                sql.append(" AND rc.HOST_ORGANIZATION = :hostOrganization ");
            }
        }

        // TFS-2093935-JMW-0003.03: Host Managed filter (tri-state)
        if(!StringHelper.isNullorEmpty(req.getHostManaged())){
            sql.append(" AND rc.HOST_MANAGED = :hostManaged ");
        }

        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            if(req.getRouteCode().contains("%") || req.getRouteCode().contains("_")){
                sql.append(" AND rc.ROUTE_CODE LIKE :routeCode ");
            }else{
                sql.append(" AND rc.ROUTE_CODE = :routeCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingRevision())){
            if(req.getRoutingRevision().contains("%") || req.getRoutingRevision().contains("_")){
                sql.append(" AND rc.ROUTING_REVISION LIKE :routingRevision ");
            }else{
                sql.append(" AND rc.ROUTING_REVISION = :routingRevision ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
            if(req.getOrgRouteCode().contains("%") || req.getOrgRouteCode().contains("_")){
                sql.append(" AND rc.ORIG_ROUTE_CODE LIKE :orgRouteCode ");
            }else{
                sql.append(" AND rc.ORIG_ROUTE_CODE = :orgRouteCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
            if(req.getNcNumber().contains("%") || req.getNcNumber().contains("_")){
                sql.append(" AND rc.NCNUMBER LIKE :ncNumber ");
            }else{
                sql.append(" AND rc.NCNUMBER = :ncNumber ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingType())){
            if(req.getRoutingType().contains("%") || req.getRoutingType().contains("_")){
                sql.append(" AND rc.ROUTE_TYPE LIKE :routingType ");
            }else{
                sql.append(" AND rc.ROUTE_TYPE = :routingType ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
            sql.append(" AND rc.ROUTE_RELEASED = :routingReleased ");
            if(req.getRoutingReleased().contains("%") || req.getRoutingReleased().contains("_")){
                sql.append(" AND rc.ROUTE_RELEASED LIKE :routingReleased ");
            }else{
                sql.append(" AND rc.ROUTE_RELEASED = :routingReleased ");
            }
        }

        if(req.getRoutingNumber() != null){
            sql.append(" AND rc.ROUTE_NUMBER = :routingNumber ");
        }

        if( !isNull(req.getAuditTrailRevision()) && req.getAuditTrailRevision() != 0){
            sql.append(" AND rc.AUDIT_TRAIL_REVISION = :auditTrailRevision ");
        } 
        
        if(!isNull(req.getPlanNumber())){
            sql.append(" AND rc.PLAN_NUMBER = :planNumber ");
        }
        
        if(!isNull(req.getPlanRevision())){
            sql.append(" AND rc.PLAN_REVISION = :planRevision ");
        }
        
        /*if (req.getParentPlanNumber() != -1 ) {
            sql.append(" AND rc.PLAN_NUMBER <> :parentPlanNumber ");
        }*/
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_")){
                sql.append(" AND gmp.PART_NUMBER LIKE :partNumber ");
            }else{
                sql.append(" AND gmp.PART_NUMBER = :partNumber ");
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartRevision())){
            if(req.getPartRevision().contains("%") || req.getPartRevision().contains("_")){
                sql.append(" AND gmp.PART_REVISION LIKE :partRevision ");
            }else{
                sql.append(" AND gmp.PART_REVISION = :partRevision ");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getPlanApprovalStatus())) {
            sql.append(" AND rc.PLAN_APPROVAL_STATUS = :planApprovalStatus ");
        }

        sql.append(" ORDER BY rc.ROUTE_CODE ASC ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnitList", businessUnitList);

        if(!StringHelper.isNullorEmpty(req.getAlternate())){
            query.setParameter("alternate", req.getAlternate());
        }

        if(!StringHelper.isNullorEmpty(req.getDescription())){
            query.setParameter("description", req.getDescription());
        }

        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
            query.setParameter("hostOrganization", req.getHostOrganization());
        }

        // TFS-2093935-JMW-0003.03: Host Managed parameter binding
        if(!StringHelper.isNullorEmpty(req.getHostManaged())){
            query.setParameter("hostManaged", req.getHostManaged());
        }

        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            query.setParameter("routeCode", req.getRouteCode());
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingRevision())){
            query.setParameter("routingRevision", req.getRoutingRevision());
        }

        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
            query.setParameter("orgRouteCode", req.getOrgRouteCode());
        }

        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
            query.setParameter("ncNumber", req.getNcNumber());
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingType())){
            query.setParameter("routingType", req.getRoutingType());
        }

        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
            query.setParameter("routingReleased", req.getRoutingReleased());
        }

        if(req.getRoutingNumber() != null ){
            query.setParameter("routingNumber", req.getRoutingNumber());
        }

        if( !isNull(req.getAuditTrailRevision()) && req.getAuditTrailRevision() != 0){
            query.setParameter("auditTrailRevision", req.getAuditTrailRevision());
        }

        if(!isNull(req.getPlanNumber())){
            query.setParameter("planNumber", req.getPlanNumber());
        }

        if(req.getPlanRevision() != null){
            query.setParameter("planRevision", req.getPlanRevision());
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            query.setParameter("partNumber", req.getPartNumber());
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartRevision())){
            query.setParameter("partRevision", req.getPartRevision());
        }

        if(!StringHelper.isNullorEmpty(req.getPlanApprovalStatus())) {
            query.setParameter("planApprovalStatus", req.getPlanApprovalStatus());
        }
        
        /*if (req.getParentPlanNumber() != -1) {
            query.setParameter("parentPlanNumber", req.getParentPlanNumber());
        }*/

        List<Object[]> queryResult = query.list();
        List<RouteCodeDTO> response = new ArrayList<>();

        for (Object[] record : queryResult){
            response.add(new RouteCodeDTO(record));
        }

        return response;
    }

    public String getMaxMrpRouteRev(String workOrder, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT MAX(ROUTING_REVISION) from G_ROUTE_CODE ");
        sql.append(" WHERE WORK_ORDER = :workOrder ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND R_STATUS = :rStatus ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("rStatus", "A");
        String maxRouteRev = (String) query.uniqueResult();
        return maxRouteRev;
    }

    public List<GRouteCode> getRouteCodeAssociatedToSomePlanByrouteCodeAndMrpRev(String routeCode, String routingRevision, String businessUnit) {
        StringBuilder sql = new StringBuilder(11024);
        sql.append( "SELECT rc.*\n ");
        sql.append( "FROM G_ROUTE_CODE rc\n ");
        sql.append( "JOIN G_MANUFACTURING_PLAN  gmp \n ");
        sql.append( "ON rc.PLAN_NUMBER = gmp.PLAN_NUMBER\n ");
        sql.append( "AND rc.PLAN_REVISION = gmp.PLAN_REVISION\n ");
        sql.append( "AND rc.BUSINESS_UNIT = gmp.BUSINESS_UNIT\n ");
        sql.append(" AND ((rc.ROUTING_REVISION = gmp.ROUTING_REVISION)\n");
        sql.append(" OR (rc.ROUTING_REVISION is NULL AND gmp.ROUTING_REVISION is NULL))\n");
        sql.append(" AND ((rc.ALTERNATE = gmp.ALTERNATE)\n");
        sql.append(" OR (rc.ALTERNATE is NULL AND  gmp.ALTERNATE is NULL))\n");
        sql.append( "WHERE rc.ROUTE_CODE = :routeCode\n ");
        if(routingRevision != null) {
            sql.append( " AND rc.ROUTING_REVISION = :routingRevision\n ");
        } else {
            sql.append(" AND rc.ROUTING_REVISION is NULL");
        }
        sql.append( "AND rc.PLAN_NUMBER != 0 \n ");
        sql.append( "AND rc.PLAN_REVISION != 0\n ");
        sql.append( "AND rc.BUSINESS_UNIT = :businessUnit\n ");
        sql.append( "AND rc.R_STATUS = 'A'\n ");
        sql.append( "AND gmp.R_STATUS = 'A'\n ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("routeCode", routeCode);
        if(routingRevision != null) {
            query.setParameter("routingRevision", routingRevision);
        }
        query.setParameter("businessUnit", businessUnit);

        query.addEntity(GRouteCode.class);
        List<GRouteCode> result = query.list();

        return result;
    }

}
