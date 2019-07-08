// LINT_TAG 8D1B5C28879C5DBDCF8C28E1FF6DEE54654C19DDC3FF8FD329831C1EA8AF01F2

package com.tiptech.tipqadatamodel.domain;
import java.util.Date;


public class StgPoLineShipment extends StgBase {
    private long poLineId;
    private String poNumber;
    private long releaseNum;
    private long poLine;
    private long shipmentNum;
    private long shipmentQty;
    private Date scheduleDate;
    private Date dateMrpNeeded;
    private Date dateOrgPromised;

    public long getPoLineId() {
        return poLineId;
    }

    public void setPoLineId(long poLineId) {
        this.poLineId = poLineId;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }

    public long getShipmentQty() {
        return shipmentQty;
    }

    public void setShipmentQty(long shipmentQty) {
        this.shipmentQty = shipmentQty;
    }

    public Date getScheduleDate() {
        return scheduleDate;
    }

    public void setScheduleDate(Date scheduleDate) {
        this.scheduleDate = scheduleDate;
    }

    public Date getDateMrpNeeded() {
        return dateMrpNeeded;
    }

    public void setDateMrpNeeded(Date dateMrpNeeded) {
        this.dateMrpNeeded = dateMrpNeeded;
    }

    public Date getDateOrgPromised() {
        return dateOrgPromised;
    }

    public void setDateOrgPromised(Date dateOrgPromised) {
        this.dateOrgPromised = dateOrgPromised;
    }
}
