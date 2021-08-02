// LINT_TAG E7E0A2B0E56C87A232B8B1CD9A7C7D2C25D0FF24D9CC92CE756BDB90724A0863
package com.tiptech.tipqaservices.dto.migration;

import java.util.List;

public class ImportConfiguration {
    private String businessUnit;
    private List<String> businessUnitList;
    private boolean overwriteIfRecordExists;

    public ImportConfiguration() {
    }

    public ImportConfiguration(String businessUnit, boolean overwriteIfRecordExists) {
        this.businessUnit = businessUnit;
        this.overwriteIfRecordExists = overwriteIfRecordExists;
    }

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

    public List<String> getBusinessUnitList() {
        return businessUnitList;
    }

    public void setBusinessUnitList(List<String> businessUnitList) {
        this.businessUnitList = businessUnitList;
    }
}
