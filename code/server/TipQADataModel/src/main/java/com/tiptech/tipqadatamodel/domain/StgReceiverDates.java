// LINT_TAG 2CEDEB140EB69208B3CD00D3157B428B156BB7663CE94CF9CCAAC3E4E35D426C

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

public class StgReceiverDates extends StgMasterBase {
    private long stgReceiverDatesId;
    private String receiverNum;
    private String businessUnit;
    private Date dateOrgPromised;
    private Date scheduleDate;
    private BigDecimal lotQty;
    private String rStatus;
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

    public String getBusinessUnit() {
      return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
      this.businessUnit = businessUnit;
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

    public String getrStatus() {
      return rStatus;
    }

    public void setrStatus(String rStatus) {
      this.rStatus = rStatus;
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
                ", businessUnit='" + businessUnit + '\'' +
                ", dateOrgPromised=" + dateOrgPromised +
                ", scheduleDate=" + scheduleDate +
                ", lotQty=" + lotQty +
                ", rStatus='" + rStatus + '\'' +
                ", shipmentNum=" + shipmentNum +
                '}';
    }
}
