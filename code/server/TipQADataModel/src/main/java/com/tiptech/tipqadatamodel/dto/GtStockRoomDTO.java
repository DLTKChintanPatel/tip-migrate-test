// LINT_TAG 27A1DE1F33C8A1D314CF721F79E00FBBDC8A4EA64DA8420B301E9D049E1DA24A
/*
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author Paul
 */
public class GtStockRoomDTO {

    private long gtStockRoomPk;
    private String stockRoom;
    private String stockRoomDesc;
    private String empNumScanOnly;
    private String businessUnit;
    private String RStatus;
    // from ext
    private String revisedBy;
    private Date dateRevised;

    public GtStockRoomDTO() {
    }

    public long getGtStockRoomPk() {
        return gtStockRoomPk;
    }

    public void setGtStockRoomPk(long gtStockRoomPk) {
        this.gtStockRoomPk = gtStockRoomPk;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getStockRoomDesc() {
        return stockRoomDesc;
    }

    public void setStockRoomDesc(String stockRoomDesc) {
        this.stockRoomDesc = stockRoomDesc;
    }

    public String getEmpNumScanOnly() {
        return empNumScanOnly;
    }

    public void setEmpNumScanOnly(String empNumScanOnly) {
        this.empNumScanOnly = empNumScanOnly;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

}
