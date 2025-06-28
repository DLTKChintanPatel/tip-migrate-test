// LINT_TAG 8D9CE9679C9276D048EE890CBD68AEAF9A7DC01519A3458F130B8D7946ECB770
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class FmeVoidDataResponseDTO extends BaseDTO {

    private List<FmeVoidDTO> list;

    public FmeVoidDataResponseDTO() { }

    public List<FmeVoidDTO> getList() {
        return list;
    }

    public void setList(List<FmeVoidDTO> list) {
        this.list = list;
    }
}
