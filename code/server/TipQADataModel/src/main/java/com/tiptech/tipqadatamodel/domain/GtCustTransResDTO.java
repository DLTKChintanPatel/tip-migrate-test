/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author CSD5595
 */
public class GtCustTransResDTO extends BaseDTO{
   

    private String toolNum;
     private String gtype;
     private String toolNumStatus;
     private String customerNumber;
     private String owningContract;
     private String contractAuthDoc;
     private Date contractAuthDate;
     private String shipperNumber;
     private Date shipperDate;
     private String shipperAuthDoc;
     private Date shipperAuthDate;
     private String shipperDd250;
     private String shipperDd1149;
     private String receivingDocument;
     private BigDecimal uidHdrsn;
     private String postUid;
     private String outEmployee;
     private String inEmployee;
     private Date outDate;
     private Date inDate;
     private Date dueDate;
     private Long custUseInMtsn;
     private Long custUseOutMtsn;
     private Long outQty;
     private String outLocation;
     private String inLocation;
     private String outStockRoom;
     private String inStockRoom;
     private String deptNum;
     private long custUseSn;
     private String issuedToLocation;
     private long custUseGroup;
     private String businessUnit;
     private String parentToolNum;
     private String programCode;
     private Date contractDate;
     private String sendProgramNotification;
     private String stockRoom;
     private String category;
     private String certificateNum;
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
     private Date lastCalDate;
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
     private Date statusCodeDate;
     private Date delinqNoticeDate;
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
     private Date dateModified;
     private String whoModified;
     private Long toolNumRev;
     private String RStatus;
     private Long origFrequency;
     private String useAsFreqAdj;
     private Date freqChangeDate;
     private Date escCalibDate;
     private String escCalibLoginid;
     private Date escTransDate;
     private String escTransLoginid;
     private long attachmentGrp;
     private String fedSupplyCode;
     private String fedSupplyClass;
     private Date contractPostDate;
     private Date invDate;
     private String invRefDoc;
     private Date invRefDocDate;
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
     private String skillLevel;
     private String recalcCalDue;
     private String siteCode;
     private Date recalcCalStatusDate;
     private String passFail;
     private String nationalStockroomNumber;
     private String otherStockroomNumber;
     private String storedUid;
     private String rawUid;
     private String concatenatedUid;
     private String uidConfirmed;
     private Date dateConfirmed;
     private String whoConfirmed;
     private String toolCriticalityCode;
     private Long priority;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getToolNumStatus() {
        return toolNumStatus;
    }

