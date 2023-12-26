// LINT_TAG 1D166DFFF1D3A0673D389378AC3E41833C39A6B119E15A4643BEF2B5726A2FB7
package com.tiptech.tipqaservices.dto;

public class SaveMaterialAllocationDTO {
    
    private long gLotTransactionsPk;
    private long gSnTransactionsPk;
    
    public SaveMaterialAllocationDTO(long gLotTransactionsPk, long gSnTransactionsPk) {
        this.gLotTransactionsPk = gLotTransactionsPk;
        this.gSnTransactionsPk = gSnTransactionsPk;
    }
    
    public SaveMaterialAllocationDTO() {
        this.gLotTransactionsPk = 0;
        this.gSnTransactionsPk = 0;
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
}
