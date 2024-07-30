package com.tiptech.tipqadatamodel.dto;

public class TipPopupRequestDTO extends BaseRequestDTO {

    private long popupId;
    private String letter;
    private long modulesn;
    private String moduleName;
    private Boolean fromAuditTrail;

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public long getModulesn() {
        return modulesn;
    }

    public void setModulesn(long modulesn) {
        this.modulesn = modulesn;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

    public Boolean getFromAuditTrail() {
        return fromAuditTrail;
    }

    public void setFromAuditTrail(Boolean fromAuditTrail) {
        this.fromAuditTrail = fromAuditTrail;
    }

    public long getPopupId() {
        return popupId;
    }

    public void setPopupId(long popupId) {
        this.popupId = popupId;
    }
}
