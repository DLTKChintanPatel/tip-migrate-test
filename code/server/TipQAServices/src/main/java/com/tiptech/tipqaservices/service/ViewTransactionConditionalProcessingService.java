// LINT_TAG 88AC38828BAC116C1A7D4B6913CC6978E91A85F20994E6D4518EDB6807912B27
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.ViewTransactionDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service(value = "ViewTransactionConditionalProcessingService")
@Scope("singleton")
public class ViewTransactionConditionalProcessingService extends ConditionalFormatQueryProcessingService<ViewTransactionDTO> {
    
    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private ConditionalFormatDAO conditionalFormatDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Override
    public String processQueryFieldCriteria(JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode) {
        String columnValueString = columnValueNode.asText();
        String operationValueString = operationValueNode.asText();
        JsonNode criteriaValueString = criteriaValueNode.get(0);

        String result = "";
        switch (columnValueString) {
            case "partNumber":
                result = processMatchText("TCM_INVENTORY.PART_NUMBER", operationValueString, criteriaValueString.asText());
                break;
            case "shelfLifeExpirationDate":
                result = processMatchTcmDate("TCM_TRANSACTION.SHELF_LIFE_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt());
                break;
            case "roomTemperatureExpirationDate":
                result = processMatchTcmDate("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION", operationValueString, criteriaValueString.asInt());
                break;
            default:
                break;
        }

        return result;
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_TRANSACTION.getValue());
        List<ViewTransactionDTO> transactionList = new ArrayList<>();

        for (ConditionalFormat conditionalFormat : conditionalFormatList) {
            List<String> businessUnitList = getBusinessUnitList(conditionalFormat.getOwnerId());
            String sqlCondition = processQuery(conditionalFormat.getConditions());
            if (sqlCondition != null && !sqlCondition.trim().isEmpty()) {
                transactionList = tcmInventoryDAO.getAllActiveViewTransaction(sqlCondition, businessUnitList);//subList(0, 2);
                processEmailNotification(transactionList, conditionalFormat);
            }
        }
    }

    private void processEmailNotification(List<ViewTransactionDTO> transactionList, ConditionalFormat conditionalFormat) throws Exception{
        //TODO: 1.fetching recipients 2.avoid spamming
        for (ViewTransactionDTO record : transactionList) {
            List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());

            for (ConditionalFormatEmailRecipient recipient : recipients) {
                notificationTemplateService.writeEmailRecordForViewTransactionConditionalFormat(record, conditionalFormat, recipient.getLoginId());
            }
        }
    }
}
