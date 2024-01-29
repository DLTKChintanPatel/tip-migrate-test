// LINT_TAG 700DE6231C9FDAA240DE721E0D5E70B631C2B934F3A27F2A4432FBD8B49B04B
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
public class GtStdUsedRequestDTO extends BaseDTO {

    private long gtStdUsedPk;
    private String toolNum;
    private String stdToolNum;
    private String appliesToCalibration;
    private String appliesToPm;
    private String reasonModified;
    private String whoModified;
    private String businessUnit;
    private String toolNumDesc;
    private String gtype;
    private String stockRoom;
    private String location;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date calDueDate;
    private String gtStatusCode;
    private String manufacturerSn;
    private String partNumber;
    private String locationCode;
    private String custodian;
    private String owningOrganization;
    private String owningDepartment;
    private String owningContract;
    private String locationCmnts;
    private String modelNum;
    private String rangeNum;
    private String category;
    private Long calUses;
    private String calIntOrExt;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date recalcCalStatusDate;
    private String lastCalBy;
    private String fixedAssetNumber;
    private String calStatus;
    private String useAsTstStation;
    private String toolFamily;
    private String skillLevel;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date statusCodeDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lastCalDate;
    private String partRevision;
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
     * @return the stdToolNum
     */
    public String getStdToolNum() {
        return stdToolNum;
    }

    /**
     * @param stdToolNum the stdToolNum to set
     */
    public void setStdToolNum(String stdToolNum) {
        this.stdToolNum = stdToolNum;
    }

    /**
     * @return the appliesToCalibration
     */
    public String getAppliesToCalibration() {
        return appliesToCalibration;
    }

    /**
     * @param appliesToCalibration the appliesToCalibration to set
     */
    public void setAppliesToCalibration(String appliesToCalibration) {
        this.appliesToCalibration = appliesToCalibration;
    }

    /**
     * @return the appliesToPm
     */
    public String getAppliesToPm() {
        return appliesToPm;
    }

    /**
     * @param appliesToPm the appliesToPm to set
     */
    public void setAppliesToPm(String appliesToPm) {
        this.appliesToPm = appliesToPm;
    }

    /**
     * @return the reasonModified
     */
    public String getReasonModified() {
        return reasonModified;
    }

    /**
     * @param reasonModified the reasonModified to set
     */
    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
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
     * @return the owningContract
     */
    public String getOwningContract() {
        return owningContract;
    }

    /**
     * @param owningContract the owningContract to set
     */
    public void setOwningContract(String owningContract) {
        this.owningContract = owningContract;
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
     * @return the category
     */
    public String getCategory() {
        return category;
    }

    /**
     * @param category the category to set
     */
    public void setCategory(String category) {
        this.category = category;
    }

    /**
     * @return the calUses
     */
    public Long getCalUses() {
        return calUses;
    }

    /**
     * @param calUses the calUses to set
     */
    public void setCalUses(Long calUses) {
        this.calUses = calUses;
    }

    /**
     * @return the calIntOrExt
     */
    public String getCalIntOrExt() {
        return calIntOrExt;
    }

    /**
     * @param calIntOrExt the calIntOrExt to set
     */
    public void setCalIntOrExt(String calIntOrExt) {
        this.calIntOrExt = calIntOrExt;
    }

    /**
     * @return the recalcCalStatusDate
     */
    public Date getRecalcCalStatusDate() {
        return recalcCalStatusDate;
    }

    /**
     * @param recalcCalStatusDate the recalcCalStatusDate to set
     */
    public void setRecalcCalStatusDate(Date recalcCalStatusDate) {
        this.recalcCalStatusDate = recalcCalStatusDate;
    }

    /**
     * @return the lastCalBy
     */
    public String getLastCalBy() {
        return lastCalBy;
    }

    /**
     * @param lastCalBy the lastCalBy to set
     */
    public void setLastCalBy(String lastCalBy) {
        this.lastCalBy = lastCalBy;
    }

    /**
     * @return the fixedAssetNumber
     */
    public String getFixedAssetNumber() {
        return fixedAssetNumber;
    }

    /**
     * @param fixedAssetNumber the fixedAssetNumber to set
     */
    public void setFixedAssetNumber(String fixedAssetNumber) {
        this.fixedAssetNumber = fixedAssetNumber;
    }

    /**
     * @return the calStatus
     */
    public String getCalStatus() {
        return calStatus;
    }

    /**
     * @param calStatus the calStatus to set
     */
    public void setCalStatus(String calStatus) {
        this.calStatus = calStatus;
    }

    /**
     * @return the useAsTstStation
     */
    public String getUseAsTstStation() {
        return useAsTstStation;
    }

    /**
     * @param useAsTstStation the useAsTstStation to set
     */
    public void setUseAsTstStation(String useAsTstStation) {
        this.useAsTstStation = useAsTstStation;
    }

    /**
     * @return the toolFamily
     */
    public String getToolFamily() {
        return toolFamily;
    }

    /**
     * @param toolFamily the toolFamily to set
     */
    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    /**
     * @return the skillLevel
     */
    public String getSkillLevel() {
        return skillLevel;
    }

    /**
     * @param skillLevel the skillLevel to set
     */
    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    /**
     * @return the statusCodeDate
     */
    public Date getStatusCodeDate() {
        return statusCodeDate;
    }

    /**
     * @param statusCodeDate the statusCodeDate to set
     */
    public void setStatusCodeDate(Date statusCodeDate) {
        this.statusCodeDate = statusCodeDate;
    }

    /**
     * @return the lastCalDate
     */
    public Date getLastCalDate() {
        return lastCalDate;
    }

    /**
     * @param lastCalDate the lastCalDate to set
     */
    public void setLastCalDate(Date lastCalDate) {
        this.lastCalDate = lastCalDate;
    }

    /**
     * @return the partRevision
     */
    public String getPartRevision() {
        return partRevision;
    }

    /**
     * @param partRevision the partRevision to set
     */
    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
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

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }

    public long getGtStdUsedPk() { return gtStdUsedPk; }

    public void setGtStdUsedPk(long gtStdUsedPk) { this.gtStdUsedPk = gtStdUsedPk; }
}
