package com.tiptech.tipqadatamodel.dto;

public class CaTypesRequestDTO extends BaseRequestDTO {
    private String moduleCode;
    private String typeCode;
    private long typeRev;
    private String maxRiskImpact;

    public String getModuleCode() {
        return moduleCode;
    }

    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getMaxRiskImpact() {
        return maxRiskImpact;
    }

    public void setMaxRiskImpact(String maxRiskImpact) {
        this.maxRiskImpact = maxRiskImpact;
    }
}
