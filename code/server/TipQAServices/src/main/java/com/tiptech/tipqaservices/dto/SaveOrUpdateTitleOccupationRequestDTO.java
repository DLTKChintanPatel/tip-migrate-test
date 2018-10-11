// LINT_TAG DBF643902D8E280E2A63C70636F9C3547E5C3FF5C2B803A8E58EC6AB3B8B28B2
package com.tiptech.tipqaservices.dto;

public class SaveOrUpdateTitleOccupationRequestDTO {
    private Long acPersonnelTitlePk;
    private String personnelTitle;
    private String personnelTitleDesc;
    private String rStatus;
    private Boolean reactivate;

    public Long getAcPersonnelTitlePk() {
        return acPersonnelTitlePk;
    }

    public void setAcPersonnelTitlePk(Long acPersonnelTitlePk) {
        this.acPersonnelTitlePk = acPersonnelTitlePk;
    }

    public String getPersonnelTitle() {
        return personnelTitle;
    }

    public void setPersonnelTitle(String personnelTitle) {
        this.personnelTitle = personnelTitle;
    }

    public String getPersonnelTitleDesc() {
        return personnelTitleDesc;
    }

    public void setPersonnelTitleDesc(String personnelTitleDesc) {
        this.personnelTitleDesc = personnelTitleDesc;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Boolean getReactivate() {
        return reactivate;
    }

    public void setReactivate(Boolean reactivate) {
        this.reactivate = reactivate;
    }
    
}
