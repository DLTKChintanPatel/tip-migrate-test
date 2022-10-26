// LINT_TAG B6CF9BAF1ECD53AE01ECE5BB9FFD09BF82C55A88F8CC964281335486DFEF48D3
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationDTO;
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

    @Autowired
    private UtilService utilService;

    @Override
    public String processQueryFieldCriteria(JsonNode columnValueNode, JsonNode operationValueNode, JsonNode criteriaValueNode, QueryOptionsDTO qOptions, Counter counter) throws Exception  {
        String columnValueString = columnValueNode.asText();
        String operationValueString = operationValueNode.asText();
        JsonNode criteriaValueString = criteriaValueNode.get(0);
        JsonNode criteriaValueString2 = criteriaValueNode.get(1);

        String result = "";
        switch (columnValueString) {
            case "partNumber":
                result = processMatchText("TCM_INVENTORY.PART_NUMBER", operationValueString, criteriaValueNode, qOptions, counter);
                break;
            case "shelfLifeExpirationDate":
                result = processMatchTcmDate("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "roomTemperatureExpirationDate":
                result = processMatchTcmDate("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "coolerExpirationDate":
                result = processMatchTcmDate("IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "remainingCoolerMinutes":
                result = processMatchNumeric("IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;    
            case "matHandlingExpLifeDate":
                result = processMatchTcmDate("IM_MATERIAL_ALLOCATION.MAT_HANDLING_LIFE_EXP_DATE", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "shelfLifeWipExpirationDate":
                result = processMatchTcmDate("TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE", operationValueString, criteriaValueString.asInt(), qOptions, counter);
                break;
            case "dateCured":
                Date firstDateToCompare = criteriaValueString != null ? dateUtils.convertObjectToDate(criteriaValueString, "yyyy-MM-dd HH:mm:ss.SSS") : null;
                Date secondDateToCompare = criteriaValueString2 != null ? dateUtils.convertObjectToDate(criteriaValueString2, "yyyy-MM-dd HH:mm:ss.SSS") : null;
                result = processMatchDate("IM_MATERIAL_ALLOCATION.DATE_CURED", operationValueString, firstDateToCompare, secondDateToCompare, qOptions, counter);
                break;
            default:
                break;
        }

        return result;
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_ALLOCATION.getValue());
        List<ViewAllocationDTO> allocationList = new ArrayList<>();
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
                allocationList = tcmInventoryDAO.getAllActiveViewAllocation(sqlCondition, businessUnitList, historyList, qOptions);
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
