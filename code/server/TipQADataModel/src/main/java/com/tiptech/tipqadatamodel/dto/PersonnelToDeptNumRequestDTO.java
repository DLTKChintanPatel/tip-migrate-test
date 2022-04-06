// LINT_TAG 61010D520B0B40ABA8DFA5F65F81370E9946ED4AB01C00F112570428E52B515D
package com.tiptech.tipqadatamodel.dto;

public class PersonnelToDeptNumRequestDTO extends BaseDTO{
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
