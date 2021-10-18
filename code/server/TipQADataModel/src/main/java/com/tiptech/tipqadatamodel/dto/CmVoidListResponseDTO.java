// LINT_TAG 71E9AD9E9034C600374704FA80C5B77A337A26873CCD0CFE71842A35200480AA
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class CmVoidListResponseDTO extends BaseDTO {

    private List<CmVoidDTO> cmList;

    public CmVoidListResponseDTO() { }

    public List<CmVoidDTO> getCmList() {
        return cmList;
    }

    public void setCmList(List<CmVoidDTO> cmList) {
        this.cmList = cmList;
    }
}
