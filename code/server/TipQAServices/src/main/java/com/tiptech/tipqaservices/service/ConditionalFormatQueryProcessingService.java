// LINT_TAG 59B5781065B592672EB31CA2E5D16A4C2BFCF60F1490513957A3422DD42B6886
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dto.OperationCustomElement;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Counter;
import org.apache.commons.lang3.time.DateUtils;
import org.springframework.beans.factory.annotation.Autowired;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

public abstract class ConditionalFormatQueryProcessingService<T> {

    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
    @Autowired
    private com.tiptech.tipqadatamodel.util.DateUtils dateUtils;
    
    private static final String CFParameterKey = "CFParameterKey";
    
    public abstract String processQueryFieldCriteria(JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode, QueryOptionsDTO qOptions, Counter counter);
    
    public boolean processRecordFieldCriteria(T record, JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode) {
        return false;
    }
    
    public String getUniqueKey(Counter counter) {
        counter.increment();
        return CFParameterKey + Integer.toString(counter.getCount());
    }

    private List<String> getTextList(JsonNode conditionValueList) {
        List itemList = new ArrayList<String>();
        
        for (JsonNode currentNode : conditionValueList) {
            itemList.add(currentNode.asText());
        }

        return itemList;
    }
    
    public List<String> getBusinessUnitList(String ownerId) throws Exception {
        List<String> businessUnitList;
        businessUnitList = businessUnitDao.getUserAllowedBU(ownerId).stream().distinct().collect(Collectors.toList());
        return businessUnitList;
    }
    
    
    public String processMatchWorkCntr(String recordColumnName, String operation, JsonNode conditionValueList, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        List<String> itemList = getTextList(conditionValueList);
        switch (operation) {
            case "INLIST3":
                if (!itemList.isEmpty()) {
                    result = recordColumnName + " IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            case "NOTINLIST3":
                if (!itemList.isEmpty()) {
                    result = recordColumnName + " NOT IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            default:
                break;
        }

        return result;
    }
    
    public String processMatchOpCode(String recordColumnName, String operation, JsonNode conditionValueList, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        List<String> itemList = getTextList(conditionValueList);
        switch (operation) {
            case "INLIST4":
                if (!itemList.isEmpty()) {
                    result = recordColumnName + " IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            case "NOTINLIST4":
                if (!itemList.isEmpty()) {
                    result = recordColumnName + " NOT IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            default:
                break;
        }
        
        return result;
    }
    
    public String processMatchOpStatus(String recordColumnName, String operation, JsonNode conditionValueList, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        List<String> itemList = getTextList(conditionValueList);
        switch (operation) {
            case "INLIST5":
                if (!itemList.isEmpty()) {
                    result = recordColumnName + " IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            case "NOTINLIST5":
                if (!itemList.isEmpty()) {
                    result = recordColumnName + " NOT IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            default:
                break;
        }
        
        return result;
    }
    
    public String processMatchNumeric(String recordColumnName, String operation, int conditionValue, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        switch (operation) {
            case "EQUALS":
                result = recordColumnName + " = :" + key;
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "NOTEQ":
                result = recordColumnName + " != :" + key;
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "GTEQ":
                result = recordColumnName + " >= :" + key;
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "LTEQ":
                result = recordColumnName + " <= :" + key;
                qOptions.getParameters().put(key, conditionValue);
                break;
            default:
                break;
        }

        return result;
    }
    
    public String processMatchText(String recordColumnName, String operation, String conditionValue, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        switch (operation) {
            case "START":
                result = recordColumnName + " LIKE :" + key;
                qOptions.getParameters().put(key, conditionValue + "%");
                break;
            case "END":
                result = recordColumnName + " LIKE :" + key;
                qOptions.getParameters().put(key, "%" + conditionValue);
                break;
            case "CONTAIN":
                result = recordColumnName + " LIKE :" + key;
                qOptions.getParameters().put(key, "%" + conditionValue + "%");
                break;
            case "NOTCONTAIN":
                result = recordColumnName + " NOT LIKE :" + key;
                qOptions.getParameters().put(key, "%" + conditionValue + "%");
                break;
            default:
                break;
        }

        return result;
    }
    
    public String processMatchTcmDate(String recordColumnName, String operation, int conditionValue, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        if ("DAYREMAIN".equals(operation)) {
            String comparator = "<";
            if (conditionValue != 0) {
                comparator = "<=";
            } 
            
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                result = "DATEDIFF(day, CAST(GETDATE() AS DATE), CAST(" + recordColumnName + " AS DATE)) " + comparator + " :" + key;
            } else {
                result = "(TRUNC(" + recordColumnName + ") - TRUNC(CURRENT_DATE)) " + comparator + " :"  + key;
            }

            qOptions.getParameters().put(key, conditionValue);
        }

        return result;
    }

    public String processMatchFmSegmentType(String operation, JsonNode conditionValueList, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        List<String> itemList = getTextList(conditionValueList);
        switch (operation) {
            case "INLIST8":
                if (!itemList.isEmpty()) {
                    result = "G_UI_ELEMENTS.ELEMENT_TYPE IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            case "NOTINLIST8":
                if (!itemList.isEmpty()) {
                    result = "G_UI_ELEMENTS.ELEMENT_TYPE NOT IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            default:
                break;
        }
        return result;
    }

    public String processMatchEventType(String operation, JsonNode conditionValueList, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        List<String> itemList = getTextList(conditionValueList);
        switch (operation) {
            case "INLIST9":
                if (!itemList.isEmpty()) {
                    result = "SN_LOG_EVENT.EVENT_TYPE IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            case "NOTINLIST9":
                if (!itemList.isEmpty()) {
                    result = "SN_LOG_EVENT.EVENT_TYPE NOT IN (:" + key + ")";
                    qOptions.getLists().put(key, itemList);
                }
                break;
            default:
                break;
        }
        return result;
    }

    public String processMatchControlType(String operation, JsonNode conditionValueList, QueryOptionsDTO qOptions, Counter counter) {
        String result = "";
        String key = getUniqueKey(counter);
        
        List<String> itemList = getTextList(conditionValueList);
        List<String> resultParts = new ArrayList<>();
        switch (operation) {
            case "INLIST10":
                if (!itemList.isEmpty()) {
                    resultParts.add("G_ITEM_MASTER_INT_CONTROL.CONTROL_TYPE IN (:" + key + ")");
                    qOptions.getLists().put(key, itemList);
                }
                if (itemList.contains("Hours")) {
                    resultParts.add("(G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS <> 0 OR " +
                            "G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS_WARN <> 0 OR " +
                            "G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_HOURS <> 0 OR " +
                            "G_ITEM_MASTER_REL_SEGMENT.LIFE_HOURS_WARN <> 0)");
                }
                if (itemList.contains("Use")) {
                    resultParts.add("(G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE <> 0 OR " +
                            "G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE_WARN <> 0 OR " +
                            "G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_USE <> 0 OR " +
                            "G_ITEM_MASTER_REL_SEGMENT.LIFE_USE_WARN <> 0)");
                }
                result = "(" + String.join(" OR ", resultParts) + ")";
                break;
            case "NOTINLIST10":
                if (!itemList.isEmpty()) {
                    resultParts.add("G_ITEM_MASTER_INT_CONTROL.CONTROL_TYPE NOT IN (:" + key + ")");
                    qOptions.getLists().put(key, itemList);
                }
                if (itemList.contains("Hours")) {
                    resultParts.add("(G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS = 0 AND " +
                            "G_ITEM_MASTER_REL_SEGMENT.INTERVAL_HOURS_WARN = 0 AND " +
                            "G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_HOURS = 0 AND " +
                            "G_ITEM_MASTER_REL_SEGMENT.LIFE_HOURS_WARN = 0 AND)");
                }
                if (itemList.contains("Use")) {
                    resultParts.add("(G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE = 0 AND " +
                            "G_ITEM_MASTER_REL_SEGMENT.INTERVAL_USE_WARN = 0 AND " +
                            "G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_USE = 0 AND " +
                            "G_ITEM_MASTER_REL_SEGMENT.LIFE_USE_WARN = 0 AND)");
                }
                result = "(" + String.join(" AND ", resultParts) + ")";

                break;
            default:
                break;
        }
        return result;
    }

    public String processMatchInterval(String controlType, String operation, long conditionValue, QueryOptionsDTO qOptions, Counter counter) {
        String base = "(G_ITEM_MASTER_INT_CONTROL.CONTROL_TYPE = '" + controlType + "') AND (G_ITEM_MASTER_INT_CONTROL.INTERVAL";
        String rel = "G_ITEM_MASTER_REL_SEGMENT.INTERVAL_" + controlType;
        String result = "";
        String key = getUniqueKey(counter);
        
        switch (operation) {
            case "EQUALS":
                result = "(" + base + " = :" + key + " OR " + rel + " = :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "NOTEQ":
                result = "(" + base + " <> :" + key + " OR " + rel + " <> :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "GTEQ":
                result = "(" + base + " >= :" + key + " OR " + rel + " >= :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "LTEQ":
                result = "(" + base + " <= :" + key + " OR " + rel + " <= :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            default:
                break;
        }

        return result;
    }

    public String processMatchIntervalWarn(String controlType, String operation, long conditionValue, QueryOptionsDTO qOptions, Counter counter) {
        String base = "(G_ITEM_MASTER_INT_CONTROL.CONTROL_TYPE = '" + controlType + "') AND (G_ITEM_MASTER_INT_CONTROL.WARN_AT";
        String rel = "G_ITEM_MASTER_REL_SEGMENT.INTERVAL_" + controlType + "_WARN";
        String result = "";
        String key = getUniqueKey(counter);
        
        switch (operation) {
            case "EQUALS":
                result = "(" + base + " = :" + key + " OR " + rel + " = :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "NOTEQ":
                result = "(" + base + " <> :" + key + " OR " + rel + " <> :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "GTEQ":
                result = "(" + base + " >= :" + key + " OR " + rel + " >= :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "LTEQ":
                result = "(" + base + " <= :" + key + " OR " + rel + " <= :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            default:
                break;
        }

        return result;
    }

    public String processMatchLifeLimit(String controlType, String operation, long conditionValue, QueryOptionsDTO qOptions, Counter counter) {
        String base = "(G_ITEM_MASTER_INT_CONTROL.CONTROL_TYPE = '" + controlType + "') AND (G_ITEM_MASTER_INT_CONTROL.LIFE_LIMIT";
        String rel = "G_ITEM_MASTER_REL_SEGMENT.LIFE_LIMIT_" + controlType;
        String result = "";
        String key = getUniqueKey(counter);
        
        switch (operation) {
            case "EQUALS":
                result = "(" + base + " = :" + key + " OR " + rel + " = :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "NOTEQ":
                result = "(" + base + " <> :" + key + " OR " + rel + " <> :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "GTEQ":
                result = "(" + base + " >= :" + key + " OR " + rel + " >= :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "LTEQ":
                result = "(" + base + " <= :" + key + " OR " + rel + " <= :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            default:
                break;
        }

        return result;
    }

    public String processMatchLifeLimitWarn(String controlType, String operation, long conditionValue, QueryOptionsDTO qOptions, Counter counter) {
        String base = "(G_ITEM_MASTER_INT_CONTROL.CONTROL_TYPE = '" + controlType + "') AND (G_ITEM_MASTER_INT_CONTROL.LIFE_LIMIT_WARN_AT";
        String rel = "G_ITEM_MASTER_REL_SEGMENT.LIFE_" + controlType + "_WARN";
        String result = "";
        String key = getUniqueKey(counter);
        
        switch (operation) {
            case "EQUALS":
                result = "(" + base + " = :" + key + " OR " + rel + " = :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "NOTEQ":
                result = "(" + base + " <> :" + key + " OR " + rel + " <> :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "GTEQ":
                result = "(" + base + " >= :" + key + " OR " + rel + " >= :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            case "LTEQ":
                result = "(" + base + " <= :" + key + " OR " + rel + " <= :" + key + "))";
                qOptions.getParameters().put(key, conditionValue);
                break;
            default:
                break;
        }

        return result;
    }

    private String processQueryFormatCriteria(JsonNode criteria, QueryOptionsDTO qOptions, Counter counter) {
        StringBuilder sql = new StringBuilder(1024);
        JsonNode columnValueNode = criteria.get("columnValue");
        JsonNode operationValueNode = criteria.get("operationValue");
        JsonNode criteriaValueNode = criteria.get("criteriaValue");

        if (columnValueNode != null && operationValueNode != null && criteriaValueNode != null && criteriaValueNode.isArray()) {
            String sqlCondition = processQueryFieldCriteria(columnValueNode, operationValueNode, criteriaValueNode, qOptions, counter);
            if (!sqlCondition.trim().isEmpty()) {
                sql.append("(" + sqlCondition + ")");
            }
        }
        
        return sql.toString();
    }
    
    private String processQueryFormatGroup(JsonNode conditionGroup, QueryOptionsDTO qOptions, Counter counter) throws Exception {
        JsonNode relationNode = conditionGroup.get("relation");
        JsonNode conditionsNode = conditionGroup.get("conditions");
        String sqlString = "";

        if(relationNode != null && conditionsNode != null && conditionsNode.isArray() && conditionsNode.size() > 0) {
            String relationText = relationNode.asText();
            boolean firstItem = true;
            StringBuilder sqlConditions = new StringBuilder(1024);

            for (JsonNode currentNode : conditionsNode) {
                String condition = "";

                if (currentNode.has("conditions")) {
                    condition = processQueryFormatGroup(currentNode, qOptions, counter);
                } else {
                    condition = processQueryFormatCriteria(currentNode, qOptions, counter);
                }

                if (!condition.trim().isEmpty()) {
                    if (!firstItem) {
                        if ("AND".equals(relationText)) {
                            sqlConditions.append(" AND ");
                        } else if ("OR".equals(relationText)) {
                            sqlConditions.append(" OR ");
                        }
                    }

                    sqlConditions.append(condition);
                    firstItem = false;
                }
            }
            
            if (!sqlConditions.toString().trim().isEmpty()) {
                sqlString = "( " + sqlConditions.toString() + " )";
            }
        }
        
        return sqlString;
    }
    
    public String processQuery(String conditions, QueryOptionsDTO qOptions) throws Exception {
        StringBuilder sql = new StringBuilder(1024);
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode conditionGroup = objectMapper.readTree(conditions);
        sql.append(processQueryFormatGroup(conditionGroup, qOptions, new Counter()));
        return sql.toString();
    }
    
    
    public boolean processMatchSegType(Map<String, OperationCustomElement> customDataSegments, String operation, JsonNode conditionValueList) {
        boolean result = false;
        if (customDataSegments != null) {
            boolean isFound = false;

            for (JsonNode currentNode : conditionValueList) {
                for (Map.Entry<String, OperationCustomElement> item : customDataSegments.entrySet()) {
                    if (currentNode.asText().equals(item.getValue().getElementType())) {
                        isFound = true;
                        break;
                    }
                }
            }
            switch (operation) {
                case "INLIST1":
                    result = isFound;
                    break;
                case "NOTINLIST1":
                    result = !isFound;
                    break;
                default:
                    break;
            }
        }

        return result;
    }
    
    public boolean processMatchSegName(Map<String, OperationCustomElement> customDataSegments, String operation, JsonNode conditionValueList){
        boolean result = false;
        if (customDataSegments != null) {
            boolean isFound = false;

            for (JsonNode currentNode : conditionValueList) {
                for (Map.Entry<String, OperationCustomElement> item : customDataSegments.entrySet()) {
                    if (currentNode.asText().equals(item.getValue().getDisplayName())) {
                        isFound = true;
                        break;
                    }
                }
            }
            switch (operation) {
                case "INLIST2":
                    result = isFound;
                    break;
                case "NOTINLIST2":
                    result = !isFound;
                    break;
                default:
                    break;
            }
        }

        return result;
    }

    public boolean processMatchNumeric(int recordValue, String operation, int conditionValue) {
        boolean result = false;
        switch (operation) {
            case "EQUALS":
                if (recordValue == conditionValue) {
                    result = true;
                }
                break;
            case "NOTEQ":
                if (recordValue != conditionValue) {
                    result = true;
                }
                break;
            case "GTEQ":
                if (recordValue >= conditionValue) {
                    result = true;
                }
                break;
            case "LTEQ":
                if (recordValue <= conditionValue) {
                    result = true;
                }
                break;
            default:
                break;
        }

        return result;
    }

    public boolean processMatchTcmDate(Date recordValue, String operation, int conditionValue) {
        boolean result = false;
        if (operation.equals("DAYREMAIN") && recordValue != null) {
            Date currentDate = DateUtils.truncate(dateUtils.getCurrentUTCDate(), Calendar.DAY_OF_MONTH);
            currentDate = dateUtils.addDay(currentDate, conditionValue);
            
            int dayDiff = currentDate.compareTo(DateUtils.truncate(recordValue, Calendar.DAY_OF_MONTH));
            if (conditionValue == 0) {
                return dayDiff < 0;
            } else {
                return dayDiff <= 0;
            }
        }

        return result;
    }
    
    private boolean processRecordFormatCriteria(JsonNode criteria, T record) {
        boolean result = false;
        JsonNode columnValueNode = criteria.get("columnValue");
        JsonNode operationValueNode = criteria.get("operationValue");
        JsonNode criteriaValueNode = criteria.get("criteriaValue");

        if (columnValueNode != null && operationValueNode != null && criteriaValueNode != null && criteriaValueNode.isArray()) {
            result = processRecordFieldCriteria(record, columnValueNode, operationValueNode, criteriaValueNode);
        }

        return result;
    }


    public Set<String> getAllConditionColumns(String conditions) throws IOException {
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode conditionGroup = objectMapper.readTree(conditions);
        return getAllConditionColumnsFromGroup(conditionGroup);
    }

    private Set<String> getAllConditionColumnsFromGroup(JsonNode conditionGroup){
        Set<String> columns = new HashSet<>();
        JsonNode relationNode = conditionGroup.get("relation");
        JsonNode conditionsNode = conditionGroup.get("conditions");

        if(relationNode != null && conditionsNode != null && conditionsNode.isArray() && conditionsNode.size() > 0) {

            for (JsonNode currentNode : conditionsNode) {
                if (currentNode.has("conditions")) {
                    columns.addAll(getAllConditionColumnsFromGroup(currentNode));
                } else {
                    columns.add(currentNode.get("columnValue").asText());
                }
            }
        }

        return columns;
    }
    
    private boolean checkMandatoryForGroup(JsonNode conditionGroup, Set<String> columns) { 
        JsonNode relationNode = conditionGroup.get("relation");
        JsonNode conditionsNode = conditionGroup.get("conditions");
        boolean isCriteriaMet = false;
        
        if(relationNode != null && conditionsNode != null && conditionsNode.isArray() && conditionsNode.size() > 0) { 
            String relationText = relationNode.asText();
            for (JsonNode nextNode : conditionsNode) { 
                if (nextNode.has("conditions")) { 
                    isCriteriaMet = checkMandatoryForGroup(nextNode, columns); 
                } else { 
                    isCriteriaMet = columns.contains(nextNode.get("columnValue").asText()); 
                }
                
                if ("AND".equals(relationText) && isCriteriaMet) { 
                    return true; 
                } else if ("OR".equals(relationText) && !isCriteriaMet) { 
                    return false; 
                } 
            }
            isCriteriaMet = "OR".equals(relationText); 
        }
        return isCriteriaMet; 
    }

    public boolean isMandatoryInJoin(String conditions, Set<String> columns) throws IOException {
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode conditionGroup = objectMapper.readTree(conditions);
        return checkMandatoryForGroup(conditionGroup, columns);
    }


    private boolean processRecordFormatGroup(JsonNode conditionGroup, T record) throws Exception {
        JsonNode relationNode = conditionGroup.get("relation");
        JsonNode conditionsNode = conditionGroup.get("conditions");
        boolean isCriteriaMet = false;

        if(relationNode != null && conditionsNode != null && conditionsNode.isArray() && conditionsNode.size() > 0) {
            String relationText = relationNode.asText();

            for (JsonNode currentNode : conditionsNode) {
                if (currentNode.has("conditions")) {
                    isCriteriaMet = processRecordFormatGroup(currentNode, record);
                } else {
                    isCriteriaMet = processRecordFormatCriteria(currentNode, record);
                }

                if ("AND".equals(relationText) && !isCriteriaMet) {
                    return false;
                } else if ("OR".equals(relationText) && isCriteriaMet) {
                    return true;
                }
            }

            isCriteriaMet = "AND".equals(relationText);
        }

        return isCriteriaMet;
    }
    
    public boolean processRecord(T record, String conditions) throws Exception {
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode conditionGroup = objectMapper.readTree(conditions);
        return processRecordFormatGroup(conditionGroup, record);
    }
}
