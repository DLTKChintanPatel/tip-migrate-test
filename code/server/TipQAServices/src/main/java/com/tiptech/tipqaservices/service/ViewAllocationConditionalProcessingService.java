// LINT_TAG DF3E48C4DD8214D8E0153E640A5DD34C6D1289C0D523DB3419F85FE2C94FD0FD
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.ViewAllocationDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service(value = "ViewAllocationConditionalProcessingService")
@Scope("singleton")
public class ViewAllocationConditionalProcessingService extends ConditionalFormatQueryProcessingService<ViewAllocationDTO> {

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
                result = processMatchText("TCM_INVENTORY.PART_NUMBER", operationValueString, criteriaValueString.asText());
                break;
            case "shelfLifeExpirationDate":
                result = processMatchTcmDate("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt());
                break;
            case "roomTemperatureExpirationDate":
                result = processMatchTcmDate("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION", operationValueString, criteriaValueString.asInt());
                break;
            case "coolerExpirationDate":
                result = processMatchTcmDate("IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt());
                break;
            case "remainingCoolerMinutes":
                result = processMatchNumeric("IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES", operationValueString, criteriaValueString.asInt());
                break;    
            default:
                break;
        }

        return result;
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_ALLOCATION.getValue());
        List<ViewAllocationDTO> allocationList = new ArrayList<>();

        for (ConditionalFormat conditionalFormat : conditionalFormatList) {
            List<String> businessUnitList = getBusinessUnitList(conditionalFormat.getOwnerId());
            String sqlCondition = processQuery(conditionalFormat.getConditions());
            if (sqlCondition != null && !sqlCondition.trim().isEmpty()) {
                List<Long> historyList = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), null)
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
                allocationList = tcmInventoryDAO.getAllActiveViewAllocation(sqlCondition, businessUnitList, historyList);
                processEmailNotification(allocationList, conditionalFormat);
            }
        }
    }

    private void processEmailNotification(List<ViewAllocationDTO> allocationList, ConditionalFormat conditionalFormat) throws Exception{
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        for (ViewAllocationDTO record : allocationList) {
            List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());
            
            boolean isSuccess = false;
            for (ConditionalFormatEmailRecipient recipient : recipients) {
                isSuccess = isSuccess || notificationTemplateService.writeEmailRecordForViewAllocationConditionalFormat(record, conditionalFormat, recipient.getLoginId());
            }

            if (isSuccess) {
                ConditionalFormatEmailHistory emailHistory = new ConditionalFormatEmailHistory();
                emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.IM_MATERIAL_ALLOCATION.getValue());
                emailHistory.setRefTableNamePk(record.getImMaterialAllocationPk());
                emailHistory.setProcessedDate(currentDbDate);
                emailHistoryDAO.saveEmailHistory(emailHistory);
            }
        }
    }
}
