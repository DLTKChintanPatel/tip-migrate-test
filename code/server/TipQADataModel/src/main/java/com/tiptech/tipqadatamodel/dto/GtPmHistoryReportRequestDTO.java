// LINT_TAG 27BADF62FB9AD6736AEBBF73E9EE3A82DC9180538F268DE0BE5A8731B7E40CA9
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;

public class GtPmHistoryReportRequestDTO extends BaseRequestDTO{
    private Date maintenanceDateFrom;
    private Date maintenanceDateTo;
    private String assetNumber;
    private String description;
    private String categoryCode;
    private String stockRoomLocation;
    private String assetStatusCode;
    private String workCenter;
    private String locationCode;
    private String assetType;
    private String stockRoom;
    private String groupBy;
    private List<String> pmTypes;
    private boolean showSqlQuery;
    private boolean isReportTypePDF;

    public Date getMaintenanceDateFrom() {
        return maintenanceDateFrom;
    }

    public void setMaintenanceDateFrom(Date maintenanceDateFrom) {
        this.maintenanceDateFrom = maintenanceDateFrom;
    }

    public Date getMaintenanceDateTo() {
        return maintenanceDateTo;
    }

    public void setMaintenanceDateTo(Date maintenanceDateTo) {
        this.maintenanceDateTo = maintenanceDateTo;
    }

    public String getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(String assetNumber) {
        this.assetNumber = assetNumber;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategoryCode() {
        return categoryCode;
    }

    public void setCategoryCode(String categoryCode) {
        this.categoryCode = categoryCode;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public String getAssetStatusCode() {
        return assetStatusCode;
    }

    public void setAssetStatusCode(String assetStatusCode) {
        this.assetStatusCode = assetStatusCode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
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

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public List<String> getPmTypes() {
        return pmTypes;
    }

    public void setPmTypes(List<String> pmTypes) {
        this.pmTypes = pmTypes;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }
    public boolean isIsReportTypePDF() { return isReportTypePDF; }
    public void setReportTypePDF(boolean reportTypePDF) { isReportTypePDF = reportTypePDF; }
}
