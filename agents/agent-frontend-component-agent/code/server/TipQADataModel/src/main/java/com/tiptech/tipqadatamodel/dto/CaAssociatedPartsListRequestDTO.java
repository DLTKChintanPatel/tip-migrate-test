// LINT_TAG B03E4B3266A6B1E796618DC3AD9E7D428A6FC4E06C81CE57034B78C282FF513A
package com.tiptech.tipqadatamodel.dto;

public class CaAssociatedPartsListRequestDTO extends BaseRequestDTO {
    private Long casn;

    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }
}
