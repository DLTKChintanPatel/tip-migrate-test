/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class GetTotalNcQtyForLinkedNCResponseDTO extends BaseDTO{
    private BigDecimal totalNcQty;

    public BigDecimal getTotalNcQty() {
        return totalNcQty;
    }

    public void setTotalNcQty(BigDecimal totalNcQty) {
        this.totalNcQty = totalNcQty;
    }
    
}
