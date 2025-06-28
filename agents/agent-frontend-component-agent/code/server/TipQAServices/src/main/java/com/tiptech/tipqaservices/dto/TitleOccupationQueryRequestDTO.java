// LINT_TAG 3CDE96F16F66F1752295F38D04C349249989F734715A39BE813F024B141CA252
package com.tiptech.tipqaservices.dto;

public class TitleOccupationQueryRequestDTO {
    private String personnelTitle;
    private String personnelTitleDesc;
    private String rStatus;
    private boolean includeChildBU;

    public void setPersonnelTitle(String personnelTitle) {
        this.personnelTitle = personnelTitle;
    }

    public void setPersonnelTitleDesc(String personnelTitleDesc) {
        this.personnelTitleDesc = personnelTitleDesc;
    }

    public String getPersonnelTitle() {
        return personnelTitle;
    }

    public String getPersonnelTitleDesc() {
        return personnelTitleDesc;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public boolean getIncludeChildBU() {
        return includeChildBU;
    }

    public void setIncludeChildBU(boolean includeChildBU) {
        this.includeChildBU = includeChildBU;
    }
}
