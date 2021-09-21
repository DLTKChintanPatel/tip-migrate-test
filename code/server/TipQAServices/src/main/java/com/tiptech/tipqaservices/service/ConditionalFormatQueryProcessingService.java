// LINT_TAG 9A900B3F1A3A0ED5AA625D3835D328D7F81AF78C19D4494DB49F02675A16A89C
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.dto.MasterBUDTO;
import com.tiptech.tipqadatamodel.dto.OperationCustomElement;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.commons.lang3.time.DateUtils;
import org.springframework.beans.factory.annotation.Autowired;

import java.io.IOException;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Calendar;
import java.util.Date;
import java.util.Set;
import java.util.stream.Collectors;

public abstract class ConditionalFormatQueryProcessingService<T> {

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
    @Autowired
    private com.tiptech.tipqadatamodel.util.DateUtils dateUtils;
    
    
    public abstract String processQueryFieldCriteria(JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode);
    
    public boolean processRecordFieldCriteria(T record, JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode) {
        return false;
    }
    
    private String getList(JsonNode conditionValueList) {
        String itemList = "";
        boolean firstItem = true;
        for (JsonNode currentNode : conditionValueList) {
            if (!firstItem) {
                itemList = itemList + ", ";
            }

            itemList = itemList + "'" + currentNode.asText() + "'";
            firstItem = false;
        }
        
        return itemList;
    }
    
    public List<String> getBusinessUnitList(String ownerId) throws Exception {
        Set<String> businessUnitList = new HashSet<>();
        
        List<MasterBUDTO> masterBUDTOList = businessUnitDao.getBU(ownerId, true);
        for (MasterBUDTO item : masterBUDTOList) {
            if (!businessUnitList.contains(item.getBusinessUnit())) {
                List<String> securityGroups = securityDAO.getSecurityGroups(item.getBusinessUnit())
                        .stream().map(record -> record.getSecurityGroup()).collect(Collectors.toList());
                TcmPwadmin pwAdmin = securityDAO.getPwadmin(securityGroups, item.getBusinessUnit(), TcmPwadmin.class);
                if (pwAdmin != null && pwAdmin.getConditionalFormattingAllowance() > 0) {
                    businessUnitList.add(item.getBusinessUnit());
                }
            }
        }
        
        return businessUnitList.stream().toList();
    }
    
    
    public String processMatchWorkCntr(String recordColumnName, String operation, JsonNode conditionValueList) {
        String result = "";
        
        String itemList = getList(conditionValueList);
        switch (operation) {
            case "INLIST3":
                if (!itemList.trim().isEmpty()) {
                    result = recordColumnName + " IN (" + itemList + ")";
                }
                break;
            case "NOTINLIST3":
                if (!itemList.trim().isEmpty()) {
                    result = recordColumnName + " NOT IN (" + itemList + ")";
                }
                break;
            default:
                break;
        }

        return result;
    }
    
    public String processMatchOpCode(String recordColumnName, String operation, JsonNode conditionValueList) {
        String result = "";
        
        String itemList = getList(conditionValueList);
        switch (operation) {
            case "INLIST4":
                if (!itemList.trim().isEmpty()) {
                    result = recordColumnName + " IN (" + itemList + ")";
                }
                break;
            case "NOTINLIST4":
                if (!itemList.trim().isEmpty()) {
                    result = recordColumnName + " NOT IN (" + itemList + ")";
                }
                break;
            default:
                break;
        }
        
        return result;
    }
    
    public String processMatchOpStatus(String recordColumnName, String operation, JsonNode conditionValueList) {
        String result = "";
        
        String itemList = getList(conditionValueList);
        switch (operation) {
            case "INLIST5":
                if (!itemList.trim().isEmpty()) {
                    result = recordColumnName + " IN (" + itemList + ")";
                }
                break;
            case "NOTINLIST5":
                if (!itemList.trim().isEmpty()) {
                    result = recordColumnName + " NOT IN (" + itemList + ")";
                }
                break;
            default:
                break;
        }
        
        return result;
    }
    
    public String processMatchNumeric(String recordColumnName, String operation, int conditionValue) {
        String result = "";
        switch (operation) {
            case "EQUALS":
                result = recordColumnName + " = " + conditionValue;
                break;
            case "NOTEQ":
                result = recordColumnName + " != " + conditionValue;
                break;
            case "GTEQ":
                result = recordColumnName + " >= " + conditionValue;
                break;
            case "LTEQ":
                result = recordColumnName + " <= " + conditionValue;
                break;
            default:
                break;
        }

        return result;
    }
    
    public String processMatchText(String recordColumnName, String operation, String conditionValue) {
        String result = "";
        switch (operation) {
            case "START":
                result = recordColumnName + " LIKE '" + conditionValue + "%'";
                break;
            case "END":
                result = recordColumnName + " LIKE '%" + conditionValue + "'";
                break;
            case "CONTAIN":
                result = recordColumnName + " LIKE '%" + conditionValue + "%'";
                break;
            case "NOTCONTAIN":
                result = recordColumnName + " NOT LIKE '%" + conditionValue + "%'";
                break;
            default:
                break;
        }

        return result;
    }
    
    public String processMatchTcmDate(String recordColumnName, String operation, int conditionValue) {
        String result = "";
        if ("DAYREMAIN".equals(operation)) {
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                result = "DATEDIFF(day, CAST(GETDATE() AS DATE), CAST(" + recordColumnName + " AS DATE)) = " + conditionValue;
            } else {
                result = "(TRUNC(" + recordColumnName + ") - TRUNC(CURRENT_DATE)) = " + conditionValue;
            }
        }

        return result;
    }
    
    private String processQueryFormatCriteria(JsonNode criteria) {
        StringBuilder sql = new StringBuilder(1024);
        JsonNode columnValueNode = criteria.get("columnValue");
        JsonNode operationValueNode = criteria.get("operationValue");
        JsonNode criteriaValueNode = criteria.get("criteriaValue");

        if (columnValueNode != null && operationValueNode != null && criteriaValueNode != null && criteriaValueNode.isArray()) {
            String sqlCondition = processQueryFieldCriteria(columnValueNode, operationValueNode, criteriaValueNode);
            if (!sqlCondition.trim().isEmpty()) {
                sql.append("(" + sqlCondition + ")");
            }
        }
        
        return sql.toString();
    }
    
    private String processQueryFormatGroup(JsonNode conditionGroup) throws Exception {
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
                    condition = processQueryFormatGroup(currentNode);
                } else {
                    condition = processQueryFormatCriteria(currentNode);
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
    
    public String processQuery(String conditions) throws Exception {
        StringBuilder sql = new StringBuilder(1024);
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode conditionGroup = objectMapper.readTree(conditions);
        sql.append(processQueryFormatGroup(conditionGroup));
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
            if (currentDate.compareTo(DateUtils.truncate(recordValue, Calendar.DAY_OF_MONTH)) == 0){
                result = true;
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
