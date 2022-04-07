// LINT_TAG C47C18480F902BD749AFE0FB5A2A1BFDF41ABF132A4C07E51D717F5DC5C0F801
package com.tiptech.tipqadatamodel.dto;

public class PersonnelToDeptNumRequestDTO extends BaseRequestDTO{
    private String personnelId;
    private String businessUnit;

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
