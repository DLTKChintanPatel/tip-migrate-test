// LINT_TAG BAB26E2FEBEBBA07C3C1C2EE64A0ABFD973D69AED919174BA19BC2FF1CD2269
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author rs
 */
public class TcBOMRequestDTO extends BaseRequestDTO {
    private Long ulsn;
    private BigDecimal rev;
    private String ulPartNumber;
    private Long bomRevision;
    private String ulPartRev;
    private String workOrder;
    private Long bomConfigId;

    public TcBOMRequestDTO() {
    }

    public TcBOMRequestDTO(Long ulsn) {
        this.ulsn = ulsn;
    }

    public TcBOMRequestDTO(Long ulsn, BigDecimal rev) {
        this.ulsn = ulsn;
        this.rev = rev;
    }

    public Long getUlsn() {
        return ulsn;
    }

    public void setUlsn(Long ulsn) {
        this.ulsn = ulsn;
    }

    public BigDecimal getRev() {
        return rev;
    }

    public void setRev(BigDecimal rev) {
        this.rev = rev;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public Long getBomRevision() {
        return bomRevision;
    }

    public void setBomRevision(Long bomRevision) {
        this.bomRevision = bomRevision;
    }

    public String getUlPartRev() {
        return ulPartRev;
    }

    public void setUlPartRev(String ulPartRev) {
        this.ulPartRev = ulPartRev;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getBomConfigId() {
        return bomConfigId;
    }

    public void setBomConfigId(Long bomConfigId) {
        this.bomConfigId = bomConfigId;
    }
    


}
