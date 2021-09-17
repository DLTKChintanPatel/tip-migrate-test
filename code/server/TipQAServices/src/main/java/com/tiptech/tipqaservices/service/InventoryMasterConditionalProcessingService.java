// LINT_TAG 47CAC359A6A5380A21E670A57923EC3E8F9B83B4B74A171A766BDFF1C3C6F7E1
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service(value = "InventoryMasterConditionalProcessingService")
@Scope("singleton")
public class InventoryMasterConditionalProcessingService extends ConditionalFormatQueryProcessingService<TCMInventoryRecordDTO> {
    
    @Autowired
    private NotificationTemplateService notificationTemplateService;
    
    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private ConditionalFormatDAO conditionalFormatDAO;

    @Autowired
    private ConditionalFormatEmailHistoryDAO emailHistoryDAO;

    @Autowired
    private DateUtils dateUtils;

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
                List<Long> historyList = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), null)
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
                inventoryList = tcmInventoryDAO.getAllActiveTcmInventory(sqlCondition, businessUnitList, historyList);
                processEmailNotification(inventoryList, conditionalFormat);
            }
        }
    }
    
    private void processEmailNotification(List<TCMInventoryRecordDTO> inventoryList, ConditionalFormat conditionalFormat) throws Exception{
        Date currentDbDate = dateUtils.getCurrentDBDate();
        for (TCMInventoryRecordDTO record : inventoryList) {
            List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());
            
            for (ConditionalFormatEmailRecipient recipient : recipients) {
                boolean isSuccess = notificationTemplateService.writeEmailRecordForInventoryMasterConditionalFormat(record, conditionalFormat, recipient.getLoginId());
                if (isSuccess) {
                    ConditionalFormatEmailHistory emailHistory = new ConditionalFormatEmailHistory();
                    emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                    emailHistory.setRefTableName("TCM_INVENTORY");
                    emailHistory.setRefTableNamePk(record.getTcmInventoryPk());
                    emailHistory.setProcessedDate(currentDbDate);
                    emailHistoryDAO.saveEmailHistory(emailHistory);
                }
            }
        }
    }
}
