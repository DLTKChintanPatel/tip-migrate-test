// LINT_TAG 77FB9E350820A0176B3398A94FC2C119D505C46E81858B3FE666B8260EDC92A3
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatEmailHistoryDAO;
import com.tiptech.tipqadatamodel.dao.SnEventDAO;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.dto.SnAllLogEventInfoDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "FleetManagementConditionalProcessingService")
@Scope("singleton")
public class FleetManagementConditionalProcessingService extends ConditionalFormatQueryProcessingService<SnAllLogEventInfoDTO> {
    
    @Autowired
    private NotificationTemplateService notificationTemplateService;
    
    @Autowired
    private SnEventDAO snEventDAO;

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
            case "controlType":
                result = processMatchControlType(operationValueString, criteriaValueString);
                break;
            case "eventType":
                result = processMatchEventType(operationValueString, criteriaValueString);
                break;
            case "intervalHours":
                result = processMatchInterval("HOURS", operationValueString, criteriaValueString.asLong());
                break;
            case "intervalHoursWarn":
                result = processMatchIntervalWarn("HOURS", operationValueString, criteriaValueString.asLong());
                break;
            case "intervalHoursLifeLimit":
                result = processMatchLifeLimit("HOURS", operationValueString, criteriaValueString.asLong());
                break;
            case "intervalHoursLifeLimitWarn":
                result = processMatchLifeLimitWarn("HOURS", operationValueString, criteriaValueString.asLong());
                break;
            case "intervalUse":
                result = processMatchInterval("USE", operationValueString, criteriaValueString.asLong());
                break;
            case "intervalUseWarn":
                result = processMatchIntervalWarn("USE", operationValueString, criteriaValueString.asLong());
                break;
            case "intervalUseLifeLimit":
                result = processMatchLifeLimit("USE", operationValueString, criteriaValueString.asLong());
                break;
            case "intervalUseLifeLimitWarn":
                result = processMatchLifeLimitWarn("USE", operationValueString, criteriaValueString.asLong());
                break;
            case "segmentType":
                result = processMatchFmSegmentType(operationValueString, criteriaValueString);
                break;
            case "segmentName":
                result = processMatchText("G_UI_ELEMENTS.LABEL", operationValueString, criteriaValueString.asText());
            default:
                break;
        }

        return result;
    }

    public void process() throws Exception {
        List<ConditionalFormat> conditionalFormatList = conditionalFormatDAO.getAllEnabled(EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.FLEET_MANAGEMENT.getValue());
        List<SnAllLogEventInfoDTO> allLogEventInfo = new ArrayList<>();

        for (ConditionalFormat conditionalFormat : conditionalFormatList) {
            List<String> businessUnitList = getBusinessUnitList(conditionalFormat.getOwnerId());
            String sqlCondition = processQuery(conditionalFormat.getConditions());
            if (sqlCondition != null && !sqlCondition.trim().isEmpty()) {
                List<Long> logEventSummaryHistory = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), "SN_LOG_EVENT_SUMMARY")
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
                List<Long> intControlHistory = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), "G_ITEM_MASTER_INT_CONTROL")
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
                List<Long> relSegmentHistory = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), "G_ITEM_MASTER_REL_SEGMENT")
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
                List<Long> segmentHistory = emailHistoryDAO.getEmailHistoryByFormatId(conditionalFormat.getConditionalFormatId(), "SN_CUSTOM_DATA")
                        .stream().map(ConditionalFormatEmailHistory::getRefTableNamePk).distinct().collect(Collectors.toList());
                allLogEventInfo = snEventDAO.getAllLogEventInfo(sqlCondition, businessUnitList, logEventSummaryHistory, intControlHistory,
                        relSegmentHistory, segmentHistory);
                processEmailNotification(allLogEventInfo, conditionalFormat, logEventSummaryHistory, intControlHistory, relSegmentHistory, segmentHistory);
            }
        }
    }

    private void processEmailNotification(List<SnAllLogEventInfoDTO> recordList, ConditionalFormat conditionalFormat,
                                          List<Long> logEventSummaryHistory, List<Long> intControlHistory,
                                          List<Long> relSegmentHistory, List<Long> segmentHistory) throws Exception{
        Set<Long> logEventSummarySet = new HashSet<>(logEventSummaryHistory);
        Set<Long> intControlSet = new HashSet<>(intControlHistory);
        Set<Long> relSegmentSet = new HashSet<>(relSegmentHistory);
        Set<Long> segmentSet = new HashSet<>(segmentHistory);

        Date currentDbDate = dateUtils.getCurrentUTCDate();
        for (SnAllLogEventInfoDTO record : recordList) {
            List<ConditionalFormatEmailRecipient> recipients = conditionalFormatDAO.getEmailRecipientList(conditionalFormat.getOwnerId(), conditionalFormat.getFormatName(), conditionalFormat.getModuleType());

            boolean isSuccess = false;
            for (ConditionalFormatEmailRecipient recipient : recipients) {
                isSuccess = isSuccess || notificationTemplateService.writeEmailRecordForFleetManagementConditionalFormat(record, conditionalFormat, recipient.getLoginId());
            }

            if (isSuccess) {
                ConditionalFormatEmailHistory emailHistory;

                if(!isNull(record.getSnLogEventSummaryPk()) && !logEventSummarySet.contains(record.getSnLogEventSummaryPk())) {
                    logEventSummarySet.add(record.getSnLogEventSummaryPk());
                    emailHistory = new ConditionalFormatEmailHistory();
                    emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                    emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.SN_LOG_EVENT_SUMMARY.getValue());
                    emailHistory.setRefTableNamePk(record.getSnLogEventSummaryPk());
                    emailHistory.setProcessedDate(currentDbDate);
                    emailHistoryDAO.saveEmailHistory(emailHistory);
                }

                if(!isNull(record.getgItemMasterIntControlPk()) && !intControlSet.contains(record.getgItemMasterIntControlPk())) {
                    intControlSet.add(record.getgItemMasterIntControlPk());
                    emailHistory = new ConditionalFormatEmailHistory();
                    emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                    emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.G_ITEM_MASTER_INT_CONTROL.getValue());
                    emailHistory.setRefTableNamePk(record.getgItemMasterIntControlPk());
                    emailHistory.setProcessedDate(currentDbDate);
                    emailHistoryDAO.saveEmailHistory(emailHistory);
                }

                if(!isNull(record.getgItemMasterRelSegmentPk()) && !relSegmentSet.contains(record.getgItemMasterRelSegmentPk())) {
                    relSegmentSet.add(record.getgItemMasterRelSegmentPk());
                    emailHistory = new ConditionalFormatEmailHistory();
                    emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                    emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.G_ITEM_MASTER_REL_SEGMENT.getValue());
                    emailHistory.setRefTableNamePk(record.getgItemMasterRelSegmentPk());
                    emailHistory.setProcessedDate(currentDbDate);
                    emailHistoryDAO.saveEmailHistory(emailHistory);
                };

                if(!isNull(record.getHoursSnCustomDataPk()) && !segmentSet.contains(record.getHoursSnCustomDataPk())) {
                    segmentSet.add(record.getHoursSnCustomDataPk());
                    emailHistory = new ConditionalFormatEmailHistory();
                    emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                    emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.SN_CUSTOM_DATA.getValue());
                    emailHistory.setRefTableNamePk(record.getHoursSnCustomDataPk());
                    emailHistory.setProcessedDate(currentDbDate);
                    emailHistoryDAO.saveEmailHistory(emailHistory);
                }

                if(!isNull(record.getUseSnCustomDataPk()) && !segmentSet.contains(record.getUseSnCustomDataPk())) {
                    segmentSet.add(record.getUseSnCustomDataPk());
                    emailHistory = new ConditionalFormatEmailHistory();
                    emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                    emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.SN_CUSTOM_DATA.getValue());
                    emailHistory.setRefTableNamePk(record.getUseSnCustomDataPk());
                    emailHistory.setProcessedDate(currentDbDate);
                    emailHistoryDAO.saveEmailHistory(emailHistory);
                }

                if(!isNull(record.getSnCustomDataPk()) && !segmentSet.contains(record.getSnCustomDataPk())) {
                    segmentSet.add(record.getSnCustomDataPk());
                    emailHistory = new ConditionalFormatEmailHistory();
                    emailHistory.setConditionalFormatId(conditionalFormat.getConditionalFormatId());
                    emailHistory.setRefTableName(EnumTypes.CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES.SN_CUSTOM_DATA.getValue());
                    emailHistory.setRefTableNamePk(record.getSnCustomDataPk());
                    emailHistory.setProcessedDate(currentDbDate);
                    emailHistoryDAO.saveEmailHistory(emailHistory);
                }
            }
        }
    }
}
