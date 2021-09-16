// LINT_TAG 4D61CC249521076E4E31B4150BC140DA9736149FF9E643E9A8C26A11A3D9E02B
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.OperationCustomElement;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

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
                if (customElement != null) {
                    LocalDate localDate = LocalDate.parse(customElement.getElementValue(), formatter);
                    Date date = Date.from(localDate.atStartOfDay(ZoneId.of("UTC")).toInstant());
                    result = processMatchTcmDate(date, operationValueString, criteriaValueItem.asInt());
                }
                break;
            case "timeLapseExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                customElement = record.getCustomDataSegments().get("timeLapseExpirationDate");
                if (customElement != null) {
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
    public String processQueryFieldCriteria(JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode) {
        String columnValueString = columnValueNode.asText();
        String operationValueString = operationValueNode.asText();
        JsonNode criteriaValueItem = null;

        String result = "";
        switch (columnValueString) {
            case "workCenter":
                result = processMatchWorkCntr("G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER", operationValueString, criteriaValueNode);
                break;
            case "operationCode":
                result = processMatchOpCode("G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE", operationValueString, criteriaValueNode);
                break;
            case "stepOrder":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchNumeric("G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER", operationValueString, criteriaValueItem.asInt());
                break;
            case "operationStatus":
                result = processMatchOpStatus("G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS", operationValueString, criteriaValueNode);
                break;
            case "partNumber":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchText("G_WORK_ORDERS.PART_NUMBER", operationValueString, criteriaValueItem.asText());
                break;
            case "shelfLifeExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchTcmDate("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE", operationValueString, criteriaValueItem.asInt());
                break;
            case "roomTemperatureExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchTcmDate("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION", operationValueString, criteriaValueItem.asInt());
                break;
            case "coolerExpirationDate":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchTcmDate("IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE", operationValueString, criteriaValueItem.asInt());
                break;
            case "remainingCoolerMinutes":
                criteriaValueItem = criteriaValueNode.get(0);
                result = processMatchNumeric("IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES", operationValueString, criteriaValueItem.asInt());
                break;
            default:
                break;
        }

        return result;
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.SFE_SHOP_FLOOR_LIST.getValue());
        List<SFEWorkOrderDTO> workOrderList = new ArrayList<>();

        for (ConditionalFormat conditionalFormat : conditionalFormatList) {
            List<String> businessUnitList = getBusinessUnitList(conditionalFormat.getOwnerId());
            String sqlCondition = processQuery(conditionalFormat.getConditions());
            
            workOrderList = shopFloorDAO.getAllActiveSFEWorkOrder(sqlCondition, businessUnitList);
            shopFloorService.getCustomDataSegments(workOrderList);

            workOrderList = workOrderList.stream().filter(item -> {
                try {
                    return processRecord(item, conditionalFormat.getConditions());
                } catch (Exception ex) {
                    return false;
                }
            }).collect(Collectors.toList());
            
            processEmailNotification(workOrderList, conditionalFormat);
        }
    }

    private void processEmailNotification(List<SFEWorkOrderDTO> workOrderList, ConditionalFormat conditionalFormat) throws Exception{
        //TODO: 1.fetching recipients 2.avoid spamming
        for (SFEWorkOrderDTO record : workOrderList) {
            List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());

            for (ConditionalFormatEmailRecipient recipient : recipients) {
                notificationTemplateService.writeEmailRecordForShopFloorConditionalFormat(record, conditionalFormat, recipient.getLoginId());
            }
        }
    }
}
