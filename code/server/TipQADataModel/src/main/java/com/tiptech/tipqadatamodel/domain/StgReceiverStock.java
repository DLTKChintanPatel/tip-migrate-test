// LINT_TAG 4A944CA730A385D7152C6B943D0362ABECDE23E8DC620C46A9F2023CDCD4A27F

package com.tiptech.tipqadatamodel.domain;


import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_RECEIVER_STOCK")
public class StgReceiverStock extends StgMasterBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_RECEIVER_STOCK_ID")
    private long stgReceiverStockId;
    @Column(name = "RECEIVER_NUM", nullable = false, length = 50)
    private String receiverNum;
    @Column(name = "QTY_STOCKED", nullable = false)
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