// LINT_TAG 4A7BB63AF90B93EB4C743AC2931A928E7B5EA13AE8422CEFF0F94925450119B9
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.dto.OperationCustomElement;
import org.apache.commons.lang3.time.DateUtils;
import org.springframework.beans.factory.annotation.Autowired;

import java.io.IOException;
import java.util.HashSet;
import java.util.Iterator;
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
        Iterator iterator = conditionValueList.iterator();
        while(iterator.hasNext()) {
            JsonNode currentNode = (JsonNode)iterator.next();
            if (!firstItem) {
                itemList = itemList + ", ";
            }

            itemList = itemList + "'" + currentNode.asText() + "'";
            firstItem = false;
        }
        
        return itemList;
    }
    
    public List<String> getBusinessUnitList(String ownerId) {
        //AcIds acIds = businessUnitDao.getAcIds(conditionalFormat.getOwnerId());
        //TODO: getUserAllowedBU does it means user can change business unit to these?
        List<String> businessUnitList = businessUnitDao.getUserAllowedBU(ownerId)
                .stream().filter(item -> {
                    List<String> securityGroups = securityDAO.getSecurityGroups(item)
                            .stream().map(record -> record.getSecurityGroup()).collect(Collectors.toList());
                    try {
                        //SfePwadmin sfePwadmin = securityDAO.getShopFloorExecutionModuleData(securityGroups, item);
                        TcmPwadmin pwAdmin = securityDAO.getPwadmin(securityGroups, item, TcmPwadmin.class);
                        return pwAdmin.getConditionalFormattingAllowance() > 0;
                    } catch (Exception ex) {
                        return false;
                    }
                }).collect(Collectors.toList());
        return businessUnitList;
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
                result = recordColumnName + "=" + conditionValue;
                break;
            case "NOTEQ":
                result = recordColumnName + "!=" + conditionValue;
                break;
            case "GTEQ":
                result = recordColumnName + ">=" + conditionValue;
                break;
            case "LTEQ":
                result = recordColumnName + "<=" + conditionValue;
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
        String result = ""; //TODO: Add for Oracle
        if ("DAYREMAIN".equals(operation)) {
            result = "DATEDIFF(day, CAST(GETDATE() AS DATE), CAST(" + recordColumnName + " AS DATE)) = " + conditionValue;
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
            
            Iterator iterator = conditionsNode.iterator();
            while(iterator.hasNext()) {
                JsonNode nextNode = (JsonNode)iterator.next();
                String condition = "";
                
                if(nextNode.has("conditions")) {
                    condition = processQueryFormatGroup(nextNode);
                }
                else {
                    condition = processQueryFormatCriteria(nextNode);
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
            
            Iterator iterator = conditionValueList.iterator();
            while(iterator.hasNext()) {
                JsonNode currentNode = (JsonNode)iterator.next();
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
            
            Iterator iterator = conditionValueList.iterator();
            while(iterator.hasNext()) {
                JsonNode currentNode = (JsonNode)iterator.next();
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
            Date currentDate = DateUtils.truncate(dateUtils.getCurrentDBDate(), Calendar.DAY_OF_MONTH);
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

            for (JsonNode nextNode : conditionsNode) {
                if (nextNode.has("conditions")) {
                    columns.addAll(getAllConditionColumnsFromGroup(nextNode));
                } else {
                    columns.add(nextNode.get("columnValue").asText());
                }
            }
        }

        return columns;
    }


    private boolean processRecordFormatGroup(JsonNode conditionGroup, T record) throws Exception {
        JsonNode relationNode = conditionGroup.get("relation");
        JsonNode conditionsNode = conditionGroup.get("conditions");
        boolean isCriteriaMet = false;

        if(relationNode != null && conditionsNode != null && conditionsNode.isArray() && conditionsNode.size() > 0) {
            String relationText = relationNode.asText();

            Iterator iterator = conditionsNode.iterator();
            while(iterator.hasNext()) {
                JsonNode nextNode = (JsonNode)iterator.next();
                if(nextNode.has("conditions")) {
                    isCriteriaMet = processRecordFormatGroup(nextNode, record);
                }
                else {
                    isCriteriaMet = processRecordFormatCriteria(nextNode, record);
                }

                if ("AND".equals(relationText) && !isCriteriaMet) {
                    return false;
                }
                else if ("OR".equals(relationText) && isCriteriaMet) {
                    return true;
                }
            }

            isCriteriaMet = "AND".equals(relationText) ? true : false;
        }

        return isCriteriaMet;
    }
    
    public boolean processRecord(T record, String conditions) throws Exception {
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode conditionGroup = objectMapper.readTree(conditions);
        return processRecordFormatGroup(conditionGroup, record);
    }
}
