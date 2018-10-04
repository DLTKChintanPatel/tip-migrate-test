// LINT_TAG 4DF99BBAD9472363F4BF65414C5D5CE7F12F2E814DFCE27394B02E51E785B816
package com.tiptech.tipqaservices.dto;

public class SaveOrUpdateTitleOccupationRequestDTO {
    private Long acPersonnelTitlePk;
    private String personnelTitle;
    private String personnelTitleDesc;
    private String rStatus;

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
}
