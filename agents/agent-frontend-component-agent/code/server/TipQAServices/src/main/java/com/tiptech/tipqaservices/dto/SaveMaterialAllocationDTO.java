// LINT_TAG 1D166DFFF1D3A0673D389378AC3E41833C39A6B119E15A4643BEF2B5726A2FB7
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;

public class SaveMaterialAllocationDTO {
    
    private long gLotTransactionsPk;
    private long gSnTransactionsPk;
    private BigDecimal issuedQuantity;
    
    public SaveMaterialAllocationDTO(long gLotTransactionsPk, long gSnTransactionsPk) {
        this.gLotTransactionsPk = gLotTransactionsPk;
        this.gSnTransactionsPk = gSnTransactionsPk;
    }
    
    public SaveMaterialAllocationDTO() {
        this.gLotTransactionsPk = 0;
        this.gSnTransactionsPk = 0;
        this.issuedQuantity = BigDecimal.ZERO;
    }
    
    public long getgLotTransactionsPk() {
        return gLotTransactionsPk;
    }
    
    public void setgLotTransactionsPk(long gLotTransactionsPk) {
        this.gLotTransactionsPk = gLotTransactionsPk;
    }
    
    public long getgSnTransactionsPk() {
        return gSnTransactionsPk;
    }
    
    public void setgSnTransactionsPk(long gSnTransactionsPk) {
        this.gSnTransactionsPk = gSnTransactionsPk;
    }
    
    public BigDecimal getIssuedQuantity() {
        return issuedQuantity;
    }
    
    public void setIssuedQuantity(BigDecimal issuedQuantity) {
        this.issuedQuantity = issuedQuantity;
    }
}
