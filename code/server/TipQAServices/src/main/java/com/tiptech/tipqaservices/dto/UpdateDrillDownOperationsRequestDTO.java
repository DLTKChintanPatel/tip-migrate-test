// LINT_TAG 20B43D364CD84E2F9C08C2AAC9B60E06CDB8A61A21FA53A3F212124A9C55438A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.math.BigDecimal;

/**
 *
 * @author Kasim
 */
public class UpdateDrillDownOperationsRequestDTO extends BaseRequestDTO {

    private long ulsn;
    private BigDecimal ulRev;
    private String ulOperation;

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
    }
}
