// LINT_TAG 67E1404252086F3DF0E46B487816FE880C0DBCF189806EF05A2228DE39DD11A3
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtOverdueAssetsEmployeeTransactionReportPrintDTO {
    private String loginId;
    private String firstName;
    private String lastName;
    private boolean isNewEmployee;
    private String assetType;
    private String stockRoom;
    private boolean isNewAssetOrStock;
    private String toolNum;
    private String toolDesc;
    private String workOrder;
    private String stockRoomLoc;
    private Date dateTaken;
    private Date dateDue;
    private String locCode;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public boolean isIsNewEmployee() {
        return isNewEmployee;
    }

    public void setIsNewEmployee(boolean isNewEmployee) {
        this.isNewEmployee = isNewEmployee;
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

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getStockRoomLoc() {
        return stockRoomLoc;
    }

    public void setStockRoomLoc(String stockRoomLoc) {
        this.stockRoomLoc = stockRoomLoc;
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

    public String getLocCode() {
        return locCode;
    }

    public void setLocCode(String locCode) {
        this.locCode = locCode;
    }
}
