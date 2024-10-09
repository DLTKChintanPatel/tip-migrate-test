// LINT_TAG 9A09807EEAD1E8378D9B01561D3711AFDB7EBFD8117ECADFA6EC89D9A497CD0B
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.OperationCustomElement;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.util.Counter;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.Locale;
import java.util.HashSet;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "ShopFloorConditionalProcessingService")
@Scope("singleton")
public class ShopFloorConditionalProcessingService extends ConditionalFormatQueryProcessingService<SFEWorkOrderDTO> {

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private ConditionalFormatDAO conditionalFormatDAO;

    @Autowired
    private ConditionalFormatEmailHistoryDAO emailHistoryDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UtilService utilService;
    
    
    @Override
    public boolean processRecordFieldCriteria(SFEWorkOrderDTO record, JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode) {
        String columnValueString = columnValueNode.asText();
        String operationValueString = operationValueNode.asText();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMMM d, yyyy", Locale.ENGLISH);
        JsonNode criteriaValueItem = null;
        OperationCustomElement customElement = null;

        boolean result = false;
        switch (columnValueString) {
            case "segmentType":
                result = processMatchSegType(record.getCustomDataSegments(), operationValueString, criteriaValueNode);
                break;
            case "segmentName":
                result = processMatchSegName(record.getCustomDataSegments(), operationValueString, criteriaValueNode);
                break;
            case "timeElapsed":
                criteriaValueItem = criteriaValueNode.get(0);
                customElement = record.getCustomDataSegments().get("elapsedTime");
                if (customElement != null && customElement.getElementValue() != null && !customElement.getElementValue().trim().isEmpty()) {
                    result = processMatchNumeric(Integer.parseInt(customElement.getElementValue()), operationValueString, criteriaValueItem.asInt());
                }
                break;
            case "timeRemain":
                criteriaValueItem = criteriaValueNode.get(0);
                customElement = record.getCustomDataSegments().get("remainingTime");
                if (customElement != null && customElement.getElementValue() != null && !customElement.getElementValue().trim().isEmpty()) {
                    result = processMatchNumeric(Integer.parseInt(customElement.getElementValue()), operationValueString, criteriaValueItem.asInt());
                }
                break;
            case "timeLapseWarning":
                criteriaValueItem = criteriaValueNode.get(0);
                customElement = record.getCustomDataSegments().get("timeLapseWarning");
                if (customElement != null && customElement.getElementValue() != null) {
                    LocalDate localDate = LocalDate.parse(customElement.getElementValue(), formatter);
                    Date date = Date.from(localDate.atStartOfDay(ZoneId.of("UTC")).toInstant());
                    result = processMatchTcmDate(date, operationValueString, criteriaValueItem.asInt());
                }
                break;
            case "timeLapseExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                customElement = record.getCustomDataSegments().get("timeLapseExpirationDate");
                if (customElement != null && customElement.getElementValue() != null) {
                    LocalDate localDate = LocalDate.parse(customElement.getElementValue(), formatter);
                    Date date = Date.from(localDate.atStartOfDay(ZoneId.of("UTC")).toInstant());
                    result = processMatchTcmDate(date, operationValueString, criteriaValueItem.asInt());
                }
                break;    
            default:
                result = true;
                break;
        }
        
        return result;
    }
    
