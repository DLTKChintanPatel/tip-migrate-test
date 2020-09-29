// LINT_TAG FD402DD5FA6FC69403D8C18C00CEF51758C7919A3142C53C10BDDCA7BEB8EAD4
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class ApqVoidDataResponseDTO extends BaseDTO {

    private List<ApqVoidDTO> list;

    public ApqVoidDataResponseDTO() { }

    public List<ApqVoidDTO> getList() {
        return list;
    }

    public void setList(List<ApqVoidDTO> list) {
        this.list = list;
    }
}
