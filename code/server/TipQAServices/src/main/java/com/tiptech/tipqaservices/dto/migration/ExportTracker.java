// LINT_TAG DE4A4ABBB8AE044AFCCE137B6A4A28A1CAE62290C8A6D8E95A7F62EB164F1159
package com.tiptech.tipqaservices.dto.migration;

import java.util.HashSet;
import java.util.Set;

public class ExportTracker {
    private Set<String> notificationTemplateSet = new HashSet<>();

    public Set<String> getNotificationTemplateSet() {
        return notificationTemplateSet;
    }

    private MigrationLoggerService migrationLoggerService = new MigrationLoggerService();

    public void setNotificationTemplateSet(Set<String> notificationTemplateSet) {
        this.notificationTemplateSet = notificationTemplateSet;
    }

    public void logExportFailure(String recordType, String recordDetails, Exception ex) {
        migrationLoggerService.error(recordType + " (" + recordDetails + ") cannot be exported.", ex);
    }
}
