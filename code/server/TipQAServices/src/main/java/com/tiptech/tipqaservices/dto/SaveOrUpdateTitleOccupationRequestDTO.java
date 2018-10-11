// LINT_TAG 21CCB2F4ADC7BABD42229125831DA04565BDBC86F1925E4A051E195B557E25D3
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
