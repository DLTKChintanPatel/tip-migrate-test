// LINT_TAG 26A193F0504762E09A4AD5B17AA95E8A0074F31B3B26BD86F49684375DCE467A

package com.tiptech.tipqadatamodel.domain;


public class StgReceiverStock extends StgMasterBase{
    private long stgReceiverStockId;
    private String receiverNum;
    private long qtyStocked;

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

    public long getQtyStocked() {
        return qtyStocked;
    }

    public void setQtyStocked(long qtyStocked) {
        this.qtyStocked = qtyStocked;
    }
}
