// LINT_TAG B46EEEEA3E14E1D9CC92DDA77EDCBE9255C5A4C60C27A783544065F65CB8CBD9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class DmRecordGetRequestDTO extends BaseRequestDTO {
    private Long dmsn;

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }
}
