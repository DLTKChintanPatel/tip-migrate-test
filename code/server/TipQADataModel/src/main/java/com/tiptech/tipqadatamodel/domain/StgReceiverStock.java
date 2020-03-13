// LINT_TAG 3D4097D9FB6E20FA2BDF5E4AC4693BD801FBA381AF747F0B6F49D06560D0CDD5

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
