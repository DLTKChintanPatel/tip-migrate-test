// LINT_TAG 131B65F0646BB4F2AC24709FF526F8193055DCD33E4751377ACA3B24E22C46F2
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
