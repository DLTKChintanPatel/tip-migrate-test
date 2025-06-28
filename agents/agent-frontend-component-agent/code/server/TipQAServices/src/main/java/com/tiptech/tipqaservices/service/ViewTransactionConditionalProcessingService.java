// LINT_TAG D46E914D8B4EF99E5FE3D71F48F0B80BE47B9F388F3276A9201FB58C639E0B40
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.ViewTransactionDTO;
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

@Service(value = "ViewTransactionConditionalProcessingService")
@Scope("singleton")
public class ViewTransactionConditionalProcessingService extends ConditionalFormatQueryProcessingService<ViewTransactionDTO> {
    
    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private ConditionalFormatDAO conditionalFormatDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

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
                result = processMatchText("TCM_INVENTORY.PART_NUMBER", operationValueString, criteriaValueNode, qOptions, counter);
                break;
            case "shelfLifeExpirationDate":
                result = processMatchTcmDate("TCM_TRANSACTION.SHELF_LIFE_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "roomTemperatureExpirationDate":
                result = processMatchTcmDate("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "coolerExpirationDate":
                result = processMatchTcmDate("IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "shelfLifeWipExpirationDate":
                result = processMatchTcmDate("TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "remainingRoomMinutes":
                result = processMatchNumeric("TCM_TRANSACTION.REMAINING_ROOM_MINUTES", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "inventoryStatus":
                result = processMatchText("TCM_TRANSACTION.INVENTORY_STATUS", operationValueString, criteriaValueNode, qOptions, counter);
                break;
            case "transactionType":
                result = processMatchTransactType("TCM_TRANSACTION.STATUS_TYPE", operationValueString, criteriaValueString.asText(), qOptions, counter);
                break;
            default:
                break;
        }

        return result;
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_TRANSACTION.getValue());
        List<ViewTransactionDTO> transactionList = new ArrayList<>();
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
                transactionList = tcmInventoryDAO.getAllActiveViewTransaction(sqlCondition, businessUnitList, historyList, qOptions);
                processEmailNotification(transactionList, conditionalFormat);
            }
        }
    }

    private void processEmailNotification(List<ViewTransactionDTO> transactionList, ConditionalFormat conditionalFormat) throws Exception{
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        for (ViewTransactionDTO record : transactionList) {
            List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());

            boolean isSuccess = false;
            for (ConditionalFormatEmailRecipient recipient : recipients) {
                isSuccess = isSuccess || notificationTemplateService.writeEmailRecordForViewTransactionConditionalFormat(record, conditionalFormat, recipient.getLoginId());
            }

            if (isSuccess) {
                ConditionalFormatEmailHistory emailHistory = new ConditionalFormatEmailHistory();
                emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.TCM_TRANSACTION.getValue());
                emailHistory.setRefTableNamePk(record.getTcmTransactionPk());
                emailHistory.setProcessedDate(currentDbDate);
                emailHistoryDAO.saveEmailHistory(emailHistory);
            }
        }
    }
}