    @Override
    public String processQueryFieldCriteria(JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode, QueryOptionsDTO qOptions, Counter counter) {
        String columnValueString = columnValueNode.asText();
        String operationValueString = operationValueNode.asText();
        JsonNode criteriaValueItem = null;

        String result = "";
        switch (columnValueString) {
            case "workCenter":
                result = processMatchWorkCntr("G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER", operationValueString, criteriaValueNode, qOptions, counter);
                break;
            case "operationCode":
                result = processMatchOpCode("G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE", operationValueString, criteriaValueNode, qOptions, counter);
                break;
            case "stepOrder":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchNumeric("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER", operationValueString, criteriaValueItem.asInt(), qOptions, counter);
                break;
            case "operationStatus":
                result = processMatchOpStatus("G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS", operationValueString, criteriaValueNode, qOptions, counter);
                break;
            case "partNumber":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchText("G_WORK_ORDERS.PART_NUMBER", operationValueString,criteriaValueNode, qOptions, counter);
                break;
            case "shelfLifeExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchTcmDate("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE", operationValueString, criteriaValueItem.asInt(), qOptions, counter);
                break;
            case "roomTemperatureExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchTcmDate("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION", operationValueString, criteriaValueItem.asInt(), qOptions, counter);
                break;
            case "coolerExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchTcmDate("IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE", operationValueString, criteriaValueItem.asInt(), qOptions, counter);
                break;
            case "remainingCoolerMinutes":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchNumeric("IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES", operationValueString, criteriaValueItem.asInt(), qOptions, counter);
                break;
            case "matHandlingExpLifeDate":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchTcmDate("IM_MATERIAL_ALLOCATION.MAT_HANDLING_LIFE_EXP_DATE", operationValueString, criteriaValueItem.asInt(), qOptions, counter);
                break;
            case "shelfLifeWipExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchTcmDate("TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE", operationValueString, criteriaValueItem.asInt(), qOptions, counter);
                break;
            case "workOrderWithOpenNC":
                criteriaValueItem = criteriaValueNode.get(0);
                String resultedValue = criteriaValueItem.asText();
                result = prepareNcCounterQueryForWo("T".equals(resultedValue));
                break;
            default:
                break;
        }

        return result;
    }

    public String prepareNcCounterQueryForWo(boolean openNcRequired) {
        StringBuilder sb = new StringBuilder();
        sb.append("         (SELECT COUNT (*)\n");
        sb.append("          FROM NONCONFORM\n");
        sb.append("          WHERE NONCONFORM.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER\n");
        sb.append("          AND NONCONFORM.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT\n");
        sb.append("          AND (NONCONFORM.NC_STATUS <> 'CLS') \n");
        sb.append("          AND (NONCONFORM.NC_STATUS <> 'VD')\n");
        sb.append("          AND (NONCONFORM.MOD_LINK_FROM <> 'NC')\n");
        sb.append("          AND (NONCONFORM.NCNUMBER IN\n");
        sb.append("                (SELECT NCNUMBER\n");
        sb.append("                 FROM SN_TRANS_HIST\n");
        sb.append("                 WHERE WORK_ORDER = NONCONFORM.WORK_ORDER\n");
        sb.append("                 AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT\n");
        sb.append("                 AND OPERATION = NONCONFORM.OPERATION_CODE\n");
        sb.append(")\n");
        sb.append("              OR (NONCONFORM.NCSN IN\n");
        sb.append("                      (SELECT NCSN\n");
        sb.append("                       FROM SN_TRANS_HIST\n");
        sb.append("                       WHERE  WORK_ORDER = NONCONFORM.WORK_ORDER\n");
        sb.append("                       AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT\n");
        sb.append("                       AND OPERATION = NONCONFORM.OPERATION_CODE\n");
        sb.append(")\n");
        sb.append(")\n");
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
        sb.append(")\n");
        sb.append(")\n");
        sb.append(")\n");
        sb.append(")\n");
        if(openNcRequired) {
            sb.append("  > 0 \n");
        } else {
            sb.append("  < 1 \n");
        }
        return sb.toString();
    }

    private boolean doesHaveOperationRelatedConditions(Set<String> columns) {
        Set<String> relatedColumns = new HashSet<>();
        relatedColumns.add("workCenter");
        relatedColumns.add("operationCode");
        relatedColumns.add("stepOrder");
        relatedColumns.add("operationStatus");
        relatedColumns.retainAll(columns);
        return !relatedColumns.isEmpty();
    }

