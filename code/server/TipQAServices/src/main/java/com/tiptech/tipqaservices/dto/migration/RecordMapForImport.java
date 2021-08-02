package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

public class RecordMapForImport {
    private Map<String, RecordAndStatus<GNotificationTemplate>> notificationTemplateMap = new HashMap<>();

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
}