    public void setToolNumStatus(String toolNumStatus) {
        this.toolNumStatus = toolNumStatus;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getOwningContract() {
        return owningContract;
    }

    public void setOwningContract(String owningContract) {
        this.owningContract = owningContract;
    }

    public String getContractAuthDoc() {
        return contractAuthDoc;
    }

    public void setContractAuthDoc(String contractAuthDoc) {
        this.contractAuthDoc = contractAuthDoc;
    }

    public Date getContractAuthDate() {
        return contractAuthDate;
    }

    public void setContractAuthDate(Date contractAuthDate) {
        this.contractAuthDate = contractAuthDate;
    }

    public String getShipperNumber() {
        return shipperNumber;
    }

    public void setShipperNumber(String shipperNumber) {
        this.shipperNumber = shipperNumber;
    }

    public Date getShipperDate() {
        return shipperDate;
    }

    public void setShipperDate(Date shipperDate) {
        this.shipperDate = shipperDate;
    }

    public String getShipperAuthDoc() {
        return shipperAuthDoc;
    }

    public void setShipperAuthDoc(String shipperAuthDoc) {
        this.shipperAuthDoc = shipperAuthDoc;
    }

    public Date getShipperAuthDate() {
        return shipperAuthDate;
    }

    public void setShipperAuthDate(Date shipperAuthDate) {
        this.shipperAuthDate = shipperAuthDate;
    }

    public String getShipperDd250() {
        return shipperDd250;
    }

    public void setShipperDd250(String shipperDd250) {
        this.shipperDd250 = shipperDd250;
    }

    public String getShipperDd1149() {
        return shipperDd1149;
    }

    public void setShipperDd1149(String shipperDd1149) {
        this.shipperDd1149 = shipperDd1149;
    }

    public String getReceivingDocument() {
        return receivingDocument;
    }

    public void setReceivingDocument(String receivingDocument) {
        this.receivingDocument = receivingDocument;
    }

    public BigDecimal getUidHdrsn() {
        return uidHdrsn;
    }

    public void setUidHdrsn(BigDecimal uidHdrsn) {
        this.uidHdrsn = uidHdrsn;
    }

    public String getPostUid() {
        return postUid;
    }

    public void setPostUid(String postUid) {
        this.postUid = postUid;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public String getInEmployee() {
        return inEmployee;
    }

    public void setInEmployee(String inEmployee) {
        this.inEmployee = inEmployee;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public Date getInDate() {
        return inDate;
    }

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Long getCustUseInMtsn() {
        return custUseInMtsn;
    }

    public void setCustUseInMtsn(Long custUseInMtsn) {
        this.custUseInMtsn = custUseInMtsn;
    }

    public Long getCustUseOutMtsn() {
        return custUseOutMtsn;
    }

    public void setCustUseOutMtsn(Long custUseOutMtsn) {
        this.custUseOutMtsn = custUseOutMtsn;
    }

    public Long getOutQty() {
        return outQty;
    }

    public void setOutQty(Long outQty) {
        this.outQty = outQty;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public String getInLocation() {
        return inLocation;
    }

    public void setInLocation(String inLocation) {
        this.inLocation = inLocation;
    }

    public String getOutStockRoom() {
        return outStockRoom;
    }

    public void setOutStockRoom(String outStockRoom) {
        this.outStockRoom = outStockRoom;
    }

    public String getInStockRoom() {
        return inStockRoom;
    }

    public void setInStockRoom(String inStockRoom) {
        this.inStockRoom = inStockRoom;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public long getCustUseSn() {
        return custUseSn;
    }

    public void setCustUseSn(long custUseSn) {
        this.custUseSn = custUseSn;
    }

    public String getIssuedToLocation() {
        return issuedToLocation;
    }

    public void setIssuedToLocation(String issuedToLocation) {
        this.issuedToLocation = issuedToLocation;
    }

    public long getCustUseGroup() {
        return custUseGroup;
    }

    public void setCustUseGroup(long custUseGroup) {
        this.custUseGroup = custUseGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getParentToolNum() {
        return parentToolNum;
    }

    public void setParentToolNum(String parentToolNum) {
        this.parentToolNum = parentToolNum;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public Date getContractDate() {
        return contractDate;
    }

    public void setContractDate(Date contractDate) {
        this.contractDate = contractDate;
    }

    public String getSendProgramNotification() {
        return sendProgramNotification;
    }

    public void setSendProgramNotification(String sendProgramNotification) {
        this.sendProgramNotification = sendProgramNotification;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getCertificateNum() {
        return certificateNum;
    }

    public void setCertificateNum(String certificateNum) {
        this.certificateNum = certificateNum;
    }

    public Date getLastActivityDate() {
        return lastActivityDate;
    }

    public void setLastActivityDate(Date lastActivityDate) {
        this.lastActivityDate = lastActivityDate;
    }

    public String getGaugeIdentity() {
        return gaugeIdentity;
    }

    public void setGaugeIdentity(String gaugeIdentity) {
        this.gaugeIdentity = gaugeIdentity;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getManufacturerSn() {
        return manufacturerSn;
    }

    public void setManufacturerSn(String manufacturerSn) {
        this.manufacturerSn = manufacturerSn;
    }

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    public String getAssociatedTo() {
        return associatedTo;
    }

    public void setAssociatedTo(String associatedTo) {
        this.associatedTo = associatedTo;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public Date getLastCalDate() {
        return lastCalDate;
    }

    public void setLastCalDate(Date lastCalDate) {
        this.lastCalDate = lastCalDate;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Long getTotalNumUses() {
        return totalNumUses;
    }

    public void setTotalNumUses(Long totalNumUses) {
        this.totalNumUses = totalNumUses;
    }

    public Long getCalUses() {
        return calUses;
    }

    public void setCalUses(Long calUses) {
        this.calUses = calUses;
    }

    public String getCalIntOrExt() {
        return calIntOrExt;
    }

    public void setCalIntOrExt(String calIntOrExt) {
        this.calIntOrExt = calIntOrExt;
    }

    public Long getGtMasterMtsn() {
        return gtMasterMtsn;
    }

    public void setGtMasterMtsn(Long gtMasterMtsn) {
        this.gtMasterMtsn = gtMasterMtsn;
    }

    public String getCalStandard() {
        return calStandard;
    }

    public void setCalStandard(String calStandard) {
        this.calStandard = calStandard;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getStatusCodeLogin() {
        return statusCodeLogin;
    }

    public void setStatusCodeLogin(String statusCodeLogin) {
        this.statusCodeLogin = statusCodeLogin;
    }

    public String getCmsNumber() {
        return cmsNumber;
    }

    public void setCmsNumber(String cmsNumber) {
        this.cmsNumber = cmsNumber;
    }

    public String getLocationCmnts() {
        return locationCmnts;
    }

    public void setLocationCmnts(String locationCmnts) {
        this.locationCmnts = locationCmnts;
    }

    public String getEnvironmentNum() {
        return environmentNum;
    }

    public void setEnvironmentNum(String environmentNum) {
        this.environmentNum = environmentNum;
    }

    public BigDecimal getToolNumCost() {
        return toolNumCost;
    }

    public void setToolNumCost(BigDecimal toolNumCost) {
        this.toolNumCost = toolNumCost;
    }

    public String getLastCalBy() {
        return lastCalBy;
    }

    public void setLastCalBy(String lastCalBy) {
        this.lastCalBy = lastCalBy;
    }

    public String getDelinqNoticeSent() {
        return delinqNoticeSent;
    }

    public void setDelinqNoticeSent(String delinqNoticeSent) {
        this.delinqNoticeSent = delinqNoticeSent;
    }

    public Date getStatusCodeDate() {
        return statusCodeDate;
    }

    public void setStatusCodeDate(Date statusCodeDate) {
        this.statusCodeDate = statusCodeDate;
    }

    public Date getDelinqNoticeDate() {
        return delinqNoticeDate;
    }

    public void setDelinqNoticeDate(Date delinqNoticeDate) {
        this.delinqNoticeDate = delinqNoticeDate;
    }

    public Date getPurchaseDate() {
        return purchaseDate;
    }

    public void setPurchaseDate(Date purchaseDate) {
        this.purchaseDate = purchaseDate;
    }

    public String getModelNum() {
        return modelNum;
    }

    public void setModelNum(String modelNum) {
        this.modelNum = modelNum;
    }

    public String getRangeNum() {
        return rangeNum;
    }

    public void setRangeNum(String rangeNum) {
        this.rangeNum = rangeNum;
    }

    public String getAccuracy() {
        return accuracy;
    }

    public void setAccuracy(String accuracy) {
        this.accuracy = accuracy;
    }

    public String getSubdivided() {
        return subdivided;
    }

    public void setSubdivided(String subdivided) {
        this.subdivided = subdivided;
    }

    public String getWearTolerrance() {
        return wearTolerrance;
    }

    public void setWearTolerrance(String wearTolerrance) {
        this.wearTolerrance = wearTolerrance;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getFixedAssetNumber() {
        return fixedAssetNumber;
    }

    public void setFixedAssetNumber(String fixedAssetNumber) {
        this.fixedAssetNumber = fixedAssetNumber;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public Long getCatalogMtsn() {
        return catalogMtsn;
    }

    public void setCatalogMtsn(Long catalogMtsn) {
        this.catalogMtsn = catalogMtsn;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public String getCalStatus() {
        return calStatus;
    }

    public void setCalStatus(String calStatus) {
        this.calStatus = calStatus;
    }

    public String getUseAsTstStation() {
        return useAsTstStation;
    }

    public void setUseAsTstStation(String useAsTstStation) {
        this.useAsTstStation = useAsTstStation;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Long getToolNumRev() {
        return toolNumRev;
    }

    public void setToolNumRev(Long toolNumRev) {
        this.toolNumRev = toolNumRev;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public Long getOrigFrequency() {
        return origFrequency;
    }

    public void setOrigFrequency(Long origFrequency) {
        this.origFrequency = origFrequency;
    }

    public String getUseAsFreqAdj() {
        return useAsFreqAdj;
    }

    public void setUseAsFreqAdj(String useAsFreqAdj) {
        this.useAsFreqAdj = useAsFreqAdj;
    }

    public Date getFreqChangeDate() {
        return freqChangeDate;
    }

    public void setFreqChangeDate(Date freqChangeDate) {
        this.freqChangeDate = freqChangeDate;
    }

    public Date getEscCalibDate() {
        return escCalibDate;
    }

    public void setEscCalibDate(Date escCalibDate) {
        this.escCalibDate = escCalibDate;
    }

    public String getEscCalibLoginid() {
        return escCalibLoginid;
    }

    public void setEscCalibLoginid(String escCalibLoginid) {
        this.escCalibLoginid = escCalibLoginid;
    }

    public Date getEscTransDate() {
        return escTransDate;
    }

    public void setEscTransDate(Date escTransDate) {
        this.escTransDate = escTransDate;
    }

    public String getEscTransLoginid() {
        return escTransLoginid;
    }

    public void setEscTransLoginid(String escTransLoginid) {
        this.escTransLoginid = escTransLoginid;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getFedSupplyCode() {
        return fedSupplyCode;
    }

    public void setFedSupplyCode(String fedSupplyCode) {
        this.fedSupplyCode = fedSupplyCode;
    }

    public String getFedSupplyClass() {
        return fedSupplyClass;
    }

    public void setFedSupplyClass(String fedSupplyClass) {
        this.fedSupplyClass = fedSupplyClass;
    }

    public Date getContractPostDate() {
        return contractPostDate;
    }

    public void setContractPostDate(Date contractPostDate) {
        this.contractPostDate = contractPostDate;
    }

    public Date getInvDate() {
        return invDate;
    }

    public void setInvDate(Date invDate) {
        this.invDate = invDate;
    }

    public String getInvRefDoc() {
        return invRefDoc;
    }

    public void setInvRefDoc(String invRefDoc) {
        this.invRefDoc = invRefDoc;
    }

    public Date getInvRefDocDate() {
        return invRefDocDate;
    }

    public void setInvRefDocDate(Date invRefDocDate) {
        this.invRefDocDate = invRefDocDate;
    }

    public Date getInvPostDate() {
        return invPostDate;
    }

    public void setInvPostDate(Date invPostDate) {
        this.invPostDate = invPostDate;
    }

    public String getToolClass() {
        return toolClass;
    }

    public void setToolClass(String toolClass) {
        this.toolClass = toolClass;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public Long getToolQuantity() {
        return toolQuantity;
    }

    public void setToolQuantity(Long toolQuantity) {
        this.toolQuantity = toolQuantity;
    }

    public String getTestStationNum() {
        return testStationNum;
    }

    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getOwningOrganization() {
        return owningOrganization;
    }

    public void setOwningOrganization(String owningOrganization) {
        this.owningOrganization = owningOrganization;
    }

    public String getWeight() {
        return weight;
    }

    public void setWeight(String weight) {
        this.weight = weight;
    }

    public String getOwningDepartment() {
        return owningDepartment;
    }

    public void setOwningDepartment(String owningDepartment) {
        this.owningDepartment = owningDepartment;
    }

    public String getFirmwareRevision() {
        return firmwareRevision;
    }

    public void setFirmwareRevision(String firmwareRevision) {
        this.firmwareRevision = firmwareRevision;
    }

    public String getNatoStockroomNumber() {
        return natoStockroomNumber;
    }

    public void setNatoStockroomNumber(String natoStockroomNumber) {
        this.natoStockroomNumber = natoStockroomNumber;
    }

    public String getLoantype() {
        return loantype;
    }

    public void setLoantype(String loantype) {
        this.loantype = loantype;
    }

    public String getToolLimitationCode() {
        return toolLimitationCode;
    }

    public void setToolLimitationCode(String toolLimitationCode) {
        this.toolLimitationCode = toolLimitationCode;
    }

    public Long getToolLimitationMtsn() {
        return toolLimitationMtsn;
    }

    public void setToolLimitationMtsn(Long toolLimitationMtsn) {
        this.toolLimitationMtsn = toolLimitationMtsn;
    }

    public long getToolLimitationAttachGrp() {
        return toolLimitationAttachGrp;
    }

    public void setToolLimitationAttachGrp(long toolLimitationAttachGrp) {
        this.toolLimitationAttachGrp = toolLimitationAttachGrp;
    }

    public String getLastPmBy() {
        return lastPmBy;
    }

    public void setLastPmBy(String lastPmBy) {
        this.lastPmBy = lastPmBy;
    }

    public Long getCalGtsn() {
        return calGtsn;
    }

    public void setCalGtsn(Long calGtsn) {
        this.calGtsn = calGtsn;
    }

    public Long getPmGtsn() {
        return pmGtsn;
    }

    public void setPmGtsn(Long pmGtsn) {
        this.pmGtsn = pmGtsn;
    }

    public String getPmStatus() {
        return pmStatus;
    }

    public void setPmStatus(String pmStatus) {
        this.pmStatus = pmStatus;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public Date getDateService() {
        return dateService;
    }

    public void setDateService(Date dateService) {
        this.dateService = dateService;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public BigDecimal getExtendedCost() {
        return extendedCost;
    }

    public void setExtendedCost(BigDecimal extendedCost) {
        this.extendedCost = extendedCost;
    }

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    public String getIndustrialSecClass() {
        return industrialSecClass;
    }

    public void setIndustrialSecClass(String industrialSecClass) {
        this.industrialSecClass = industrialSecClass;
    }

    public String getCustodian() {
        return custodian;
    }

    public void setCustodian(String custodian) {
        this.custodian = custodian;
    }

    public BigDecimal getCalibrationCost() {
        return calibrationCost;
    }

    public void setCalibrationCost(BigDecimal calibrationCost) {
        this.calibrationCost = calibrationCost;
    }

    public String getInvLastAccounted() {
        return invLastAccounted;
    }

    public void setInvLastAccounted(String invLastAccounted) {
        this.invLastAccounted = invLastAccounted;
    }

    public String getTechnician() {
        return technician;
    }

    public void setTechnician(String technician) {
        this.technician = technician;
    }

    public String getTransOutDisplayMessage() {
        return transOutDisplayMessage;
    }

    public void setTransOutDisplayMessage(String transOutDisplayMessage) {
        this.transOutDisplayMessage = transOutDisplayMessage;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getRecalcCalDue() {
        return recalcCalDue;
    }

    public void setRecalcCalDue(String recalcCalDue) {
        this.recalcCalDue = recalcCalDue;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Date getRecalcCalStatusDate() {
        return recalcCalStatusDate;
    }

    public void setRecalcCalStatusDate(Date recalcCalStatusDate) {
        this.recalcCalStatusDate = recalcCalStatusDate;
    }

    public String getPassFail() {
        return passFail;
    }

    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

    public String getNationalStockroomNumber() {
        return nationalStockroomNumber;
    }

    public void setNationalStockroomNumber(String nationalStockroomNumber) {
        this.nationalStockroomNumber = nationalStockroomNumber;
    }

    public String getOtherStockroomNumber() {
        return otherStockroomNumber;
    }

    public void setOtherStockroomNumber(String otherStockroomNumber) {
        this.otherStockroomNumber = otherStockroomNumber;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public Date getDateConfirmed() {
        return dateConfirmed;
    }

    public void setDateConfirmed(Date dateConfirmed) {
        this.dateConfirmed = dateConfirmed;
    }

    public String getWhoConfirmed() {
        return whoConfirmed;
    }

    public void setWhoConfirmed(String whoConfirmed) {
        this.whoConfirmed = whoConfirmed;
    }

    public String getToolCriticalityCode() {
        return toolCriticalityCode;
    }

    public void setToolCriticalityCode(String toolCriticalityCode) {
        this.toolCriticalityCode = toolCriticalityCode;
    }

    public Long getPriority() {
        return priority;
    }

    public void setPriority(Long priority) {
        this.priority = priority;
    }


  
    
}
