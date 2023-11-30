// LINT_TAG C18D8326601D0FAFABE035BC52A43306C7ABE5636E1D5F067D729A7D037871B9
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class FindFormAssetNumberRequestDTO extends BaseRequestDTO {

    private String toolNum;
    private String toolNumDesc;
    private String gtype;
    private String stockRoom;
    private String partNumber;
    private String category;
    private String location;
    private String calStandard;
    private String manufacturerSn;
    private String rangeNum;
    private String vnumber;
    private String owningOrganization;
    private String toolFamily;
    private List<String> statusList;
    private String requestingEmployee;

    private Boolean isForTransfer;

    private String locationCode;

    private String currentToolNum;

    public String getCurrentToolNum() {
        return currentToolNum;
    }

    public void setCurrentToolNum(String currentToolNum) {
        this.currentToolNum = currentToolNum;
    }

    public FindFormAssetNumberRequestDTO() {
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getCalStandard() {
        return calStandard;
    }

    public void setCalStandard(String calStandard) {
        this.calStandard = calStandard;
    }

    public String getManufacturerSn() {
        return manufacturerSn;
    }

    public void setManufacturerSn(String manufacturerSn) {
        this.manufacturerSn = manufacturerSn;
    }

    public String getRangeNum() {
        return rangeNum;
    }

    public void setRangeNum(String rangeNum) {
        this.rangeNum = rangeNum;
    }

    public String getVnumber() {
        return vnumber;
    }

    public void setVnumber(String vnumber) {
        this.vnumber = vnumber;
    }

    public String getOwningOrganization() {
        return owningOrganization;
    }

    public void setOwningOrganization(String owningOrganization) {
        this.owningOrganization = owningOrganization;
    }

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    public List<String> getStatusList() {
        return statusList;
    }

    public void setStatusList(List<String> statusList) {
        this.statusList = statusList;
    }

    public Boolean getIsForTransfer() {
        return isForTransfer;
    }

    public void setIsForTransfer(Boolean isForTransfer) {
        this.isForTransfer = isForTransfer;
    }

    public String getRequestingEmployee() {
        return requestingEmployee;
    }

    public void setRequestingEmployee(String requestingEmployee) {
        this.requestingEmployee = requestingEmployee;
    }

    public Boolean getForTransfer() {
        return isForTransfer;
    }

    public void setForTransfer(Boolean forTransfer) {
        isForTransfer = forTransfer;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }
}
