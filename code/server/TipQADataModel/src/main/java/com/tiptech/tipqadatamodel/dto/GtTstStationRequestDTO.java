// LINT_TAG 6EACD26EE59C6018811B9F848BE00A8AC5E816E1D85F5D7A0632AB36C8418764
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtTstStationRequestDTO extends BaseDTO {

    private long gtTstStationPk;
    private long gtMasterPk;
    private String toolNum;
    private String subToolNum;
    private String businessUnit;
    private String location;
    private String toolNumDesc;
    private String gtStatusCode;
    private String manufacturerSn;
    private String partNumber;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date calDueDate;
    private String whoModified;
    private String gtype;
    private String stockRoom;
    private String locationCode;
    private String custodian;
    private String owningOrganization;
    private String owningDepartment;
    private String owningContract;
    private String locationCmnts;
    private String modelNum;
    private String rangeNum;
    private boolean isNew;
    private boolean isDeleted;

    /**
     * @return the toolNum
     */
    public String getToolNum() {
        return toolNum;
    }

    /**
     * @param toolNum the toolNum to set
     */
    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    /**
     * @return the subToolNum
     */
    public String getSubToolNum() {
        return subToolNum;
    }

    /**
     * @param subToolNum the subToolNum to set
     */
    public void setSubToolNum(String subToolNum) {
        this.subToolNum = subToolNum;
    }

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the location
     */
    public String getLocation() {
        return location;
    }

    /**
     * @param location the location to set
     */
    public void setLocation(String location) {
        this.location = location;
    }

    /**
     * @return the toolNumDesc
     */
    public String getToolNumDesc() {
        return toolNumDesc;
    }

    /**
     * @param toolNumDesc the toolNumDesc to set
     */
    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    /**
     * @return the gtStatusCode
     */
    public String getGtStatusCode() {
        return gtStatusCode;
    }

    /**
     * @param gtStatusCode the gtStatusCode to set
     */
    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    /**
     * @return the manufacturerSn
     */
    public String getManufacturerSn() {
        return manufacturerSn;
    }

    /**
     * @param manufacturerSn the manufacturerSn to set
     */
    public void setManufacturerSn(String manufacturerSn) {
        this.manufacturerSn = manufacturerSn;
    }

    /**
     * @return the partNumber
     */
    public String getPartNumber() {
        return partNumber;
    }

    /**
     * @param partNumber the partNumber to set
     */
    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    /**
     * @return the calDueDate
     */
    public Date getCalDueDate() {
        return calDueDate;
    }

    /**
     * @param calDueDate the calDueDate to set
     */
    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    /**
     * @return the whoModified
     */
    public String getWhoModified() {
        return whoModified;
    }

    /**
     * @param whoModified the whoModified to set
     */
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    /**
     * @return the gtype
     */
    public String getGtype() {
        return gtype;
    }

    /**
     * @param gtype the gtype to set
     */
    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    /**
     * @return the stockRoom
     */
    public String getStockRoom() {
        return stockRoom;
    }

    /**
     * @param stockRoom the stockRoom to set
     */
    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    /**
     * @return the locationCode
     */
    public String getLocationCode() {
        return locationCode;
    }

    /**
     * @param locationCode the locationCode to set
     */
    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    /**
     * @return the custodian
     */
    public String getCustodian() {
        return custodian;
    }

    /**
     * @param custodian the custodian to set
     */
    public void setCustodian(String custodian) {
        this.custodian = custodian;
    }

    /**
     * @return the owningOrganization
     */
    public String getOwningOrganization() {
        return owningOrganization;
    }

    /**
     * @param owningOrganization the owningOrganization to set
     */
    public void setOwningOrganization(String owningOrganization) {
        this.owningOrganization = owningOrganization;
    }

    /**
     * @return the owningDepartment
     */
    public String getOwningDepartment() {
        return owningDepartment;
    }

    /**
     * @param owningDepartment the owningDepartment to set
     */
    public void setOwningDepartment(String owningDepartment) {
        this.owningDepartment = owningDepartment;
    }

    /**
     * @return the locationCmnts
     */
    public String getLocationCmnts() {
        return locationCmnts;
    }

    /**
     * @param locationCmnts the locationCmnts to set
     */
    public void setLocationCmnts(String locationCmnts) {
        this.locationCmnts = locationCmnts;
    }

    /**
     * @return the modelNum
     */
    public String getModelNum() {
        return modelNum;
    }

    /**
     * @param modelNum the modelNum to set
     */
    public void setModelNum(String modelNum) {
        this.modelNum = modelNum;
    }

    /**
     * @return the rangeNum
     */
    public String getRangeNum() {
        return rangeNum;
    }

    /**
     * @param rangeNum the rangeNum to set
     */
    public void setRangeNum(String rangeNum) {
        this.rangeNum = rangeNum;
    }

    /**
     * @return the isNew
     */
    public boolean isIsNew() {
        return isNew;
    }

    /**
     * @param isNew the isNew to set
     */
    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getOwningContract() {
        return owningContract;
    }

    public void setOwningContract(String owningContract) {
        this.owningContract = owningContract;
    }

    public long getGtMasterPk() {
        return gtMasterPk;
    }

    public void setGtMasterPk(long gtMasterPk) {
        this.gtMasterPk = gtMasterPk;
    }

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }

    public long getGtTstStationPk() {
        return gtTstStationPk;
    }

    public void setGtTstStationPk(long gtTstStationPk) {
        this.gtTstStationPk = gtTstStationPk;
    }
}
