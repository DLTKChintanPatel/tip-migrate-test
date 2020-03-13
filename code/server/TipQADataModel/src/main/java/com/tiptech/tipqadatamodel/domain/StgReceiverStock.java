// LINT_TAG B8D9319217AEA9511199A30F2F570A6CC5A629380E5C89C60FE8C7B0D414062C

package com.tiptech.tipqadatamodel.domain;


import java.math.BigDecimal;

public class StgReceiverStock extends StgMasterBase{
    private long stgReceiverStockId;
    private String receiverNum;
    private BigDecimal qtyStocked;

    public StgReceiverStock() {
    }

    public long getStgReceiverStockId() {
        return stgReceiverStockId;
    }

    public void setStgReceiverStockId(long stgReceiverStockId) {
        this.stgReceiverStockId = stgReceiverStockId;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public BigDecimal getQtyStocked() {
        return qtyStocked;
    }

    public void setQtyStocked(BigDecimal qtyStocked) {
        this.qtyStocked = qtyStocked;
    }
}
