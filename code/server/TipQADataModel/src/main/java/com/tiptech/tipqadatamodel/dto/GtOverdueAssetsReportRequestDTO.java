// LINT_TAG A204B017D5FBDBD5B60092DE51C4507D24E9EEBF77CA7D51ABC048D886B63DF5
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtOverdueAssetsReportRequestDTO extends BaseRequestDTO{
    private Date dateCreatedFrom;
    private Date dateCreatedTo;
    private String locationCode;
    private String employee;
    private String supplier;
    private String assetType;
    private String stockRoomLocation;
    private String stockRoom;
    private String transactionBy;
    private boolean showSqlQuery;

    public Date getDateCreatedFrom() {
        return dateCreatedFrom;
    }

    public void setDateCreatedFrom(Date dateCreatedFrom) {
        this.dateCreatedFrom = dateCreatedFrom;
    }

    public Date getDateCreatedTo() {
        return dateCreatedTo;
    }

    public void setDateCreatedTo(Date dateCreatedTo) {
        this.dateCreatedTo = dateCreatedTo;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getEmployee() {
        return employee;
    }

    public void setEmployee(String employee) {
        this.employee = employee;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getAssetType() {
        return assetType;
    }

    public void setAssetType(String assetType) {
        this.assetType = assetType;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getTransactionBy() {
        return transactionBy;
    }

    public void setTransactionBy(String transactionBy) {
        this.transactionBy = transactionBy;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    
}
