// LINT_TAG 963ED90B9371EB52998F125E2D090BA17E475CCF8A3D9B20DFC36B722C45A45F
package com.tiptech.tipqaservices.dto.migration;

import java.util.HashSet;
import java.util.Set;

public class ExportTracker {
    private Set<String> notificationTemplateSet = new HashSet<>();
    private Set<String> taskCodeSet = new HashSet<>();
    private Set<String> causeCodeSet = new HashSet<>();
    private Set<String> complaintCodeSet = new HashSet<>();
    private Set<String> categoryCodeSet = new HashSet<>();
    private Set<String> correctCodeSet = new HashSet<>();
    private Set<String> ncTaskPlanTemplateSet = new HashSet<>();
    private Set<String> defectLocationSet = new HashSet<>();
    private Set<String> approvalGroupSet = new HashSet<>();
    private Set<String> dmCategoryCodeSet = new HashSet<>();
    private Set<String> dmProcessReportHeaderSet = new HashSet<>();
    private Set<String> defectCodeSet = new HashSet<>();
    private Set<String> classCodeSet = new HashSet<>();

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
     
    public Set<String> getTaskCodeSet() {
        return taskCodeSet;
    }

    public void setTaskCodeSet(Set<String> taskCodeSet) {
        this.taskCodeSet = taskCodeSet;
    }

    public Set<String> getCauseCodeSet() {
        return causeCodeSet;
    }

    public void setCauseCodeSet(Set<String> causeCodeSet) {
        this.causeCodeSet = causeCodeSet;
    }

    public Set<String> getComplaintCodeSet() {
        return complaintCodeSet;
    }

    public void setComplaintCodeSet(Set<String> complaintCodeSet) {
        this.complaintCodeSet = complaintCodeSet;
    }

    public Set<String> getCategoryCodeSet() {
        return categoryCodeSet;
    }

    public void setCategoryCodeSet(Set<String> categoryCodeSet) {
        this.categoryCodeSet = categoryCodeSet;
    }

    public Set<String> getCorrectCodeSet() {
        return correctCodeSet;
    }

    public void setCorrectCodeSet(Set<String> correctCodeSet) {
        this.correctCodeSet = correctCodeSet;
    }

    public Set<String> getNcTaskPlanTemplateSet() {
        return ncTaskPlanTemplateSet;
    }

    public void setNcTaskPlanTemplateSet(Set<String> ncTaskPlanTemplateSet) {
        this.ncTaskPlanTemplateSet = ncTaskPlanTemplateSet;
    }

    public Set<String> getDefectLocationSet() {
        return defectLocationSet;
    }

    public void setDefectLocationSet(Set<String> defectLocationSet) {
        this.defectLocationSet = defectLocationSet;
    }

    public Set<String> getApprovalGroupSet() {
        return approvalGroupSet;
    }

    public void setApprovalGroupSet(Set<String> approvalGroupSet) {
        this.approvalGroupSet = approvalGroupSet;
    }

    public Set<String> getDmCategoryCodeSet() {
        return dmCategoryCodeSet;
    }

    public void setDmCategoryCodeSet(Set<String> dmCategoryCodeSet) {
        this.dmCategoryCodeSet = dmCategoryCodeSet;
    }

    public Set<String> getDmProcessReportHeaderSet() {
        return dmProcessReportHeaderSet;
    }

    public void setDmProcessReportHeaderSet(Set<String> dmProcessReportHeaderSet) {
        this.dmProcessReportHeaderSet = dmProcessReportHeaderSet;
    }

    public Set<String> getDefectCodeSet() {
        return defectCodeSet;
    }

    public void setDefectCodeSet(Set<String> defectCodeSet) {
        this.defectCodeSet = defectCodeSet;
    }

    public Set<String> getClassCodeSet() {
        return classCodeSet;
    }

    public void setClassCodeSet(Set<String> classCodeSet) {
        this.classCodeSet = classCodeSet;
    }
}
