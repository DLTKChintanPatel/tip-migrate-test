// LINT_TAG D98B9FF876D6B1ABB120F47E4047A683F7AD6233FC5A48B35EBAE7F852F3EB74
package com.tiptech.tipqaservices.dto.migration;

public class ImportConfiguration {
    private String businessUnit;
    private boolean overwriteIfRecordExists;

    public boolean isOverwriteIfRecordExists() {
        return overwriteIfRecordExists;
    }

    public void setOverwriteIfRecordExists(boolean overwriteIfRecordExists) {
        this.overwriteIfRecordExists = overwriteIfRecordExists;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
