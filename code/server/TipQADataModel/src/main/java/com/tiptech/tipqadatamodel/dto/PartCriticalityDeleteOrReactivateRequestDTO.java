// LINT_TAG 57A456F813913609FF8AA115F75EDAECE8D9ACBF9E6D561A9CF3A7800FD67899
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class PartCriticalityDeleteOrReactivateRequestDTO extends BaseRequestDTO {

    private String partCriticalityCode;

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }
}
