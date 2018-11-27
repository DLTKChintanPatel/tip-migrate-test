// LINT_TAG EBFB0EDE5F7A086435DD4DDD3A6CD5485811F3696D3EEB67AE8687E72BDC2D69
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
public class TcBOMRequestDTO extends BaseRequestDTO {
    private Long ulsn;
    private Long rev;

    public Long getUlsn() {
        return ulsn;
    }

    public void setUlsn(Long ulsn) {
        this.ulsn = ulsn;
    }

    public Long getRev() {
        return rev;
    }

    public void setRev(Long rev) {
        this.rev = rev;
    }
}
