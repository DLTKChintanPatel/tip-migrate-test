// LINT_TAG 9DB452AD23E6BB09FBF2B5355DB0C8831E5745BBC5A4045324A1065AFA1C2253
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcSQMListDTO {

    private String siteCode;
    private String ncNumber;
    private String ncType;
    private String ncStatus;
    private String ncPartNumber;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date ncDateCreated;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date ncDateClosed;
    private String ncSummary;
    private String ncPo;
    private Long ncLn;
    private long ncsn;
    private Long ncTypeRev;
    private Boolean isNcViewOnly;
    private String ncWhoResp;
    private Long releaseNum;
    private String ncSupplier;
    private BigDecimal ncLotQty;
    private BigDecimal ncQtyNc;
    private String ncInspector;
    private String ncPnRev;
    private String ncBuyer;
    private String ncRecNum;
    private String workOrder;
    private String ncCommodity;
    private String ncFactoryCode;
    private String ncLocation;
    private String ncContract;
    private String ncProject;
    private String ncPriority;
    private String ncProgramcode;
    private String ncRev;
    private String planner;
    private String manufacturer;
    private String lastEscLoginid;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)     
    private Date nextEscDate;
    private String customerNumber;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)     
    private Date ncDateCca;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date ncDatePre;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date ncDateDis;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)     
    private Date ncDateAppr;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)     
    private Date dueDate;
    private String ncDocumentPriority;
    private String customerNcnumber;
    private String partDescription;
    private String assignedToName;
    private String authorName;
    private String supplierName;
    private String customerName;
    private String partOnHold;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCheckedIn;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCheckedOut;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateReleased;
    private String checkedInBy;
    private String checkedOutBy;
    private String releasedBy;
    private String checkedStatus;
    private Boolean physicalAccountability;
    private Long delayMin;
    private String allowPortalViewWoCause;
    private List<CustomDataDTO> additionalFields;
    private BigDecimal ncPnCost;
    private BigDecimal partExtendedCost;
    private String workCenter;
    private String ncFailChain;
    private Long ncFailChainLvl;
    private String splitFromNc;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String workCenterDesc;
    private String businessUnit;
    private String proprietary;
    private String countryCode;
    private String binLocationCode;
    private String lotNumber;
    private String productGroup;
    private String productSubgroup;
    private String owner;
    private BigDecimal ncQtyInsp;
    private String srCauseCodeUsedFromTab;
    private String typeSrRate;
    private String ncProjectDesc;
    private String ncModelNumber;
    private String ncEndItemSn;

    private String ncHold;
    private String lockedBy;
    private String appliesToMassProcess;
    private String appliesToMassReverse;
    private String assetNumber;
    private String compositeKey;

    public String getNcEndItemSn() { return ncEndItemSn; }

    public void setNcEndItemSn(String ncEndItemSn) { this.ncEndItemSn = ncEndItemSn; }

    public String getNcModelNumber() { return ncModelNumber; }

    public void setNcModelNumber(String ncModelNumber) { this.ncModelNumber = ncModelNumber; }

    public BigDecimal getNcQtyInsp() {
        return ncQtyInsp;
    }

    public void setNcQtyInsp(BigDecimal ncQtyInsp) {
        this.ncQtyInsp = ncQtyInsp;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public void setNcFailChain(String ncFailChain) {
        this.ncFailChain = ncFailChain;
    }

    public void setNcFailChainLvl(Long ncFailChainLvl) {
        this.ncFailChainLvl = ncFailChainLvl;
    }

    public String getNcFailChain() {
        return ncFailChain;
    }

    public Long getNcFailChainLvl() {
        return ncFailChainLvl;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcPartNumber() {
        return ncPartNumber;
    }

    public void setNcPartNumber(String ncPartNumber) {
        this.ncPartNumber = ncPartNumber;
    }

    public Date getNcDateCreated() {
        return ncDateCreated;
    }

    public void setNcDateCreated(Date ncDateCreated) {
        this.ncDateCreated = ncDateCreated;
    }

    public Date getNcDateClosed() {
        return ncDateClosed;
    }

    public void setNcDateClosed(Date ncDateClosed) {
        this.ncDateClosed = ncDateClosed;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public Long getNcLn() {
        return ncLn;
    }

    public void setNcLn(Long ncLn) {
        this.ncLn = ncLn;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public Boolean getIsNcViewOnly() {
        return getNcViewOnly();
    }

    public void setIsNcViewOnly(Boolean isNcViewOnly) {
        this.setNcViewOnly(isNcViewOnly);
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }
    
    public Date getDateCheckedIn() {
        return dateCheckedIn;
    }

    public void setDateCheckedIn(Date dateCheckedIn) {
        this.dateCheckedIn = dateCheckedIn;
    }

    public Date getDateCheckedOut() {
        return dateCheckedOut;
    }

    public void setDateCheckedOut(Date dateCheckedOut) {
        this.dateCheckedOut = dateCheckedOut;
    }

    public Date getDateReleased() {
        return dateReleased;
    }

    public void setDateReleased(Date dateReleased) {
        this.dateReleased = dateReleased;
    }

    public String getCheckedInBy() {
        return checkedInBy;
    }

    public void setCheckedInBy(String checkedInBy) {
        this.checkedInBy = checkedInBy;
    }

    public String getCheckedOutBy() {
        return checkedOutBy;
    }

    public void setCheckedOutBy(String checkedOutBy) {
        this.checkedOutBy = checkedOutBy;
    }

    public String getReleasedBy() {
        return releasedBy;
    }

    public void setReleasedBy(String releasedBy) {
        this.releasedBy = releasedBy;
    }

    public String getCheckedStatus() {
        return checkedStatus;
    }

    public void setCheckedStatus(String checkedStatus) {
        this.checkedStatus = checkedStatus;
    }    

    public Boolean getPhysicalAccountability() {
        return physicalAccountability;
    }

    public void setPhysicalAccountability(Boolean physicalAccountability) {
        this.physicalAccountability = physicalAccountability;
    }
    public BigDecimal getNcLotQty() {
        return ncLotQty;
    }

    public void setNcLotQty(BigDecimal ncLotQty) {
        this.ncLotQty = ncLotQty;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public String getNcPnRev() {
        return ncPnRev;
    }

    public void setNcPnRev(String ncPnRev) {
        this.ncPnRev = ncPnRev;
    }

    public String getNcBuyer() {
        return ncBuyer;
    }

    public void setNcBuyer(String ncBuyer) {
        this.ncBuyer = ncBuyer;
    }

    public String getNcRecNum() {
        return ncRecNum;
    }

    public void setNcRecNum(String ncRecNum) {
        this.ncRecNum = ncRecNum;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getNcCommodity() {
        return ncCommodity;
    }

    public void setNcCommodity(String ncCommodity) {
        this.ncCommodity = ncCommodity;
    }

    public String getNcFactoryCode() {
        return ncFactoryCode;
    }

    public void setNcFactoryCode(String ncFactoryCode) {
        this.ncFactoryCode = ncFactoryCode;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getNcContract() {
        return ncContract;
    }

    public void setNcContract(String ncContract) {
        this.ncContract = ncContract;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
    }

    public String getNcPriority() {
        return ncPriority;
    }

    public void setNcPriority(String ncPriority) {
        this.ncPriority = ncPriority;
    }

    public String getNcProgramcode() {
        return ncProgramcode;
    }

    public void setNcProgramcode(String ncProgramcode) {
        this.ncProgramcode = ncProgramcode;
    }

    public String getNcRev() {
        return ncRev;
    }

    public void setNcRev(String ncRev) {
        this.ncRev = ncRev;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public Date getNcDateCca() {
        return ncDateCca;
    }

    public void setNcDateCca(Date ncDateCca) {
        this.ncDateCca = ncDateCca;
    }

    public Date getNcDatePre() {
        return ncDatePre;
    }

    public void setNcDatePre(Date ncDatePre) {
        this.ncDatePre = ncDatePre;
    }

    public Date getNcDateAppr() {
        return ncDateAppr;
    }

    public void setNcDateAppr(Date ncDateAppr) {
        this.ncDateAppr = ncDateAppr;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getNcDocumentPriority() {
        return ncDocumentPriority;
    }

    public void setNcDocumentPriority(String ncDocumentPriority) {
        this.ncDocumentPriority = ncDocumentPriority;
    }

    public String getCustomerNcnumber() {
        return customerNcnumber;
    }

    public void setCustomerNcnumber(String customerNcnumber) {
        this.customerNcnumber = customerNcnumber;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getAssignedToName() {
        return assignedToName;
    }

    public void setAssignedToName(String assignedToName) {
        this.assignedToName = assignedToName;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getPartOnHold() {
        return partOnHold;
    }

    public void setPartOnHold(String partOnHold) {
        this.partOnHold = partOnHold;
    }

    public Long getDelayMin() {
        return delayMin;
    }

    public void setDelayMin(Long delayMin) {
        this.delayMin = delayMin;
    }

    public String getAllowPortalViewWoCause() {
        return allowPortalViewWoCause;
    }

    public void setAllowPortalViewWoCause(String allowPortalViewWoCause) {
        this.allowPortalViewWoCause = allowPortalViewWoCause;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public BigDecimal getNcPnCost() {
        return ncPnCost;
    }

    public void setNcPnCost(BigDecimal ncPnCost) {
        this.ncPnCost = ncPnCost;
    }

    public BigDecimal getPartExtendedCost() {
        return partExtendedCost;
    }

    public void setPartExtendedCost(BigDecimal partExtendedCost) {
        this.partExtendedCost = partExtendedCost;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getSplitFromNc() {
        return splitFromNc;
    }

    public void setSplitFromNc(String splitFromNc) {
        this.splitFromNc = splitFromNc;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
    public String getWorkCenterDesc() {
        return workCenterDesc;
    }

    public void setWorkCenterDesc(String workCenterDesc) {
        this.workCenterDesc = workCenterDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public Boolean getNcViewOnly() {
        return isNcViewOnly;
    }

    public void setNcViewOnly(Boolean ncViewOnly) {
        isNcViewOnly = ncViewOnly;
    }

    public Date getNcDateDis() {
        return ncDateDis;
    }

    public void setNcDateDis(Date ncDateDis) {
        this.ncDateDis = ncDateDis;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public String getSrCauseCodeUsedFromTab() {
        return srCauseCodeUsedFromTab;
    }

    public void setSrCauseCodeUsedFromTab(String srCauseCodeUsedFromTab) {
        this.srCauseCodeUsedFromTab = srCauseCodeUsedFromTab;
    }

    public String getTypeSrRate() {
        return typeSrRate;
    }

    public void setTypeSrRate(String typeSrRate) {
        this.typeSrRate = typeSrRate;
    }

    public String getNcProjectDesc() {
        return ncProjectDesc;
    }

    public void setNcProjectDesc(String ncProjectDesc) {
        this.ncProjectDesc = ncProjectDesc;
    }

    public String getNcHold() {
        return ncHold;
    }

    public void setNcHold(String ncHold) {
        this.ncHold = ncHold;
    }

    public String getLockedBy() {
        return lockedBy;
    }

    public void setLockedBy(String lockedBy) {
        this.lockedBy = lockedBy;
    }

    public String getAppliesToMassProcess() {
        return appliesToMassProcess;
    }

    public void setAppliesToMassProcess(String appliesToMassProcess) {
        this.appliesToMassProcess = appliesToMassProcess;
    }

    public String getAppliesToMassReverse() {
        return appliesToMassReverse;
    }

    public void setAppliesToMassReverse(String appliesToMassReverse) { this.appliesToMassReverse = appliesToMassReverse; }
    public String getAssetNumber() { return assetNumber; }

    public void setAssetNumber(String assetNumber) { this.assetNumber = assetNumber; }

    public String getCompositeKey() {
        return compositeKey;
    }

    public void setCompositeKey(String compositeKey) {
        this.compositeKey = compositeKey;
    }
}
