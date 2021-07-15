// LINT_TAG 4574691A12E27AA4F80655AC149BA67756B8C6CBEF106975A15E2EA51963E141
package com.tiptech.tipqaservices.dto.migration;

import java.util.HashSet;
import java.util.Set;

public class ExportTracker {
    private Set<String> notificationTemplateSet = new HashSet<>();

    public Set<String> getNotificationTemplateSet() {
        return notificationTemplateSet;
    }

    public void setNotificationTemplateSet(Set<String> notificationTemplateSet) {
        this.notificationTemplateSet = notificationTemplateSet;
    }
}
