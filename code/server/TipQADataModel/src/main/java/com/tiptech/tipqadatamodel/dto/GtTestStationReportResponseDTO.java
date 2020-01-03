// LINT_TAG BA46AED27A1B4F4DF3AEF0ABDA43FBFC9EE2A82DE1DF75B9D7A79376B8E63525

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class GtTestStationReportResponseDTO {
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date calDueDate;
    private String custodian;
    private String gtStatusCode;
    private String gtype;
    private String location;
    private String locationCmnts;
    private String locationCode;
    private String manufacturerSn;
    private String modelNum;
    private String owningContract;
    private String owningDepartment;
    private String owningOrganization;
    private String partNumber;
    private String rangeNum;
    private String stockRoom;
    private String subToolNum;
    private String toolNumDesc;
    private String useAsTstStation;
    private String whoModified;

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public String getCustodian() {
        return custodian;
    }

    public void setCustodian(String custodian) {
        this.custodian = custodian;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getLocationCmnts() {
        return locationCmnts;
    }

    public void setLocationCmnts(String locationCmnts) {
        this.locationCmnts = locationCmnts;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getManufacturerSn() {
        return manufacturerSn;
    }

    public void setManufacturerSn(String manufacturerSn) {
        this.manufacturerSn = manufacturerSn;
    }

    public String getModelNum() {
        return modelNum;
    }

    public void setModelNum(String modelNum) {
        this.modelNum = modelNum;
    }

    public String getOwningContract() {
        return owningContract;
    }

    public void setOwningContract(String owningContract) {
        this.owningContract = owningContract;
    }

    public String getOwningDepartment() {
        return owningDepartment;
    }

    public void setOwningDepartment(String owningDepartment) {
        this.owningDepartment = owningDepartment;
    }

    public String getOwningOrganization() {
        return owningOrganization;
    }

    public void setOwningOrganization(String owningOrganization) {
        this.owningOrganization = owningOrganization;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getRangeNum() {
        return rangeNum;
    }

    public void setRangeNum(String rangeNum) {
        this.rangeNum = rangeNum;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getSubToolNum() {
        return subToolNum;
    }

    public void setSubToolNum(String subToolNum) {
        this.subToolNum = subToolNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getUseAsTstStation() {
        return useAsTstStation;
    }

    public void setUseAsTstStation(String useAsTstStation) {
        this.useAsTstStation = useAsTstStation;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
}
