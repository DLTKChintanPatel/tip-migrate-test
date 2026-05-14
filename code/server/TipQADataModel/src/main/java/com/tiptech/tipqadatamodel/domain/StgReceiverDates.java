// LINT_TAG 2CEDEB140EB69208B3CD00D3157B428B156BB7663CE94CF9CCAAC3E4E35D426C

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_RECEIVER_DATES")
public class StgReceiverDates extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_RECEIVER_DATES_ID")
    private long stgReceiverDatesId;
    @Column(name = "RECEIVER_NUM", nullable = false, length = 50)
    private String receiverNum;
    @Column(name = "DATE_ORG_PROMISED", length = 8)
    private Date dateOrgPromised;
    @Column(name = "SCHEDULE_DATE", length = 8)
    private Date scheduleDate;
    @Column(name = "LOT_QTY")
    private BigDecimal lotQty;
    @Column(name = "SHIPMENT_NUM", nullable = false)
    private Long shipmentNum;


    public long getStgReceiverDatesId() {
      return stgReceiverDatesId;
    }

    public void setStgReceiverDatesId(long stgReceiverDatesId) {
      this.stgReceiverDatesId = stgReceiverDatesId;
    }

    public String getReceiverNum() {
      return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
      this.receiverNum = receiverNum;
    }

    public Date getDateOrgPromised() {
      return dateOrgPromised;
    }

    public void setDateOrgPromised(Date dateOrgPromised) {
      this.dateOrgPromised = dateOrgPromised;
    }

    public Date getScheduleDate() {
      return scheduleDate;
    }

    public void setScheduleDate(Date scheduleDate) {
      this.scheduleDate = scheduleDate;
    }

    public BigDecimal getLotQty() {
      return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
      this.lotQty = lotQty;
    }

    public Long getShipmentNum() {
      return shipmentNum;
    }

    public void setShipmentNum(Long shipmentNum) {
      this.shipmentNum = shipmentNum;
    }

    @Override
    public String toString() {
        return "StgReceiverDates{" +
                "stgReceiverDatesId=" + stgReceiverDatesId +
                ", receiverNum='" + receiverNum + '\'' +
                ", businessUnit='" + super.getBusinessUnit() + '\'' +
                ", dateOrgPromised=" + dateOrgPromised +
                ", scheduleDate=" + scheduleDate +
                ", lotQty=" + lotQty +
                ", rStatus='" + super.getrStatus() + '\'' +
                ", shipmentNum=" + shipmentNum +
                '}';
    }
}