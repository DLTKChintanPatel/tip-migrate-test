// LINT_TAG EBBCF2BEF67E7D3A8BFD00A633D684AE3BFDDC19B86A1830C93767A8BFC513CF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class SiCreateResponseDTO extends BaseDTO {
    
    private boolean isSuccess;
    private long riRecordPk;
    private long risn;
    private String receiverNum;
    private String partNumber;
    private String partRevision;
    private String supplier;
    private String manufacturer;
    private String poNumber;
    private Long lineNumber;
    private String RStatus;
    private String commRefNum;
    private String inspRequired;
    private BigDecimal lotQty;
    private BigDecimal qtyOpen;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal qtyScrap;
    private BigDecimal qtyMrb;
    private String inspBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRec;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateInsp;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dueDate;
    private String drawingRev;
    private String lotNumber;
    private String country;
    private BigDecimal sampleSize;
    private String workOrder;
    private String location;
    private String warehouse;
    private String iitype;
    private String wdsProject;
    private BigDecimal purchPrice;
    private String inspPriority;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpire;
    private Long timeSpent;
    private String partGroup;
    private String snPattern;
    private BigDecimal qtyStocked;
    private Long lotResultMtsn;
    private String currentOperation;
    private String currentOperDesc;
    private String factoryCode;
    private String hostOrderNumber;
    private String fromHost;
    private BigDecimal origLotQty;
    private Long srcsn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date srcDateInserted;
    private String inspStatus;
    private String inspOrigin;
    private String isSerialized;
    private BigDecimal srcTotalQtyRcvd;
    private BigDecimal srcRmainQtyAcpt;
    private String srcFullyReceived;
    private long attachmentGrp;
    private String businessUnit;
    private String serializedDateCd;
    private String startedBy;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String reinspect;
    private String usedInZ14Samp;
    private String usedInAutoSamp;
    private Long releaseNum;
    private String autoReceiver;
    private long revision;
    private String isTextRevised;
    private String isAttachmentRevised;
    private String hasDateCodes;
    private Long auditCommentsMtsn;
    private String programCode;
    private String partBuyer;
    private String isKeyDataModified;
    private String issuingAgencyCode;
    private String enterpriseIdentifier;
    private String siteCode;
    private String hasInspectorAttach;
    private String drawingNumber;
    private String additionalChanges;
    private Long riFirstArticleId;
    private String mfgProcessRef;
    private String hostOrganization;
    private Long hostPoKey;
    private String isLotControlled;
    private String useInvtAbbrv;
    private String isLotSerial;
    private String purchDetailViewed;
    private Long purchNotesMtsn;
    private long purchAttachmentGrp;
    private BigDecimal qtyDestroyed;
    private String ardNumber;
    private String mfgPartNumber;
    private Long hostInspId;
    private String whoResp;
    private String countryOfMelt;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreated;
    private String supplierPartNumber;
    private String partFamily;
    private String unitOfMeasure;
    private String autoReceivedMethod;
    private String partCriticalityCode;
    private Long stepOrder;
    private String stepOrderDesc;
    private String salesOrderNumber;
    private String salesOrderLineNumber;
    private String hostMrpType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date hostLastImportDate;
    private String customerNumber;
    private String purchasingUom;
    private String inventoryUom;
    private BigDecimal ptiUomConvFactor;
    private String ptiUomConvMethod;
    private String ptiInvUomConvRounding;
    private String contract;
    private Long receiptLine;
    private String mfgCageCode;
    private String usedIn1916Samp;
    private String traceFromHost;
    private String supplierStatus;

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public long getRiRecordPk() {
        return riRecordPk;
    }

    public void setRiRecordPk(long riRecordPk) {
        this.riRecordPk = riRecordPk;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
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

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public BigDecimal getQtyOpen() {
        return qtyOpen;
    }

    public void setQtyOpen(BigDecimal qtyOpen) {
        this.qtyOpen = qtyOpen;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public BigDecimal getQtyScrap() {
        return qtyScrap;
    }

    public void setQtyScrap(BigDecimal qtyScrap) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public BigDecimal getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(BigDecimal sampleSize) {
        this.sampleSize = sampleSize;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getIitype() {
        return iitype;
    }

    public void setIitype(String iitype) {
        this.iitype = iitype;
    }

    public String getWdsProject() {
        return wdsProject;
    }

    public void setWdsProject(String wdsProject) {
        this.wdsProject = wdsProject;
    }

    public BigDecimal getPurchPrice() {
        return purchPrice;
    }

    public void setPurchPrice(BigDecimal purchPrice) {
        this.purchPrice = purchPrice;
    }

    public String getInspPriority() {
        return inspPriority;
    }

    public void setInspPriority(String inspPriority) {
        this.inspPriority = inspPriority;
    }

    public Date getShelfLifeExpire() {
        return shelfLifeExpire;
    }

    public void setShelfLifeExpire(Date shelfLifeExpire) {
        this.shelfLifeExpire = shelfLifeExpire;
    }

    public Long getTimeSpent() {
        return timeSpent;
    }

    public void setTimeSpent(Long timeSpent) {
        this.timeSpent = timeSpent;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getSnPattern() {
        return snPattern;
    }

    public void setSnPattern(String snPattern) {
        this.snPattern = snPattern;
    }

    public BigDecimal getQtyStocked() {
        return qtyStocked;
    }

    public void setQtyStocked(BigDecimal qtyStocked) {
        this.qtyStocked = qtyStocked;
    }

    public Long getLotResultMtsn() {
        return lotResultMtsn;
    }

    public void setLotResultMtsn(Long lotResultMtsn) {
        this.lotResultMtsn = lotResultMtsn;
    }

    public String getCurrentOperation() {
        return currentOperation;
    }

    public void setCurrentOperation(String currentOperation) {
        this.currentOperation = currentOperation;
    }

    public String getCurrentOperDesc() {
        return currentOperDesc;
    }

    public void setCurrentOperDesc(String currentOperDesc) {
        this.currentOperDesc = currentOperDesc;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public BigDecimal getOrigLotQty() {
        return origLotQty;
    }

    public void setOrigLotQty(BigDecimal origLotQty) {
        this.origLotQty = origLotQty;
    }

    public Long getSrcsn() {
        return srcsn;
    }

    public void setSrcsn(Long srcsn) {
        this.srcsn = srcsn;
    }

    public Date getSrcDateInserted() {
        return srcDateInserted;
    }

    public void setSrcDateInserted(Date srcDateInserted) {
        this.srcDateInserted = srcDateInserted;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public String getInspOrigin() {
        return inspOrigin;
    }

    public void setInspOrigin(String inspOrigin) {
        this.inspOrigin = inspOrigin;
    }

    public String getIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(String isSerialized) {
        this.isSerialized = isSerialized;
    }

    public BigDecimal getSrcTotalQtyRcvd() {
        return srcTotalQtyRcvd;
    }

    public void setSrcTotalQtyRcvd(BigDecimal srcTotalQtyRcvd) {
        this.srcTotalQtyRcvd = srcTotalQtyRcvd;
    }

    public BigDecimal getSrcRmainQtyAcpt() {
        return srcRmainQtyAcpt;
    }

    public void setSrcRmainQtyAcpt(BigDecimal srcRmainQtyAcpt) {
        this.srcRmainQtyAcpt = srcRmainQtyAcpt;
    }

    public String getSrcFullyReceived() {
        return srcFullyReceived;
    }

    public void setSrcFullyReceived(String srcFullyReceived) {
        this.srcFullyReceived = srcFullyReceived;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSerializedDateCd() {
        return serializedDateCd;
    }

    public void setSerializedDateCd(String serializedDateCd) {
        this.serializedDateCd = serializedDateCd;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getReinspect() {
        return reinspect;
    }

    public void setReinspect(String reinspect) {
        this.reinspect = reinspect;
    }

    public String getUsedInZ14Samp() {
        return usedInZ14Samp;
    }

    public void setUsedInZ14Samp(String usedInZ14Samp) {
        this.usedInZ14Samp = usedInZ14Samp;
    }

    public String getUsedInAutoSamp() {
        return usedInAutoSamp;
    }

    public void setUsedInAutoSamp(String usedInAutoSamp) {
        this.usedInAutoSamp = usedInAutoSamp;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getAutoReceiver() {
        return autoReceiver;
    }

    public void setAutoReceiver(String autoReceiver) {
        this.autoReceiver = autoReceiver;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(String isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public String getHasDateCodes() {
        return hasDateCodes;
    }

    public void setHasDateCodes(String hasDateCodes) {
        this.hasDateCodes = hasDateCodes;
    }

    public Long getAuditCommentsMtsn() {
        return auditCommentsMtsn;
    }

    public void setAuditCommentsMtsn(Long auditCommentsMtsn) {
        this.auditCommentsMtsn = auditCommentsMtsn;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getIsKeyDataModified() {
        return isKeyDataModified;
    }

    public void setIsKeyDataModified(String isKeyDataModified) {
        this.isKeyDataModified = isKeyDataModified;
    }

    public String getIssuingAgencyCode() {
        return issuingAgencyCode;
    }

    public void setIssuingAgencyCode(String issuingAgencyCode) {
        this.issuingAgencyCode = issuingAgencyCode;
    }

    public String getEnterpriseIdentifier() {
        return enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier(String enterpriseIdentifier) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getHasInspectorAttach() {
        return hasInspectorAttach;
    }

    public void setHasInspectorAttach(String hasInspectorAttach) {
        this.hasInspectorAttach = hasInspectorAttach;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public String getAdditionalChanges() {
        return additionalChanges;
    }

    public void setAdditionalChanges(String additionalChanges) {
        this.additionalChanges = additionalChanges;
    }

    public Long getRiFirstArticleId() {
        return riFirstArticleId;
    }

    public void setRiFirstArticleId(Long riFirstArticleId) {
        this.riFirstArticleId = riFirstArticleId;
    }

    public String getMfgProcessRef() {
        return mfgProcessRef;
    }

    public void setMfgProcessRef(String mfgProcessRef) {
        this.mfgProcessRef = mfgProcessRef;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Long getHostPoKey() {
        return hostPoKey;
    }

    public void setHostPoKey(Long hostPoKey) {
        this.hostPoKey = hostPoKey;
    }

    public String getIsLotControlled() {
        return isLotControlled;
    }

    public void setIsLotControlled(String isLotControlled) {
        this.isLotControlled = isLotControlled;
    }

    public String getUseInvtAbbrv() {
        return useInvtAbbrv;
    }

    public void setUseInvtAbbrv(String useInvtAbbrv) {
        this.useInvtAbbrv = useInvtAbbrv;
    }

    public String getIsLotSerial() {
        return isLotSerial;
    }

    public void setIsLotSerial(String isLotSerial) {
        this.isLotSerial = isLotSerial;
    }

    public String getPurchDetailViewed() {
        return purchDetailViewed;
    }

    public void setPurchDetailViewed(String purchDetailViewed) {
        this.purchDetailViewed = purchDetailViewed;
    }

    public Long getPurchNotesMtsn() {
        return purchNotesMtsn;
    }

    public void setPurchNotesMtsn(Long purchNotesMtsn) {
        this.purchNotesMtsn = purchNotesMtsn;
    }

    public long getPurchAttachmentGrp() {
        return purchAttachmentGrp;
    }

    public void setPurchAttachmentGrp(long purchAttachmentGrp) {
        this.purchAttachmentGrp = purchAttachmentGrp;
    }

    public BigDecimal getQtyDestroyed() {
        return qtyDestroyed;
    }

    public void setQtyDestroyed(BigDecimal qtyDestroyed) {
        this.qtyDestroyed = qtyDestroyed;
    }

    public String getArdNumber() {
        return ardNumber;
    }

    public void setArdNumber(String ardNumber) {
        this.ardNumber = ardNumber;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public Long getHostInspId() {
        return hostInspId;
    }

    public void setHostInspId(Long hostInspId) {
        this.hostInspId = hostInspId;
    }

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
    }

    public String getCountryOfMelt() {
        return countryOfMelt;
    }

    public void setCountryOfMelt(String countryOfMelt) {
        this.countryOfMelt = countryOfMelt;
    }

    public Date getDateCreated() {
        return dateCreated;
    }

    public void setDateCreated(Date dateCreated) {
        this.dateCreated = dateCreated;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getAutoReceivedMethod() {
        return autoReceivedMethod;
    }

    public void setAutoReceivedMethod(String autoReceivedMethod) {
        this.autoReceivedMethod = autoReceivedMethod;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getSalesOrderNumber() {
        return salesOrderNumber;
    }

    public void setSalesOrderNumber(String salesOrderNumber) {
        this.salesOrderNumber = salesOrderNumber;
    }

    public String getSalesOrderLineNumber() {
        return salesOrderLineNumber;
    }

    public void setSalesOrderLineNumber(String salesOrderLineNumber) {
        this.salesOrderLineNumber = salesOrderLineNumber;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getPurchasingUom() {
        return purchasingUom;
    }

    public void setPurchasingUom(String purchasingUom) {
        this.purchasingUom = purchasingUom;
    }

    public String getInventoryUom() {
        return inventoryUom;
    }

    public void setInventoryUom(String inventoryUom) {
        this.inventoryUom = inventoryUom;
    }

    public BigDecimal getPtiUomConvFactor() {
        return ptiUomConvFactor;
    }

    public void setPtiUomConvFactor(BigDecimal ptiUomConvFactor) {
        this.ptiUomConvFactor = ptiUomConvFactor;
    }

    public String getPtiUomConvMethod() {
        return ptiUomConvMethod;
    }

    public void setPtiUomConvMethod(String ptiUomConvMethod) {
        this.ptiUomConvMethod = ptiUomConvMethod;
    }

    public String getPtiInvUomConvRounding() {
        return ptiInvUomConvRounding;
    }

    public void setPtiInvUomConvRounding(String ptiInvUomConvRounding) {
        this.ptiInvUomConvRounding = ptiInvUomConvRounding;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public Long getReceiptLine() {
        return receiptLine;
    }

    public void setReceiptLine(Long receiptLine) {
        this.receiptLine = receiptLine;
    }

    public String getMfgCageCode() {
        return mfgCageCode;
    }

    public void setMfgCageCode(String mfgCageCode) {
        this.mfgCageCode = mfgCageCode;
    }

    public String getUsedIn1916Samp() {
        return usedIn1916Samp;
    }

    public void setUsedIn1916Samp(String usedIn1916Samp) {
        this.usedIn1916Samp = usedIn1916Samp;
    }

    public String getTraceFromHost() {
        return traceFromHost;
    }

    public void setTraceFromHost(String traceFromHost) {
        this.traceFromHost = traceFromHost;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }
}
