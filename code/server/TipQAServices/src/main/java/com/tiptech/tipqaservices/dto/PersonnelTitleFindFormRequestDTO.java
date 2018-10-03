// LINT_TAG C5995B352BFB33013E780D05D0F05A233BA2B33BD3CAC7AC1D106012811A3024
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
