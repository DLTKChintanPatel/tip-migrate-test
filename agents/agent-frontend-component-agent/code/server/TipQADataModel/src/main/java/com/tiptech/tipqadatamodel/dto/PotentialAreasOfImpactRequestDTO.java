// LINT_TAG 687A322B6F26E1A6A8DA485F6FA33457CBF79D34A3E56313DE11B8C231A5D3B0
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class PotentialAreasOfImpactRequestDTO extends BaseRequestDTO {
    private String potAreaOfImpactName;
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

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }
}
