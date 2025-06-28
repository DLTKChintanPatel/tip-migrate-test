package com.tiptech.tipqadatamodel.dto;

public class Get5WhyPopupRequestDTO extends BaseRequestDTO {
    private String letter;
    private long modulesn;
    private String moduleName;
    private Boolean fromAuditTrail;
    private  String businessUnit;

    public Get5WhyPopupRequestDTO() {}
    public Get5WhyPopupRequestDTO( String letter, long modulesn, String moduleName, String businessUnit, Boolean fromAuditTrail, String rStatus) {
        this.letter = letter;
        this.modulesn = modulesn;
        this.moduleName = moduleName;
        this.businessUnit = businessUnit;
        this.fromAuditTrail = fromAuditTrail;
        this.setrStatus(rStatus);
    }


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

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
