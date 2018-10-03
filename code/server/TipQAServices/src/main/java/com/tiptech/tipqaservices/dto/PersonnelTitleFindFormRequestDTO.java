// LINT_TAG DBD146D6CCAFEA40FB6F0DF5429F7E6B9CD680D5043EA3447EEFE947DFE79D81
package com.tiptech.tipqaservices.dto;


public class PersonnelTitleFindFormRequestDTO {
    private String personnelTitle;
    private String personnelTitleDesc;
    private String businessUnit;

    public void setPersonnelTitle(String personnelTitle) {
        this.personnelTitle = personnelTitle;
    }

    public void setPersonnelTitleDesc(String personnelTitleDesc) {
        this.personnelTitleDesc = personnelTitleDesc;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPersonnelTitle() {
        return personnelTitle;
    }

    public String getPersonnelTitleDesc() {
        return personnelTitleDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
}
