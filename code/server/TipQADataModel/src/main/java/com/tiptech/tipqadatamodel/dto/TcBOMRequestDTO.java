// LINT_TAG 603CA60EC0E5B34F1C4AE3D591ECA9816CD9E186A1079E035410768767AD5A2D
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

    public TcBOMRequestDTO() {
    }

    public TcBOMRequestDTO(Long ulsn) {
        this.ulsn = ulsn;
    }

    public TcBOMRequestDTO(Long ulsn, Long rev) {
        this.ulsn = ulsn;
        this.rev = rev;
    }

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
