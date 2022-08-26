// LINT_TAG 4662308CC8DF289C61196FC7DADD35561DB5413DE54950613C718590E31AC5D1
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.util.Counter;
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

    @Autowired
    private UtilService utilService;

    @Override
    public String processQueryFieldCriteria(JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode, QueryOptionsDTO qOptions, Counter counter) {
        String columnValueString = columnValueNode.asText();
        String operationValueString = operationValueNode.asText();
        JsonNode criteriaValueString = criteriaValueNode.get(0);

        String result = "";
        switch (columnValueString) {
            case "partNumber": 
                result = processMatchText("PART_NUMBER", operationValueString, criteriaValueNode, qOptions, counter);
                break;
            case "shelfLifeExpirationDate":
                result = processMatchTcmDate("SHELF_LIFE_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            default:
                break;
        }

        return result;
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_INVENTORY_MASTER.getValue());
        List<TCMInventoryRecordDTO> inventoryList = new ArrayList<>();
        if(!utilService.checkWhetherAllowedToRunSchedulerForConFormat(conditionalFormatList)) {
            return;
        }
        
        for (ConditionalFormat conditionalFormat : conditionalFormatList) {
            List<String> businessUnitList = getBusinessUnitList(conditionalFormat.getOwnerId());

            QueryOptionsDTO qOptions = new QueryOptionsDTO();
            String sqlCondition = processQuery(conditionalFormat.getConditions(), qOptions);
            if (sqlCondition != null && !sqlCondition.trim().isEmpty()) {
                List<Long> historyList = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), null)
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
                inventoryList = tcmInventoryDAO.getAllActiveTcmInventory(sqlCondition, businessUnitList, historyList, qOptions);
                processEmailNotification(inventoryList, conditionalFormat);
            }
        }
    }
    
    private void processEmailNotification(List<TCMInventoryRecordDTO> inventoryList, ConditionalFormat conditionalFormat) throws Exception{
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        for (TCMInventoryRecordDTO record : inventoryList) {
            List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());
            
            boolean isSuccess = false;
            for (ConditionalFormatEmailRecipient recipient : recipients) {
                isSuccess = isSuccess || notificationTemplateService.writeEmailRecordForInventoryMasterConditionalFormat(record, conditionalFormat, recipient.getLoginId());
            }

            if (isSuccess) {
                ConditionalFormatEmailHistory emailHistory = new ConditionalFormatEmailHistory();
                emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.TCM_INVENTORY.getValue());
                emailHistory.setRefTableNamePk(record.getTcmInventoryPk());
                emailHistory.setProcessedDate(currentDbDate);
                emailHistoryDAO.saveEmailHistory(emailHistory);
            }
        }
    }
}
