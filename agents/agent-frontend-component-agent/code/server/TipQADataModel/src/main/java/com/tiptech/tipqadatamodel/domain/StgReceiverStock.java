// LINT_TAG 4A944CA730A385D7152C6B943D0362ABECDE23E8DC620C46A9F2023CDCD4A27F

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

    @Override
    public String toString() {
        return "StgReceiverStock{" +
                "stgReceiverStockId=" + stgReceiverStockId +
                ", receiverNum='" + receiverNum + '\'' +
                ", qtyStocked=" + qtyStocked +
                '}';
    }
}
