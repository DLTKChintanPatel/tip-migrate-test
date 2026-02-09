package com.tiptech.tipqadatamodel.util;

import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;


@Component
public class FieldTypeRegistry {

    // Fields that represent date-only values (business dates, calendar days)
    // These fields should NOT have timezone conversion applied
    private static final Set<String> DATE_ONLY_FIELDS = new HashSet<>();

    static {
        // Date-only fields - represent business dates (calendar days), no timezone conversion
        DATE_ONLY_FIELDS.add("dateRec");
        DATE_ONLY_FIELDS.add("dueDate");
        DATE_ONLY_FIELDS.add("scheduleDate");
        DATE_ONLY_FIELDS.add("dateMrpNeeded");
        DATE_ONLY_FIELDS.add("dateOrgPromised");
        DATE_ONLY_FIELDS.add("dateCompleted");
        DATE_ONLY_FIELDS.add("processDate");
        DATE_ONLY_FIELDS.add("dateInsp");

        // Other datetime fields (startDateTime, stopDateTime, hostLastModifiedDate, hostLastImportDate,
        // dateCreated, dateClosed, dateModified, lastModified, modifiedDate) are NOT in this set
        // They will receive timezone conversion
    }

    public static boolean isDateOnlyField(String fieldName) {
        if (fieldName == null) {
            return false; // Default to datetime (with timezone conversion) if field name is null
        }
        return DATE_ONLY_FIELDS.contains(fieldName);
    }

    public static boolean isDateTimeField(String fieldName) {
        if (fieldName == null) {
            return true; // Default to datetime if field name is null
        }
        return !DATE_ONLY_FIELDS.contains(fieldName);
    }

    public static void registerDateOnlyField(String fieldName) {
        if (fieldName != null) {
            DATE_ONLY_FIELDS.add(fieldName);
        }
    }

    public static void unregisterDateOnlyField(String fieldName) {
        if (fieldName != null) {
            DATE_ONLY_FIELDS.remove(fieldName);
        }
    }

    public static Set<String> getDateOnlyFields() {
        return new HashSet<>(DATE_ONLY_FIELDS);
    }

    public static boolean hasDateOnlyFields() {
        return !DATE_ONLY_FIELDS.isEmpty();
    }
}
