// LINT_TAG 8236EB1CC7B2F1BB758360A9B2EE7CA2C1A798DF7151D6934C2071CA8168E86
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
