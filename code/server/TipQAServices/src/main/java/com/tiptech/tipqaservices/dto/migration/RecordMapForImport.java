// LINT_TAG 6FE1D96EB1F9EB5AA51D4CC2D7BF2D511D2492BF51885C018E39D6F86CC94CE9
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

public class RecordMapForImport {
    private Map<String, RecordAndStatus<GNotificationTemplate>> notificationTemplateMap = new HashMap<>();
    private Map<String, RecordAndStatus<GApprGroups>> approvalGroupsMap = new HashMap<>();
    private Map<String, RecordAndStatus<GTaskPlanTemplateUpper>> gTaskPlanTempMap = new HashMap<>();
    private Map<String, RecordAndStatus<ApqProcessReport>> apqProcessRptMap = new HashMap<>();
    private Map<String, RecordAndStatus<CustomElementDTO>> customElementMap = new HashMap<>();

    private static <T> RecordAndStatus<T> getDefaultRecordValue(T record) {
        return new RecordAndStatus<>(record);
    }

    public static <T> Map<String, RecordAndStatus<T>> convertToListToRecordMap(List<T> list, Function<T, String> getKey) {
        if(list != null && !list.isEmpty()) {
            return list.stream().collect(Collectors.toMap(getKey, RecordMapForImport::getDefaultRecordValue));
        }
        return new HashMap<>();
    }

    public Map<String, RecordAndStatus<GNotificationTemplate>> getNotificationTemplateMap() {
        return notificationTemplateMap;
    }

    public void setNotificationTemplateMap(Map<String, RecordAndStatus<GNotificationTemplate>> notificationTemplateMap) {
        this.notificationTemplateMap = notificationTemplateMap;
    }

    public Map<String, RecordAndStatus<GApprGroups>> getApprovalGroupsMap() {
        return approvalGroupsMap;
    }

    public void setApprovalGroupsMap(Map<String, RecordAndStatus<GApprGroups>> approvalGroupsMap) {
        this.approvalGroupsMap = approvalGroupsMap;
    }

    public Map<String, RecordAndStatus<GTaskPlanTemplateUpper>> getgTaskPlanTempMap() {
        return gTaskPlanTempMap;
    }

    public void setgTaskPlanTempMap(Map<String, RecordAndStatus<GTaskPlanTemplateUpper>> gTaskPlanTempMap) {
        this.gTaskPlanTempMap = gTaskPlanTempMap;
    }

    public Map<String, RecordAndStatus<ApqProcessReport>> getApqProcessRptMap() {
        return apqProcessRptMap;
    }

    public void setApqProcessRptMap(Map<String, RecordAndStatus<ApqProcessReport>> apqProcessRptMap) {
        this.apqProcessRptMap = apqProcessRptMap;
    }

    public Map<String, RecordAndStatus<CustomElementDTO>> getCustomElementMap() {
        return customElementMap;
    }

    public void setCustomElementMap(Map<String, RecordAndStatus<CustomElementDTO>> customElementMap) {
        this.customElementMap = customElementMap;
    }
}
