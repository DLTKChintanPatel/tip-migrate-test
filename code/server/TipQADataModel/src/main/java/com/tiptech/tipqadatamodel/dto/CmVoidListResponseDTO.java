// LINT_TAG D3DE00FEA48C8A8CA714EF544B9089BA4C950A6E6F53167A4969BAF3C6B197F0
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
