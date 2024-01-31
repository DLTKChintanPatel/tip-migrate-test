// LINT_TAG 721C7BC36E271DC13F8065A1C0E84C2464FA8C93EFBA978FFD4991C795B6DB56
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
 * @author tab
 */
public class UpdateSiRecordTotalQtyRequestDTO extends BaseRequestDTO {
    private long risn;
    private BigDecimal totalQtyChange;

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public BigDecimal getTotalQtyChange() {
        return totalQtyChange;
    }

    public void setTotalQtyChange(BigDecimal totalQtyChange) {
        this.totalQtyChange = totalQtyChange;
    }
}
