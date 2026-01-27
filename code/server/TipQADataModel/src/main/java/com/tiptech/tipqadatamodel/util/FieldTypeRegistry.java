package com.tiptech.tipqadatamodel.util;

import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;


@Component
public class FieldTypeRegistry {

    // Fields that represent datetime values (with time component)
    private static final Set<String> DATETIME_FIELDS = new HashSet<>();

    static {
        // These are fields where the time component is meaningful and should be converted
        DATETIME_FIELDS.add("createdAt");
        DATETIME_FIELDS.add("updatedAt");
        DATETIME_FIELDS.add("lastLoginTime");
        DATETIME_FIELDS.add("completedAt");
        DATETIME_FIELDS.add("timestamp");
        DATETIME_FIELDS.add("dateTime");
        DATETIME_FIELDS.add("lastModified");
        DATETIME_FIELDS.add("lastAccessed");
        DATETIME_FIELDS.add("startTime");
        DATETIME_FIELDS.add("endTime");
        DATETIME_FIELDS.add("completedTime");
        DATETIME_FIELDS.add("modifiedDate");
        DATETIME_FIELDS.add("createDate");
        DATETIME_FIELDS.add("lastUpdateDate");
    }

    public static boolean isDateTimeField(String fieldName) {
        if (fieldName == null) {
            return false;
        }
        return DATETIME_FIELDS.contains(fieldName);
    }

    public static boolean isDateOnlyField(String fieldName) {
        if (fieldName == null) {
            return true; // Default to date-only if field name is null
        }
        return !DATETIME_FIELDS.contains(fieldName);
    }

    public static void registerDateTimeField(String fieldName) {
        if (fieldName != null) {
            DATETIME_FIELDS.add(fieldName);
        }
    }

    public static void unregisterDateTimeField(String fieldName) {
        if (fieldName != null) {
            DATETIME_FIELDS.remove(fieldName);
        }
    }

    public static Set<String> getDateTimeFields() {
        return new HashSet<>(DATETIME_FIELDS);
    }

    public static boolean hasDateTimeFields() {
        return !DATETIME_FIELDS.isEmpty();
    }
}
