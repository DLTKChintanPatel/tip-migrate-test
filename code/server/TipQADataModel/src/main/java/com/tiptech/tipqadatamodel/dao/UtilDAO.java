// LINT_TAG 1CDCFF049F1C957ABB148C0BA88F1E4BC34E773D47ED337697AA4BABB3108AC8
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.ProcessedStgRecordCountDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.metamodel.spi.MetamodelImplementor;
import org.hibernate.persister.entity.AbstractEntityPersister;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.lang.reflect.Field;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;


@Repository(value = "UtilDAO")
@Transactional
public class UtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);
    
    /**
     * @return 
     * @throws java.sql.SQLException
     */
    public Date getDatabaseDateTime() {
        //this method is deprecated. please use getCurrentUTCDate.
        Session session = sessionFactory.getCurrentSession();
        return getDatabaseDateTime(session);
    }

    public Date getDatabaseDateTime(Session session) {
        //this method is deprecated. please use getCurrentUTCDate.
        String tsString = null;
        Date currentDate = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("SELECT TO_CHAR(systimestamp, 'YYYY-MM-DD HH24:MI:SS') FROM DUAL");
            } else {
                sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            }
            NativeQuery query = session.createNativeQuery(sql.toString());

            tsString = (String) query.uniqueResult();

        } catch (Throwable th) {
            th.printStackTrace();
            logger.error("Error encountered while trying to get the DB date", th);
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            currentDate = new Date(ts.getTime());
        }
        return currentDate;
    }
    
    public Date getDBCurrentDateForCountdown() {
        String tsString = null;
        Date currentDate = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            
            sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            logger.debug("SQL query is : " + sql.toString());

            tsString = (String) query.uniqueResult();
            logger.debug("SQL query result is : " + tsString);

        } catch (Throwable th) {
            th.printStackTrace();
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            currentDate = new Date(ts.getTime());
        }
        return currentDate;
    }
    
    public <T> List<String> getColumnsForEntity(Class<T> domain) {
        MetamodelImplementor metamodel = (MetamodelImplementor) sessionFactory.getMetamodel();
        AbstractEntityPersister aep = ((AbstractEntityPersister) metamodel.entityPersister(domain));
        String[] properties = aep.getPropertyNames();
        List<String> columnList = new ArrayList<>();
        for (int nameIndex = 0; nameIndex != properties.length; nameIndex++) {
            String[] columns = aep.getPropertyColumnNames(nameIndex);
            if (columns != null && columns.length > 0) {
                columnList.add(columns[0]);
            }
        }
        return columnList;
    }

    /*Returns declared properties of a object including inherited properties*/
    public List<String> getObjectProperties(Object obj) {
        List<String> result = new ArrayList<>();
        try {
            Class curClass = obj.getClass();
            while (!curClass.getSimpleName().equals("Object")) {
                Field[] fields = curClass.getDeclaredFields();
                for (Field field : fields) {
                    result.add(field.getName());
                }
                curClass = curClass.getSuperclass();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    /*Return a map of properties to setter/getter method index in Method array
        returns getter method if methodType = get and
        setter method if methodType = set
    * */
    public Map<String, Method> getPropToMethod(List<String> properties, Method methods[], String methodType) {
        Map<String, Method> result = new HashMap<>();
        try {
            String methodName;
            methodType = methodType.substring(0, 3);
            for (String prop : properties) {
                for (Method method : methods) {
                    methodName = method.getName();
                    if (Objects.equals((methodType + prop).toLowerCase(), methodName.toLowerCase())) {
                        result.put(prop, method);
                        break;
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    /* Return True/ False after comparing two object
        Comparision will be done by matching each attribute of the object
     */
    public boolean compareTwoSameDomainObject(Object leftEntity, Object rightEntity, List<String> ignoreProperties) throws Exception{
        List<String> sourceObjectProperties = getObjectProperties(leftEntity);
        Method domainMethods[] = leftEntity.getClass().getMethods();
        Map<String, Method> mapSourcePropToGetterMethod = getPropToMethod(sourceObjectProperties, domainMethods,
                "get");

        for(String attribute : sourceObjectProperties) {
            if(ignoreProperties.indexOf(attribute) != -1) {
                continue;
            }
            String valueOfLeftEntity = "";
            String valueOfRightEntity = "";
            valueOfLeftEntity += mapSourcePropToGetterMethod.get(attribute).invoke(leftEntity);
            valueOfRightEntity += mapSourcePropToGetterMethod.get(attribute).invoke(rightEntity);
            if(!valueOfLeftEntity.equals(valueOfRightEntity)){
                return false;
            }
        }
        return true;
    }

    public Date getCurrentUTCDate() {
        return dateUtils.getCurrentUTCDate();
    }

    public String getDatabaseTimeZoneOffset() {
        String offsetString = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("SELECT TO_CHAR(SYSTIMESTAMP, 'TZR') FROM dual");
            } else {
                sql.append("SELECT  FORMAT(SYSDATETIMEOFFSET(), 'zzz')");
            }
            NativeQuery query = session.createNativeQuery(sql.toString());
            offsetString = (String) query.uniqueResult();
        } catch (Exception ex) {
            ex.printStackTrace();
            logger.error("Error encountered while trying to get the DB Timezone Offset", ex);
        }
        return offsetString;
    }

    Long convertBigDecimalToLong(BigDecimal inputValue) {
        if(inputValue == null) {
            return null;
        }
        return inputValue.longValue();
    }

    public String actuallyGetSupplierRestrictSQL(Map<String, Set<String>> supplierSiteCodeMap, String tableName, String supplierColName, String siteCodeColName, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder();
        boolean hasMultipleSupplier = false;
        for(String supplier : supplierSiteCodeMap.keySet()){
            StringBuilder siteCodes = new StringBuilder();
            List<String> siteCodesList = new ArrayList<>();
            siteCodesList.addAll(supplierSiteCodeMap.get(supplier));
            for (int i=0; i<siteCodesList.size(); i++){
                if (i<siteCodesList.size()-1){
                    siteCodes.append("'").append(siteCodesList.get(i)).append("', ");
                } else {
                    siteCodes.append("'").append(siteCodesList.get(i)).append("'");
                }
            }

            if(hasMultipleSupplier){
                sql.append(" OR ");
            }
            if(!isNull(siteCodesList) && !siteCodesList.isEmpty() && activeBySiteCode) {
                sql.append(" (" + tableName + "." + supplierColName + " = '").
                        append(supplier).append("' and " + tableName + "." + siteCodeColName + " IN ( ").append(siteCodes).append(" )) ");
            } else {
                sql.append(" (" + tableName + "." + supplierColName + " = '").
                        append(supplier).append("' ) ");
            }
            hasMultipleSupplier = true;
        }

        return sql.toString();
    }

    String getSupplierRestrictSQL(Map<String, Set<String>> supplierSiteCodeMap, String tableName, String supplierColName, String siteCodeColName, boolean activeBySiteCode) {
        if(supplierSiteCodeMap == null || supplierSiteCodeMap.keySet().size() == 0) {
            return "";
        }
        StringBuilder sql = new StringBuilder();
        Set<String> suppliers = supplierSiteCodeMap.keySet();

        if(suppliers.size() > 0){
            sql.append(" AND( ");
        }
        sql.append( utilDAO.actuallyGetSupplierRestrictSQL(supplierSiteCodeMap, tableName, supplierColName, siteCodeColName, activeBySiteCode) );
        if(suppliers.size() > 0){
            sql.append(") ");
        }
        return sql.toString();
    }

    public Predicate getSupplierRestrictPredicates(Root root, CriteriaBuilder criteriaBuilder,
                                                   Map<String, Set<String>> supplierSiteCodeMap, String supplierColName, String siteCodeColName) {
        Predicate finalPredicate = null;
        if(supplierSiteCodeMap == null || supplierSiteCodeMap.keySet().size() == 0) {
            return null;
        }

        boolean hasMultipleSupplier = false;
        for(String supplier : supplierSiteCodeMap.keySet()){

            List<String> siteCodesList = new ArrayList<>();
            siteCodesList.addAll(supplierSiteCodeMap.get(supplier));
            Predicate singleSupplierPredicate = criteriaBuilder.equal(root.get(supplierColName), supplier);
            Predicate siteCodeListPredicate = (!isNull(siteCodesList) && !siteCodesList.isEmpty()) ? criteriaBuilder.in(root.get(siteCodeColName)).value(siteCodesList) : null;
            Predicate andPredicateForSupplySite = !isNull(siteCodeListPredicate) ? criteriaBuilder.and(singleSupplierPredicate, siteCodeListPredicate) : singleSupplierPredicate;
            if(hasMultipleSupplier) {
                finalPredicate = criteriaBuilder.or(finalPredicate, andPredicateForSupplySite);
            } else {
                finalPredicate = andPredicateForSupplySite;
            }
            hasMultipleSupplier = true;
        }
        return finalPredicate;
    }

    public StringBuilder joinWihPoLineOnPartNumber(String tablePrefix) {
        return joinWihPoLineOnPartNumber(tablePrefix, "PART_NUMBER");
    }
    public StringBuilder joinWihPoLineOnPartNumber(String tablePrefix, String partNumberColumn) {
        StringBuilder joinQuery = new StringBuilder();
        joinQuery.append(" JOIN RI_PO_LINE_ITEM RI_PO ON ");
        joinQuery.append( tablePrefix + "." + partNumberColumn + " = RI_PO.PART_NUMBER ");
        joinQuery.append( "AND " + tablePrefix + ".BUSINESS_UNIT = RI_PO.BUSINESS_UNIT ");
        return joinQuery;
    }

    public boolean canRunSchedulerServices(String serverName, List<String> buList) {
        StringBuffer queryStr = new StringBuffer(11000);
        Session session = sessionFactory.getCurrentSession();
        queryStr.append("SELECT \n");
        if(!ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            queryStr.append(" TOP 1 ");
        }
        queryStr.append(" AGENT_SERVER ");
        queryStr.append(" FROM G_BUSINESS_UNIT BU\n");
        queryStr.append(" JOIN G_BUSINESS_UNIT_EXT BU_EXT ON BU.BUSINESS_UNIT = BU_EXT.BUSINESS_UNIT AND BU.BUSINESS_UNIT_REV = BU_EXT.BUSINESS_UNIT_REV\n");
        queryStr.append(" WHERE BU.BUSINESS_UNIT_REV = (\n");
        queryStr.append("    SELECT MAX(BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT BU_INNER WHERE BU_INNER.BUSINESS_UNIT = BU.BUSINESS_UNIT GROUP BY BUSINESS_UNIT\n");
        queryStr.append(" )\n");
        queryStr.append(" AND BU.BUSINESS_UNIT IN (:buList) and BU_EXT.AGENT_SERVER IS NOT NULL");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            queryStr.append(" AND ROWNUM < 2 ");
        }
        queryStr.append(" ORDER BY BU.BUSINESS_UNIT\n");
        NativeQuery query = session.createNativeQuery(queryStr.toString());
        query.setParameterList("buList", buList);

        String serverOfTopBusinessUnit = (String)query.uniqueResult();
        if(isNullorEmpty(serverOfTopBusinessUnit)) {
            logger.debug("CRON Default Agent Server not set in BU List: " + buList.toString());
        }
        logger.debug("canRunSchedulerServices, serverOfTopBusinessUnit" + serverOfTopBusinessUnit);
        return (serverName.equalsIgnoreCase(serverOfTopBusinessUnit));
    }
    
    //Returns the sql condition to check whether specified field is null or empty
    //the sql can be used as first condition after where clause ,
    //otherwise the calling method needs to prepend "AND" clause to add the condition with other conditions
    public String getFieldNameNullOrEmptyCheckSql(String fieldName) {
        String nullOrEmptyCheckSql = "  " + fieldName + " IS NOT NULL \n";
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            nullOrEmptyCheckSql += "    AND " + fieldName + " <> '' \n";
        }
        return nullOrEmptyCheckSql;
    }
    
    String getAssignToSuppApprLoginRelSqlForModule(String tableName, String assignToColumnName, boolean siteCodeActivated, String loginid, String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append(" ( ");
        sql.append(tableName + "." + assignToColumnName + " IN ");
        getLoginidToSuppRelSql(loginid, sql, siteCodeActivated, businessUnit);
        sql.append("OR ");
        sql.append(tableName + "." + assignToColumnName + " IN ");
        getApprovalGrpToSuppRelSql(loginid, sql, siteCodeActivated, businessUnit);
        sql.append(" ) ");
        return sql.toString();
    }

    String getAssignToSuppApprLoginRelSqlForTask(String tableName, String taskPlanTable, String snField, String assignToColTaskPlan,
                                                 String taskCompleteColumn, String acceptedValueForTaskCom, boolean siteCodeActivated, String loginid, String businessUnit) {
        return  getAssignToSuppApprLoginRelSqlForTask(tableName, taskPlanTable, snField, assignToColTaskPlan, taskCompleteColumn, acceptedValueForTaskCom, siteCodeActivated, loginid, businessUnit, snField);
    }
    String getAssignToSuppApprLoginRelSqlForTask(String tableName, String taskPlanTable, String snField, String assignToColTaskPlan,
                                                 String taskCompleteColumn, String acceptedValueForTaskCom, boolean siteCodeActivated, String loginid, String businessUnit, String baseTableSnField) {
        StringBuilder sql = new StringBuilder();
        sql.append("OR ( \n");
        sql.append(tableName + "." + baseTableSnField + " IN\n");
        sql.append("(SELECT\n");
        sql.append("PROCESS_TAB." + baseTableSnField + "\n");
        sql.append("FROM " + tableName +" \n");
        sql.append("PROCESS_TAB\n");
        sql.append("JOIN " + taskPlanTable + "\n");
        sql.append("TASK_TAB\n");
        sql.append("ON PROCESS_TAB." + baseTableSnField + " = TASK_TAB." + snField + " AND PROCESS_TAB.BUSINESS_UNIT = TASK_TAB.BUSINESS_UNIT\n");
        sql.append("WHERE \n");
        if("CORRECT".equals(tableName) || "DM_DOCUMENT".equals(tableName)) {
            sql.append("TASK_TAB." + taskCompleteColumn + " is null\n");
            if("DM_DOCUMENT".equals(tableName)) {
                sql.append(" AND " + "TASK_TAB" + ".MODULE_TYPE" + " = 'DM' \n");
            }
        } else {
            sql.append("TASK_TAB." + taskCompleteColumn + "<>'" + acceptedValueForTaskCom + "'\n");
        }
        sql.append("AND PROCESS_TAB.BUSINESS_UNIT = " + tableName + ".BUSINESS_UNIT \n");
        sql.append("AND (TASK_TAB." + assignToColTaskPlan + " \n");
        sql.append("IN ");
        getLoginidToSuppRelSql(loginid, sql, siteCodeActivated, businessUnit);
        sql.append("OR\n");
        sql.append("TASK_TAB." + assignToColTaskPlan + " \n");
        sql.append("IN ");
        getApprovalGrpToSuppRelSql(loginid, sql, siteCodeActivated, businessUnit);
        sql.append(") )\n");
        sql.append(")\n");
        return sql.toString();
    }

    void getLoginidToSuppRelSql(String loginid, StringBuilder sql, boolean siteCodeActivated, String businessUnit) {
        sql.append("(SELECT DISTINCT A.LOGINID FROM AC_ID_SUPPLIER_REL A inner join AC_ID_SUPPLIER_REL B\n");
        sql.append("ON A.SUPPLIER_NUMBER  = B.SUPPLIER_NUMBER \n");
        if(siteCodeActivated) {
            sql.append("AND A.SITE_CODE = B.SITE_CODE \n");
        }
        sql.append("AND A.BUSINESS_UNIT = B.BUSINESS_UNIT AND B.LOGINID = '" + loginid + "' and B.BUSINESS_UNIT = '" + businessUnit + "' ) \n");
    }

    void getApprovalGrpToSuppRelSql(String loginid, StringBuilder sql, boolean siteCodeActivated, String businessUnit) {
        sql.append("(SELECT DISTINCT A.APPROVAL_GROUP FROM G_APPR_GRP_SUPP_REL A INNER JOIN AC_ID_SUPPLIER_REL B\n");
        sql.append("ON A.SUPPLIER_NUMBER  = B.SUPPLIER_NUMBER\n");
        if(siteCodeActivated) {
            sql.append("AND A.SITE_CODE = B.SITE_CODE \n");
        }
        sql.append("AND A.BUSINESS_UNIT = B.BUSINESS_UNIT AND B.LOGINID = '" + loginid + "' and B.BUSINESS_UNIT = '" + businessUnit + "' ) \n");
    }

    public <T> List<T> getRelationData(List<String> businessUnitList, String fieldValue, String fieldName, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, fieldName, fieldValue));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }

    public <T> T getRecordByPk(long pkValue, String pkFieldName, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, pkFieldName, pkValue));
        return querySingle(className, conditions);
    }

    public Comparator<String> naturalOrderingForAlphanumericStrings() {
        Pattern compile = Pattern.compile("(\\d+)|(\\D+)");
        return (s1, s2) -> {
            Matcher matcher1 = compile.matcher(s1);
            Matcher matcher2 = compile.matcher(s2);
            while (true) {
                boolean found1 = matcher1.find();
                boolean found2 = matcher2.find();
                if (!found1 || !found2) {
                    return Boolean.compare(found1, found2);
                } else if (!matcher1.group().equals(matcher2.group())) {
                    if (matcher1.group(1) == null || matcher2.group(1) == null) {
                        return matcher1.group().compareTo(matcher2.group());
                    } else {
                        return Integer.valueOf(matcher1.group(1)).compareTo(Integer.valueOf(matcher2.group(1)));
                    }
                }
            }
        };
    }
    
    void getOpenWorkOrderStatusSQL(StringBuilder sql, String tableAlias, String columnName) {
        sql.append(" AND ");
        sql.append(tableAlias);
        sql.append(".");
        sql.append(columnName); 
        sql.append(" NOT IN( 'CLS', 'CMP') ");
    }

    public void addCountInStgProcessedRecord(List<ProcessedStgRecordCountDTO> processedRecordCountList, String agentName, int totalNewCount) {
        if(isNull(processedRecordCountList)) {
            processedRecordCountList = new ArrayList<>();
        }
        ProcessedStgRecordCountDTO processedStgRecordCount = processedRecordCountList.stream().filter(processedAgent -> agentName.equals( processedAgent.getAgentName()))
                .findAny().orElse(null);
        if(isNull(processedStgRecordCount)) {
            processedStgRecordCount = new ProcessedStgRecordCountDTO(agentName, totalNewCount);
            processedRecordCountList.add(processedStgRecordCount);
        } else {
            processedStgRecordCount.addRecordCount( totalNewCount );
        }
        return;
    }

    public <E, T> void saveOrUpdateWithAudit(E updatedRecord, boolean isNewRecord, Class<T> auditClass)
            throws InvocationTargetException, InstantiationException, IllegalAccessException, NoSuchMethodException {
        saveOrUpdateWithAudit(List.of(updatedRecord), isNewRecord, auditClass);
    }

    public <E, T> void saveOrUpdateWithAudit(List<E> updatedRecords, boolean isNewRecord, Class<T> auditClass)
            throws InvocationTargetException, InstantiationException, IllegalAccessException, NoSuchMethodException {
        Session session = sessionFactory.getCurrentSession();
        for (E updatedRecord: updatedRecords) {
            if (isNewRecord) {
                session.persist(updatedRecord);
            } else {
                session.merge(updatedRecord);
            }
            T auditRecord = auditClass.getDeclaredConstructor().newInstance();
            copyProperties(updatedRecord, auditRecord);
            session.persist(auditRecord);
        }
    }
}
