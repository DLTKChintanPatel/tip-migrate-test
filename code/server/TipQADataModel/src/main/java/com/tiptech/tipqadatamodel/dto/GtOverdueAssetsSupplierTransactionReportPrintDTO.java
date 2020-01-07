// LINT_TAG B90C98D54E240BF50B0DE119627C16AC792C99425D671326A4613D80E4F23A1E
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtOverdueAssetsSupplierTransactionReportPrintDTO {
    private String vNumber;
    private String vName;
    private boolean isNewSupplier;
    private String assetType;
    private String stockRoom;
    private boolean isNewAssetOrStock;
    private String toolNum;
    private String toolDesc;
    private String stockRoomLoc;
    private String employee;
    private Date dateTaken;
    private Date dateDue;

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getvName() {
        return vName;
    }

    public void setvName(String vName) {
        this.vName = vName;
    }

    public boolean isIsNewSupplier() {
        return isNewSupplier;
    }

    public void setIsNewSupplier(boolean isNewSupplier) {
        this.isNewSupplier = isNewSupplier;
    }

    public String getAssetType() {
        return assetType;
    }

    public void setAssetType(String assetType) {
        this.assetType = assetType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public boolean isIsNewAssetOrStock() {
        return isNewAssetOrStock;
    }

    public void setIsNewAssetOrStock(boolean isNewAssetOrStock) {
        this.isNewAssetOrStock = isNewAssetOrStock;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolDesc() {
        return toolDesc;
    }

    public void setToolDesc(String toolDesc) {
        this.toolDesc = toolDesc;
    }

    public String getStockRoomLoc() {
        return stockRoomLoc;
    }

    public void setStockRoomLoc(String stockRoomLoc) {
        this.stockRoomLoc = stockRoomLoc;
    }

    public String getEmployee() {
        return employee;
    }

    public void setEmployee(String employee) {
        this.employee = employee;
    }

    public Date getDateTaken() {
        return dateTaken;
    }

    public void setDateTaken(Date dateTaken) {
        this.dateTaken = dateTaken;
    }

    public Date getDateDue() {
        return dateDue;
    }

    public void setDateDue(Date dateDue) {
        this.dateDue = dateDue;
    }
}
