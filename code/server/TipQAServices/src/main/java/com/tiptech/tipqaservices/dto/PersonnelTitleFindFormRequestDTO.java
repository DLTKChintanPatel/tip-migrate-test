// LINT_TAG C3CDEE94FD08F5B4D432353FD1BDBCFDCF857259FA2F868AA807048FF9852676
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
