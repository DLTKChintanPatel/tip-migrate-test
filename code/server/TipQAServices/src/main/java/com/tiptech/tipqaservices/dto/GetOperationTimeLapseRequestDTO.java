// LINT_TAG 2C3EBE3AA3513CA9F1B60C61CE62714192BA129BC01338C8BD008607B84DD621
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetOperationTimeLapseRequestDTO extends BaseRequestDTO {
    private long gOperationPk;
    private long gUiElementPk;
    private Long modulePk;
    
    public GetOperationTimeLapseRequestDTO() {
    
    }
    
    public GetOperationTimeLapseRequestDTO(long gOperationPk, long gUiElementPk) {
        this.gOperationPk = gOperationPk;
        this.gUiElementPk = gUiElementPk;
    }

    public long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public long getgUiElementPk() {
        return gUiElementPk;
    }

    public void setgUiElementPk(long gUiElementPk) {
        this.gUiElementPk = gUiElementPk;
    }

    public Long getModulePk() {
        return modulePk;
    }

    public void setModulePk(Long modulePk) {
        this.modulePk = modulePk;
    }
}