    private boolean doesHaveMaterialRelatedConditions(Set<String> columns) {
        Set<String> relatedColumns = new HashSet<>();
        relatedColumns.add("shelfLifeExpirationDate");
        relatedColumns.add("roomTemperatureExpirationDate");
        relatedColumns.add("coolerExpirationDate");
        relatedColumns.add("remainingCoolerMinutes");
        relatedColumns.retainAll(columns);
        return !relatedColumns.isEmpty();
    }

    private Set<String> getTimeLapseEventRelatedColumnSet() {
        Set<String> relatedColumns = new HashSet<>();
        relatedColumns.add("timeLapseWarning");
        relatedColumns.add("timeLapseExpirationDate");

        return relatedColumns;
    }

    private Set<String> getTimeControlledRelatedColumnSet() {
        Set<String> relatedColumns = new HashSet<>();
        relatedColumns.add("timeElapsed");
        relatedColumns.add("timeRemain");

        return relatedColumns;
    }
    
    private Set<String> getDataSegmentRelatedColumnSet() {
        Set<String> relatedColumns = new HashSet<>();
        relatedColumns.add("segmentType");
        relatedColumns.add("segmentName");
        relatedColumns.add("timeElapsed");
        relatedColumns.add("timeRemain");
        relatedColumns.add("timeLapseWarning");
        relatedColumns.add("timeLapseExpirationDate");
        
        return relatedColumns;
    }
    
