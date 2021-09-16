// LINT_TAG CC2911C38DD8A781890782B0D3071C990A2BC7E73C0FE5DE687CE05B8DA0B58F
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service(value = "InventoryMasterConditionalProcessingService")
@Scope("singleton")
public class InventoryMasterConditionalProcessingService extends ConditionalFormatQueryProcessingService<TCMInventoryRecordDTO> {
    
    @Autowired
    private NotificationTemplateService notificationTemplateService;
    
    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private ConditionalFormatDAO conditionalFormatDAO;

    @Override
    public String processQueryFieldCriteria(JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode) {
        String columnValueString = columnValueNode.asText();
        String operationValueString = operationValueNode.asText();
        JsonNode criteriaValueString = criteriaValueNode.get(0);

        String result = "";
        switch (columnValueString) {
            case "partNumber": 
                result = processMatchText("PART_NUMBER", operationValueString, criteriaValueString.asText());
                break;
            case "shelfLifeExpirationDate":
                result = processMatchTcmDate("SHELF_LIFE_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt());
                break;
            default:
                break;
        }

        return result;
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_INVENTORY_MASTER.getValue());
        List<TCMInventoryRecordDTO> inventoryList = new ArrayList<>();
        
        for (ConditionalFormat conditionalFormat : conditionalFormatList) {
            List<String> businessUnitList = getBusinessUnitList(conditionalFormat.getOwnerId());
            String sqlCondition = processQuery(conditionalFormat.getConditions());
            if (sqlCondition != null && !sqlCondition.trim().isEmpty()) {
                inventoryList = tcmInventoryDAO.getAllActiveTcmInventory(sqlCondition, businessUnitList);//subList(0, 2);
                processEmailNotification(inventoryList, conditionalFormat);
            }
        }
    }
    
    private void processEmailNotification(List<TCMInventoryRecordDTO> inventoryList, ConditionalFormat conditionalFormat) throws Exception{
        //TODO: 1.fetching recipients 2.avoid spamming
        for (TCMInventoryRecordDTO record : inventoryList) {
            List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());
            
            for (ConditionalFormatEmailRecipient recipient : recipients) {
                notificationTemplateService.writeEmailRecordForInventoryMasterConditionalFormat(record, conditionalFormat, recipient.getLoginId());
            }
        }
    }
}
