// LINT_TAG 22FB94416C9E7784404D94080173B7A32A109324431CF3CCC36EE1A072DEB872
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
