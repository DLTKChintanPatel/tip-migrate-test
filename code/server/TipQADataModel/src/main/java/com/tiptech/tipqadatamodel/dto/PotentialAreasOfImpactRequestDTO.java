// LINT_TAG DD7453F1489FC7956B28083C94674766953830E99BE491A39B541F42DE07AFF6
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class PotentialAreasOfImpactRequestDTO extends BaseRequestDTO {
    private String potAreaOfImpactName;
    private String businessUnit;
    private String RStatus;
    private String rskType;
    private List<String> potAreaOfImpactNameList;

    public PotentialAreasOfImpactRequestDTO() {
    }

    public List<String> getPotAreaOfImpactNameList() {
        return potAreaOfImpactNameList;
    }

    public void setPotAreaOfImpactNameList(List<String> potAreaOfImpactNameList) {
        this.potAreaOfImpactNameList = potAreaOfImpactNameList;
    }

    public String getPotAreaOfImpactName() {
        return potAreaOfImpactName;
    }

    public void setPotAreaOfImpactName(String potAreaOfImpactName) {
        this.potAreaOfImpactName = potAreaOfImpactName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }
}
