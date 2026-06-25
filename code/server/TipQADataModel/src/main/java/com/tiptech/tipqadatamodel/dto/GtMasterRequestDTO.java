// LINT_TAG 88AE07291ED7B521499A3CFC8A30CB3AB0487A3862206D16F36B793FA6577BB0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.Set;

/**
 *
 * @author SriHarsha
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class GtMasterRequestDTO extends BaseRequestDTO {

    private String toolNum;
    private String stockRoom;
    private String gtype;
    private String category;
    private String certificateNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lastActivityDate;
    private String gaugeIdentity;
    private String location;
    private String toolNumDesc;
    private String manufacturer;
    private String manufacturerSn;
    private Long frequency;
    private String frequencyType;
    private String associatedTo;
    private String commRefNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lastCalDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date calDueDate;
    private Long totalNumUses;
    private Long calUses;
    private String calIntOrExt;
    private Long gtMasterMtsn;
    private String calStandard;
    private String gtStatusCode;
    private String statusCodeLogin;
    private String cmsNumber;
    private String locationCmnts;
    private String environmentNum;
    private BigDecimal toolNumCost;
    private String lastCalBy;
    private String delinqNoticeSent;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date statusCodeDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date delinqNoticeDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date purchaseDate;
    private String modelNum;
    private String rangeNum;
    private String accuracy;
    private String subdivided;
    private String wearTolerrance;
    private String partNumber;
    private String partRevision;
    private String fixedAssetNumber;
    private String poNumber;
    private Long lineNumber;
    private Long catalogMtsn;
    private String deptNumber;
    private String calStatus;
    private String useAsTstStation;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private Long toolNumRev;
    @JsonProperty("RStatus")
    private String RStatus;
    private Long origFrequency;
    private String useAsFreqAdj;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date freqChangeDate;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date escCalibDate;
    private String escCalibLoginid;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date escTransDate;
    private String escTransLoginid;
    private long attachmentGrp;
    private String businessUnit;
    private String fedSupplyCode;
    private String fedSupplyClass;
    private String owningContract;
    private String contractAuthDoc;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date contractAuthDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date contractPostDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invDate;
    private String invRefDoc;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invRefDocDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invPostDate;
    private String toolClass;
    private String unitOfMeasure;
    private Long toolQuantity;
    private String testStationNum;
    private String isTextRevised;
    private String owningOrganization;
    private String weight;
    private String owningDepartment;
    private String firmwareRevision;
    private String natoStockroomNumber;
    private String loantype;
    private String toolLimitationCode;
    private Long toolLimitationMtsn;
    private long toolLimitationAttachGrp;
    private String lastPmBy;
    private Long calGtsn;
    private Long pmGtsn;
    private String pmStatus;
    private String locationCode;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateService;
    private String VNumber;
    private BigDecimal cost;
    private BigDecimal extendedCost;
    private String toolFamily;
    private String industrialSecClass;
    private String custodian;
    private BigDecimal calibrationCost;
    private String invLastAccounted;
    private String technician;
    private String transOutDisplayMessage;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dueDate;
    private String skillLevel;
    private String recalcCalDue;
    private String siteCode;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date recalcCalStatusDate;
    private String passFail;
    private String nationalStockroomNumber;
    private String otherStockroomNumber;
    private String storedUid;
    private String rawUid;
    private String concatenatedUid;
    private String uidConfirmed;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateConfirmed;
    private String whoConfirmed;
    private String toolCriticalityCode;
    private Long priority;
    private boolean isNew;
    private boolean isDeleting;
    private boolean isReactivating;
    private boolean userAcceptedAllWarnings;
    private boolean isCommentUpdated;
    private boolean isCatalogUpdated;
    private boolean isToolLimitationCommentUpdated;
    private boolean isAttachmentUpdated;
    private boolean isToolLimitationAttachmentUpdated;
    private String commentText;
    private String catalogText;
    private String toolLimitationComments;
    private String storageType;
    private String setAllocMatCureOnOpComp;
    private String initMachHandlExpInSfe;
    private String warehouse;


    //is call from Interface - Agent variable
    private boolean fromInterface = false;
    private Date hostLastImportDate;
    private String hostMrpType;
    private String hostOrganization;

    //For copy wizard
    private String fromCopyWizard;
    private String sourceToolNum;
    private String useAssetStockLocRel;

    @JsonIgnore
    private Set<String> presentFields;

    public Set<String> getPresentFields() {
        return presentFields;
    }

    public void setPresentFields(Set<String> presentFields) {
        this.presentFields = presentFields;
    }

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
     * @return the certificateNum
     */
    public String getCertificateNum() {
        return certificateNum;
    }

    /**
     * @param certificateNum the certificateNum to set
     */
    public void setCertificateNum(String certificateNum) {
        this.certificateNum = certificateNum;
    }

    /**
     * @return the lastActivityDate
     */
    public Date getLastActivityDate() {
        return lastActivityDate;
    }

    /**
     * @param lastActivityDate the lastActivityDate to set
     */
    public void setLastActivityDate(Date lastActivityDate) {
        this.lastActivityDate = lastActivityDate;
    }

    /**
     * @return the gaugeIdentity
     */
    public String getGaugeIdentity() {
        return gaugeIdentity;
    }

    /**
     * @param gaugeIdentity the gaugeIdentity to set
     */
    public void setGaugeIdentity(String gaugeIdentity) {
        this.gaugeIdentity = gaugeIdentity;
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
     * @return the manufacturer
     */
    public String getManufacturer() {
        return manufacturer;
    }

    /**
     * @param manufacturer the manufacturer to set
     */
    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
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
     * @return the frequency
     */
    public Long getFrequency() {
        return frequency;
    }

    /**
     * @param frequency the frequency to set
     */
    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    /**
     * @return the frequencyType
     */
    public String getFrequencyType() {
        return frequencyType;
    }

    /**
     * @param frequencyType the frequencyType to set
     */
    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    /**
     * @return the associatedTo
     */
    public String getAssociatedTo() {
        return associatedTo;
    }

    /**
     * @param associatedTo the associatedTo to set
     */
    public void setAssociatedTo(String associatedTo) {
        this.associatedTo = associatedTo;
    }

    /**
     * @return the commRefNum
     */
    public String getCommRefNum() {
        return commRefNum;
    }

    /**
     * @param commRefNum the commRefNum to set
     */
    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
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
     * @return the totalNumUses
     */
    public Long getTotalNumUses() {
        return totalNumUses;
    }

    /**
     * @param totalNumUses the totalNumUses to set
     */
    public void setTotalNumUses(Long totalNumUses) {
        this.totalNumUses = totalNumUses;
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
     * @return the gtMasterMtsn
     */
    public Long getGtMasterMtsn() {
        return gtMasterMtsn;
    }

    /**
     * @param gtMasterMtsn the gtMasterMtsn to set
     */
    public void setGtMasterMtsn(Long gtMasterMtsn) {
        this.gtMasterMtsn = gtMasterMtsn;
    }

    /**
     * @return the calStandard
     */
    public String getCalStandard() {
        return calStandard;
    }

    /**
     * @param calStandard the calStandard to set
     */
    public void setCalStandard(String calStandard) {
        this.calStandard = calStandard;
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
     * @return the statusCodeLogin
     */
    public String getStatusCodeLogin() {
        return statusCodeLogin;
    }

    /**
     * @param statusCodeLogin the statusCodeLogin to set
     */
    public void setStatusCodeLogin(String statusCodeLogin) {
        this.statusCodeLogin = statusCodeLogin;
    }

    /**
     * @return the cmsNumber
     */
    public String getCmsNumber() {
        return cmsNumber;
    }

    /**
     * @param cmsNumber the cmsNumber to set
     */
    public void setCmsNumber(String cmsNumber) {
        this.cmsNumber = cmsNumber;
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
     * @return the environmentNum
     */
    public String getEnvironmentNum() {
        return environmentNum;
    }

    /**
     * @param environmentNum the environmentNum to set
     */
    public void setEnvironmentNum(String environmentNum) {
        this.environmentNum = environmentNum;
    }

    /**
     * @return the toolNumCost
     */
    public BigDecimal getToolNumCost() {
        return toolNumCost;
    }

    /**
     * @param toolNumCost the toolNumCost to set
     */
    public void setToolNumCost(BigDecimal toolNumCost) {
        this.toolNumCost = toolNumCost;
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
     * @return the delinqNoticeSent
     */
    public String getDelinqNoticeSent() {
        return delinqNoticeSent;
    }

    /**
     * @param delinqNoticeSent the delinqNoticeSent to set
     */
    public void setDelinqNoticeSent(String delinqNoticeSent) {
        this.delinqNoticeSent = delinqNoticeSent;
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
     * @return the delinqNoticeDate
     */
    public Date getDelinqNoticeDate() {
        return delinqNoticeDate;
    }

    /**
     * @param delinqNoticeDate the delinqNoticeDate to set
     */
    public void setDelinqNoticeDate(Date delinqNoticeDate) {
        this.delinqNoticeDate = delinqNoticeDate;
    }

    /**
     * @return the purchaseDate
     */
    public Date getPurchaseDate() {
        return purchaseDate;
    }

    /**
     * @param purchaseDate the purchaseDate to set
     */
    public void setPurchaseDate(Date purchaseDate) {
        this.purchaseDate = purchaseDate;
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
     * @return the accuracy
     */
    public String getAccuracy() {
        return accuracy;
    }

    /**
     * @param accuracy the accuracy to set
     */
    public void setAccuracy(String accuracy) {
        this.accuracy = accuracy;
    }

    /**
     * @return the subdivided
     */
    public String getSubdivided() {
        return subdivided;
    }

    /**
     * @param subdivided the subdivided to set
     */
    public void setSubdivided(String subdivided) {
        this.subdivided = subdivided;
    }

    /**
     * @return the wearTolerrance
     */
    public String getWearTolerrance() {
        return wearTolerrance;
    }

    /**
     * @param wearTolerrance the wearTolerrance to set
     */
    public void setWearTolerrance(String wearTolerrance) {
        this.wearTolerrance = wearTolerrance;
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
     * @return the poNumber
     */
    public String getPoNumber() {
        return poNumber;
    }

    /**
     * @param poNumber the poNumber to set
     */
    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    /**
     * @return the lineNumber
     */
    public Long getLineNumber() {
        return lineNumber;
    }

    /**
     * @param lineNumber the lineNumber to set
     */
    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    /**
     * @return the catalogMtsn
     */
    public Long getCatalogMtsn() {
        return catalogMtsn;
    }

    /**
     * @param catalogMtsn the catalogMtsn to set
     */
    public void setCatalogMtsn(Long catalogMtsn) {
        this.catalogMtsn = catalogMtsn;
    }

    /**
     * @return the deptNumber
     */
    public String getDeptNumber() {
        return deptNumber;
    }

    /**
     * @param deptNumber the deptNumber to set
     */
    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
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
     * @return the dateModified
     */
    public Date getDateModified() {
        return dateModified;
    }

    /**
     * @param dateModified the dateModified to set
     */
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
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
     * @return the toolNumRev
     */
    public Long getToolNumRev() {
        return toolNumRev;
    }

    /**
     * @param toolNumRev the toolNumRev to set
     */
    public void setToolNumRev(Long toolNumRev) {
        this.toolNumRev = toolNumRev;
    }

    /**
     * @return the RStatus
     */
    public String getRStatus() {
        return RStatus;
    }

    /**
     * @param RStatus the RStatus to set
     */
    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    /**
     * @return the origFrequency
     */
    public Long getOrigFrequency() {
        return origFrequency;
    }

    /**
     * @param origFrequency the origFrequency to set
     */
    public void setOrigFrequency(Long origFrequency) {
        this.origFrequency = origFrequency;
    }

    /**
     * @return the useAsFreqAdj
     */
    public String getUseAsFreqAdj() {
        return useAsFreqAdj;
    }

    /**
     * @param useAsFreqAdj the useAsFreqAdj to set
     */
    public void setUseAsFreqAdj(String useAsFreqAdj) {
        this.useAsFreqAdj = useAsFreqAdj;
    }

    /**
     * @return the freqChangeDate
     */
    public Date getFreqChangeDate() {
        return freqChangeDate;
    }

    /**
     * @param freqChangeDate the freqChangeDate to set
     */
    public void setFreqChangeDate(Date freqChangeDate) {
        this.freqChangeDate = freqChangeDate;
    }

    /**
     * @return the escCalibDate
     */
    public Date getEscCalibDate() {
        return escCalibDate;
    }

    /**
     * @param escCalibDate the escCalibDate to set
     */
    public void setEscCalibDate(Date escCalibDate) {
        this.escCalibDate = escCalibDate;
    }

    /**
     * @return the escCalibLoginid
     */
    public String getEscCalibLoginid() {
        return escCalibLoginid;
    }

    /**
     * @param escCalibLoginid the escCalibLoginid to set
     */
    public void setEscCalibLoginid(String escCalibLoginid) {
        this.escCalibLoginid = escCalibLoginid;
    }

    /**
     * @return the escTransDate
     */
    public Date getEscTransDate() {
        return escTransDate;
    }

    /**
     * @param escTransDate the escTransDate to set
     */
    public void setEscTransDate(Date escTransDate) {
        this.escTransDate = escTransDate;
    }

    /**
     * @return the escTransLoginid
     */
    public String getEscTransLoginid() {
        return escTransLoginid;
    }

    /**
     * @param escTransLoginid the escTransLoginid to set
     */
    public void setEscTransLoginid(String escTransLoginid) {
        this.escTransLoginid = escTransLoginid;
    }

    /**
     * @return the attachmentGrp
     */
    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    /**
     * @param attachmentGrp the attachmentGrp to set
     */
    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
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
     * @return the fedSupplyCode
     */
    public String getFedSupplyCode() {
        return fedSupplyCode;
    }

    /**
     * @param fedSupplyCode the fedSupplyCode to set
     */
    public void setFedSupplyCode(String fedSupplyCode) {
        this.fedSupplyCode = fedSupplyCode;
    }

    /**
     * @return the fedSupplyClass
     */
    public String getFedSupplyClass() {
        return fedSupplyClass;
    }

    /**
     * @param fedSupplyClass the fedSupplyClass to set
     */
    public void setFedSupplyClass(String fedSupplyClass) {
        this.fedSupplyClass = fedSupplyClass;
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
     * @return the contractAuthDoc
     */
    public String getContractAuthDoc() {
        return contractAuthDoc;
    }

    /**
     * @param contractAuthDoc the contractAuthDoc to set
     */
    public void setContractAuthDoc(String contractAuthDoc) {
        this.contractAuthDoc = contractAuthDoc;
    }

    /**
     * @return the contractAuthDate
     */
    public Date getContractAuthDate() {
        return contractAuthDate;
    }

    /**
     * @param contractAuthDate the contractAuthDate to set
     */
    public void setContractAuthDate(Date contractAuthDate) {
        this.contractAuthDate = contractAuthDate;
    }

    /**
     * @return the contractPostDate
     */
    public Date getContractPostDate() {
        return contractPostDate;
    }

    /**
     * @param contractPostDate the contractPostDate to set
     */
    public void setContractPostDate(Date contractPostDate) {
        this.contractPostDate = contractPostDate;
    }

    /**
     * @return the invDate
     */
    public Date getInvDate() {
        return invDate;
    }

    /**
     * @param invDate the invDate to set
     */
    public void setInvDate(Date invDate) {
        this.invDate = invDate;
    }

    /**
     * @return the invRefDoc
     */
    public String getInvRefDoc() {
        return invRefDoc;
    }

    /**
     * @param invRefDoc the invRefDoc to set
     */
    public void setInvRefDoc(String invRefDoc) {
        this.invRefDoc = invRefDoc;
    }

    /**
     * @return the invRefDocDate
     */
    public Date getInvRefDocDate() {
        return invRefDocDate;
    }

    /**
     * @param invRefDocDate the invRefDocDate to set
     */
    public void setInvRefDocDate(Date invRefDocDate) {
        this.invRefDocDate = invRefDocDate;
    }

    /**
     * @return the invPostDate
     */
    public Date getInvPostDate() {
        return invPostDate;
    }

    /**
     * @param invPostDate the invPostDate to set
     */
    public void setInvPostDate(Date invPostDate) {
        this.invPostDate = invPostDate;
    }

    /**
     * @return the toolClass
     */
    public String getToolClass() {
        return toolClass;
    }

    /**
     * @param toolClass the toolClass to set
     */
    public void setToolClass(String toolClass) {
        this.toolClass = toolClass;
    }

    /**
     * @return the unitOfMeasure
     */
    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    /**
     * @param unitOfMeasure the unitOfMeasure to set
     */
    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    /**
     * @return the toolQuantity
     */
    public Long getToolQuantity() {
        return toolQuantity;
    }

    /**
     * @param toolQuantity the toolQuantity to set
     */
    public void setToolQuantity(Long toolQuantity) {
        this.toolQuantity = toolQuantity;
    }

    /**
     * @return the testStationNum
     */
    public String getTestStationNum() {
        return testStationNum;
    }

    /**
     * @param testStationNum the testStationNum to set
     */
    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }

    /**
     * @return the isTextRevised
     */
    public String getIsTextRevised() {
        return isTextRevised;
    }

    /**
     * @param isTextRevised the isTextRevised to set
     */
    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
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
     * @return the weight
     */
    public String getWeight() {
        return weight;
    }

    /**
     * @param weight the weight to set
     */
    public void setWeight(String weight) {
        this.weight = weight;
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
     * @return the firmwareRevision
     */
    public String getFirmwareRevision() {
        return firmwareRevision;
    }

    /**
     * @param firmwareRevision the firmwareRevision to set
     */
    public void setFirmwareRevision(String firmwareRevision) {
        this.firmwareRevision = firmwareRevision;
    }

    /**
     * @return the natoStockroomNumber
     */
    public String getNatoStockroomNumber() {
        return natoStockroomNumber;
    }

    /**
     * @param natoStockroomNumber the natoStockroomNumber to set
     */
    public void setNatoStockroomNumber(String natoStockroomNumber) {
        this.natoStockroomNumber = natoStockroomNumber;
    }

    /**
     * @return the loantype
     */
    public String getLoantype() {
        return loantype;
    }

    /**
     * @param loantype the loantype to set
     */
    public void setLoantype(String loantype) {
        this.loantype = loantype;
    }

    /**
     * @return the toolLimitationCode
     */
    public String getToolLimitationCode() {
        return toolLimitationCode;
    }

    /**
     * @param toolLimitationCode the toolLimitationCode to set
     */
    public void setToolLimitationCode(String toolLimitationCode) {
        this.toolLimitationCode = toolLimitationCode;
    }

    /**
     * @return the toolLimitationMtsn
     */
    public Long getToolLimitationMtsn() {
        return toolLimitationMtsn;
    }

    /**
     * @param toolLimitationMtsn the toolLimitationMtsn to set
     */
    public void setToolLimitationMtsn(Long toolLimitationMtsn) {
        this.toolLimitationMtsn = toolLimitationMtsn;
    }

    /**
     * @return the toolLimitationAttachGrp
     */
    public long getToolLimitationAttachGrp() {
        return toolLimitationAttachGrp;
    }

    /**
     * @param toolLimitationAttachGrp the toolLimitationAttachGrp to set
     */
    public void setToolLimitationAttachGrp(long toolLimitationAttachGrp) {
        this.toolLimitationAttachGrp = toolLimitationAttachGrp;
    }

    /**
     * @return the lastPmBy
     */
    public String getLastPmBy() {
        return lastPmBy;
    }

    /**
     * @param lastPmBy the lastPmBy to set
     */
    public void setLastPmBy(String lastPmBy) {
        this.lastPmBy = lastPmBy;
    }

    /**
     * @return the calGtsn
     */
    public Long getCalGtsn() {
        return calGtsn;
    }

    /**
     * @param calGtsn the calGtsn to set
     */
    public void setCalGtsn(Long calGtsn) {
        this.calGtsn = calGtsn;
    }

    /**
     * @return the pmGtsn
     */
    public Long getPmGtsn() {
        return pmGtsn;
    }

    /**
     * @param pmGtsn the pmGtsn to set
     */
    public void setPmGtsn(Long pmGtsn) {
        this.pmGtsn = pmGtsn;
    }

    /**
     * @return the pmStatus
     */
    public String getPmStatus() {
        return pmStatus;
    }

    /**
     * @param pmStatus the pmStatus to set
     */
    public void setPmStatus(String pmStatus) {
        this.pmStatus = pmStatus;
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
     * @return the dateService
     */
    public Date getDateService() {
        return dateService;
    }

    /**
     * @param dateService the dateService to set
     */
    public void setDateService(Date dateService) {
        this.dateService = dateService;
    }

    /**
     * @return the VNumber
     */
    public String getVNumber() {
        return VNumber;
    }

    /**
     * @param VNumber the VNumber to set
     */
    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    /**
     * @return the cost
     */
    public BigDecimal getCost() {
        return cost;
    }

    /**
     * @param cost the cost to set
     */
    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    /**
     * @return the extendedCost
     */
    public BigDecimal getExtendedCost() {
        return extendedCost;
    }

    /**
     * @param extendedCost the extendedCost to set
     */
    public void setExtendedCost(BigDecimal extendedCost) {
        this.extendedCost = extendedCost;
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
     * @return the industrialSecClass
     */
    public String getIndustrialSecClass() {
        return industrialSecClass;
    }

    /**
     * @param industrialSecClass the industrialSecClass to set
     */
    public void setIndustrialSecClass(String industrialSecClass) {
        this.industrialSecClass = industrialSecClass;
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
     * @return the calibrationCost
     */
    public BigDecimal getCalibrationCost() {
        return calibrationCost;
    }

    /**
     * @param calibrationCost the calibrationCost to set
     */
    public void setCalibrationCost(BigDecimal calibrationCost) {
        this.calibrationCost = calibrationCost;
    }

    /**
     * @return the invLastAccounted
     */
    public String getInvLastAccounted() {
        return invLastAccounted;
    }

    /**
     * @param invLastAccounted the invLastAccounted to set
     */
    public void setInvLastAccounted(String invLastAccounted) {
        this.invLastAccounted = invLastAccounted;
    }

    /**
     * @return the technician
     */
    public String getTechnician() {
        return technician;
    }

    /**
     * @param technician the technician to set
     */
    public void setTechnician(String technician) {
        this.technician = technician;
    }

    /**
     * @return the transOutDisplayMessage
     */
    public String getTransOutDisplayMessage() {
        return transOutDisplayMessage;
    }

    /**
     * @param transOutDisplayMessage the transOutDisplayMessage to set
     */
    public void setTransOutDisplayMessage(String transOutDisplayMessage) {
        this.transOutDisplayMessage = transOutDisplayMessage;
    }

    /**
     * @return the dueDate
     */
    public Date getDueDate() {
        return dueDate;
    }

    /**
     * @param dueDate the dueDate to set
     */
    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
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
     * @return the recalcCalDue
     */
    public String getRecalcCalDue() {
        return recalcCalDue;
    }

    /**
     * @param recalcCalDue the recalcCalDue to set
     */
    public void setRecalcCalDue(String recalcCalDue) {
        this.recalcCalDue = recalcCalDue;
    }

    /**
     * @return the siteCode
     */
    public String getSiteCode() {
        return siteCode;
    }

    /**
     * @param siteCode the siteCode to set
     */
    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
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
     * @return the passFail
     */
    public String getPassFail() {
        return passFail;
    }

    /**
     * @param passFail the passFail to set
     */
    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

    /**
     * @return the nationalStockroomNumber
     */
    public String getNationalStockroomNumber() {
        return nationalStockroomNumber;
    }

    /**
     * @param nationalStockroomNumber the nationalStockroomNumber to set
     */
    public void setNationalStockroomNumber(String nationalStockroomNumber) {
        this.nationalStockroomNumber = nationalStockroomNumber;
    }

    /**
     * @return the otherStockroomNumber
     */
    public String getOtherStockroomNumber() {
        return otherStockroomNumber;
    }

    /**
     * @param otherStockroomNumber the otherStockroomNumber to set
     */
    public void setOtherStockroomNumber(String otherStockroomNumber) {
        this.otherStockroomNumber = otherStockroomNumber;
    }

    /**
     * @return the storedUid
     */
    public String getStoredUid() {
        return storedUid;
    }

    /**
     * @param storedUid the storedUid to set
     */
    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    /**
     * @return the rawUid
     */
    public String getRawUid() {
        return rawUid;
    }

    /**
     * @param rawUid the rawUid to set
     */
    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    /**
     * @return the concatenatedUid
     */
    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    /**
     * @param concatenatedUid the concatenatedUid to set
     */
    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    /**
     * @return the uidConfirmed
     */
    public String getUidConfirmed() {
        return uidConfirmed;
    }

    /**
     * @param uidConfirmed the uidConfirmed to set
     */
    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    /**
     * @return the dateConfirmed
     */
    public Date getDateConfirmed() {
        return dateConfirmed;
    }

    /**
     * @param dateConfirmed the dateConfirmed to set
     */
    public void setDateConfirmed(Date dateConfirmed) {
        this.dateConfirmed = dateConfirmed;
    }

    /**
     * @return the whoConfirmed
     */
    public String getWhoConfirmed() {
        return whoConfirmed;
    }

    /**
     * @param whoConfirmed the whoConfirmed to set
     */
    public void setWhoConfirmed(String whoConfirmed) {
        this.whoConfirmed = whoConfirmed;
    }

    /**
     * @return the toolCriticalityCode
     */
    public String getToolCriticalityCode() {
        return toolCriticalityCode;
    }

    /**
     * @param toolCriticalityCode the toolCriticalityCode to set
     */
    public void setToolCriticalityCode(String toolCriticalityCode) {
        this.toolCriticalityCode = toolCriticalityCode;
    }

    /**
     * @return the priority
     */
    public Long getPriority() {
        return priority;
    }

    /**
     * @param priority the priority to set
     */
    public void setPriority(Long priority) {
        this.priority = priority;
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

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public boolean isIsCommentUpdated() {
        return isCommentUpdated;
    }

    public void setIsCommentUpdated(boolean isCommentUpdated) {
        this.isCommentUpdated = isCommentUpdated;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public String getCatalogText() {
        return catalogText;
    }

    public void setCatalogText(String catalogText) {
        this.catalogText = catalogText;
    }

    public boolean isIsAttachmentUpdated() {
        return isAttachmentUpdated;
    }

    public void setIsAttachmentUpdated(boolean isAttachmentUpdated) {
        this.isAttachmentUpdated = isAttachmentUpdated;
    }

    public boolean isIsCatalogUpdated() {
        return isCatalogUpdated;
    }

    public void setIsCatalogUpdated(boolean isCatalogUpdated) {
        this.isCatalogUpdated = isCatalogUpdated;
    }

    public boolean isIsToolLimitationCommentUpdated() {
        return isToolLimitationCommentUpdated;
    }

    public void setIsToolLimitationCommentUpdated(boolean isToolLimitationCommentUpdated) {
        this.isToolLimitationCommentUpdated = isToolLimitationCommentUpdated;
    }

    public boolean isIsToolLimitationAttachmentUpdated() {
        return isToolLimitationAttachmentUpdated;
    }

    public void setIsToolLimitationAttachmentUpdated(boolean isToolLimitationAttachmentUpdated) {
        this.isToolLimitationAttachmentUpdated = isToolLimitationAttachmentUpdated;
    }

    public String getToolLimitationComments() {
        return toolLimitationComments;
    }

    public void setToolLimitationComments(String toolLimitationComments) {
        this.toolLimitationComments = toolLimitationComments;
    }

    public String getStorageType() {
        return storageType;
    }

    public void setStorageType(String storageType) {
        this.storageType = storageType;
    }


    public boolean isFromInterface() {
        return fromInterface;
    }

    public void setFromInterface(boolean fromInterface) {
        this.fromInterface = fromInterface;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getFromCopyWizard() {
        return fromCopyWizard;
    }

    public void setFromCopyWizard(String fromCopyWizard) {
        this.fromCopyWizard = fromCopyWizard;
    }

    public String getSourceToolNum() {
        return sourceToolNum;
    }

    public void setSourceToolNum(String sourceToolNum) {
        this.sourceToolNum = sourceToolNum;
    }

    public String getSetAllocMatCureOnOpComp() {
        return setAllocMatCureOnOpComp;
    }

    public void setSetAllocMatCureOnOpComp(String setAllocMatCureOnOpComp) {
        this.setAllocMatCureOnOpComp = setAllocMatCureOnOpComp;
    }

    public String getInitMachHandlExpInSfe() {
        return initMachHandlExpInSfe;
    }

    public void setInitMachHandlExpInSfe(String initMachHandlExpInSfe) {
        this.initMachHandlExpInSfe = initMachHandlExpInSfe;
    }

    public String getUseAssetStockLocRel() {
        return useAssetStockLocRel;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public void setUseAssetStockLocRel(String useAssetStockLocRel) {
        this.useAssetStockLocRel = useAssetStockLocRel;
    }
}