    private boolean doesHaveDataSegmentRelatedConditions(Set<String> columns) {
        Set<String> relatedColumns = getDataSegmentRelatedColumnSet();
        relatedColumns.retainAll(columns);
        return !relatedColumns.isEmpty();
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.SFE_SHOP_FLOOR_LIST.getValue());
        List<SFEWorkOrderDTO> workOrderList = new ArrayList<>();
        if(!utilService.checkWhetherAllowedToRunSchedulerForConFormat(conditionalFormatList)) {
            return;
        }
        for (ConditionalFormat conditionalFormat : conditionalFormatList) {
            List<String> businessUnitList = getBusinessUnitList(conditionalFormat.getOwnerId());
            
            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            String sqlCondition = processQuery(conditionalFormat.getConditions(), qOptions);

            List<Long> visitedWorkOrdersPk = null;
            List<Long> visitedWorkOrderStepsPk = null;
            List<Long> visitedMaterialAllocationsPk = null;
            
            Set<String> columns = getAllConditionColumns(conditionalFormat.getConditions());
            boolean hasDataSegment = doesHaveDataSegmentRelatedConditions(columns);
            boolean hasAllocation = doesHaveMaterialRelatedConditions(columns);
            boolean hasOperation = hasDataSegment || doesHaveOperationRelatedConditions(columns);

            boolean customElementRequired = false;
            boolean timeControlledRequired = false;
            boolean timeLapseRequired = false;
            
            if ((sqlCondition == null || sqlCondition.trim().isEmpty()) && hasDataSegment) {
                Set<String> customDataColumns = getDataSegmentRelatedColumnSet();
                Set<String> timeControlledColumns = getTimeControlledRelatedColumnSet();
                Set<String> timeLapseColumns = getTimeLapseEventRelatedColumnSet();

                customElementRequired = isMandatoryInJoin(conditionalFormat.getConditions(), customDataColumns);
                timeControlledRequired = isMandatoryInJoin(conditionalFormat.getConditions(), timeControlledColumns);
                timeLapseRequired = isMandatoryInJoin(conditionalFormat.getConditions(), timeLapseColumns);
            }

            if (!hasOperation && !hasAllocation) {
                visitedWorkOrdersPk = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.G_WORK_ORDERS.getValue())
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
            }
            if (hasOperation) {
                visitedWorkOrderStepsPk = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.G_WORK_ORDER_OPERATION_STEPS.getValue())
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
            }
            if (hasAllocation) {
                visitedMaterialAllocationsPk = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.IM_MATERIAL_ALLOCATION.getValue())
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
            }

            workOrderList = shopFloorDAO.getAllActiveSFEWorkOrder(sqlCondition, businessUnitList, 
                    visitedWorkOrdersPk, visitedWorkOrderStepsPk, visitedMaterialAllocationsPk, 
                    hasOperation, hasAllocation,
                    customElementRequired, timeControlledRequired, timeLapseRequired, qOptions);
            
            Set<Long> uniqueStepKeys = new HashSet<>();
            List<SFEWorkOrderDTO> allSteps = new ArrayList<>();
            Set<Long> uniqueMaterialKeys = new HashSet<>();
            List<SFEWorkOrderDTO> allMaterialsForNotification = new ArrayList<>();
            List<SFEWorkOrderDTO> allWorkOrderStepForNotification = new ArrayList<>();

            for(SFEWorkOrderDTO record: workOrderList) {
                Long pk = record.getGWorkOrderOperStepsPk();
                if(pk != 0 && !uniqueStepKeys.contains(pk)) {
                    uniqueStepKeys.add(pk);
                    allSteps.add(record);
                }
            }

            for(SFEWorkOrderDTO record: workOrderList) {
                Long pk = record.getImMaterialAllocationPk();
                if(pk != null && pk != 0 && !uniqueMaterialKeys.contains(pk)) {
                    uniqueMaterialKeys.add(pk);
                    allMaterialsForNotification.add(record);
                }
            }

            if(!hasOperation && !hasAllocation) {
                allWorkOrderStepForNotification = workOrderList;
            } else if (hasDataSegment || !allSteps.isEmpty()) {
                if (hasDataSegment) {
                    shopFloorService.getCustomDataSegments(workOrderList);
                }
                allWorkOrderStepForNotification = allSteps.stream().filter(item -> {
                    try {
                        return processRecord(item, conditionalFormat.getConditions());
                    } catch (Exception ex) {
                        return false;
                    }
                }).collect(Collectors.toList());
                
                if (allWorkOrderStepForNotification.size() == 0) {
                    allMaterialsForNotification = new ArrayList<>();
                }
            }
            
            processEmailNotification(allWorkOrderStepForNotification, allMaterialsForNotification, conditionalFormat, hasOperation);
        }
    }

    private void processEmailNotification(List<SFEWorkOrderDTO> workOrderList, List<SFEWorkOrderDTO> materialList, ConditionalFormat conditionalFormat, boolean hasOperation) throws Exception{
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());
        for (SFEWorkOrderDTO record : workOrderList) {

            boolean isSuccess = false;
            for (ConditionalFormatEmailRecipient recipient : recipients) {
                isSuccess = isSuccess || notificationTemplateService.writeEmailRecordForShopFloorConditionalFormat(record, conditionalFormat, recipient.getLoginId(), false, true);
            }

            if (isSuccess) {
                ConditionalFormatEmailHistory emailHistory = new ConditionalFormatEmailHistory();
                emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                emailHistory.setProcessedDate(currentDbDate);

                if (hasOperation) {
                    emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.G_WORK_ORDER_OPERATION_STEPS.getValue());
                    emailHistory.setRefTableNamePk(record.getGWorkOrderOperStepsPk());
                } else {
                    emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.G_WORK_ORDERS.getValue());
                    emailHistory.setRefTableNamePk(record.getGWorkOrderPk());
                }

                emailHistoryDAO.saveEmailHistory(emailHistory);
            }
        }
        for (SFEWorkOrderDTO record : materialList) {

            boolean isSuccess = false;
            for (ConditionalFormatEmailRecipient recipient : recipients) {
                isSuccess = isSuccess || notificationTemplateService.writeEmailRecordForShopFloorConditionalFormat(record, conditionalFormat, recipient.getLoginId(), true, false);
            }

            if (isSuccess) {
                ConditionalFormatEmailHistory emailHistory = new ConditionalFormatEmailHistory();
                emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                emailHistory.setProcessedDate(currentDbDate);
                emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.IM_MATERIAL_ALLOCATION.getValue());
                emailHistory.setRefTableNamePk(record.getImMaterialAllocationPk());

                emailHistoryDAO.saveEmailHistory(emailHistory);
            }
        }
    }
}
