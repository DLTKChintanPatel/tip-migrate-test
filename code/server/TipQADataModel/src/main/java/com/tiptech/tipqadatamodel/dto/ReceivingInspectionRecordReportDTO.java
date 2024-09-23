// LINT_TAG 5E07683D210EC7297693666FC78D2277D30AB2AAE3B68FD6EEC09604EC5DFB0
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
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class ReceivingInspectionRecordReportDTO  extends BaseDTO{
    private BigDecimal riRecordPk;
     private BigDecimal risn;
     private String receiverNum;
     private String partNumber;
     private String partRevision;
     private String supplier;
     private String manufacturer;
     private String poNumber;
     private BigDecimal lineNumber;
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
     private BigDecimal timeSpent;
     private String partGroup;
     private String snPattern;
     private BigDecimal qtyStocked;
     private BigDecimal lotResultMtsn;
     private String currentOperation;
     private String currentOperDesc;
     private String factoryCode;
     private String hostOrderNumber;
     private String fromHost;
     private BigDecimal origLotQty;
     private BigDecimal srcsn;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date srcDateInserted;
     private String inspStatus;
     private String inspOrigin;
     private String isSerialized;
     private BigDecimal srcTotalQtyRcvd;
     private BigDecimal srcRmainQtyAcpt;
     private String srcFullyReceived;
     private BigDecimal attachmentGrp;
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
     private BigDecimal releaseNum;
     private String autoReceiver;
     private BigDecimal revision;
     private String isTextRevised;
     private String isAttachmentRevised;
     private String hasDateCodes;
     private BigDecimal auditCommentsMtsn;
     private String programCode;
     private String partBuyer;
     private String isKeyDataModified;
     private String issuingAgencyCode;
     private String enterpriseIdentifier;
     private String siteCode;
     private String hasInspectorAttach;
     private String drawingNumber;
     private String additionalChanges;
     private BigDecimal riFirstArticleId;
     private String mfgProcessRef;
     private String hostOrganization;
     private BigDecimal hostPoKey;
     private String isLotControlled;
     private String useInvtAbbrv;
     private String isLotSerial;
     private String purchDetailViewed;
     private BigDecimal purchNotesMtsn;
     private BigDecimal purchAttachmentGrp;
     private BigDecimal qtyDestroyed;
     private String ardNumber;
     private String mfgPartNumber;
     private BigDecimal hostInspId;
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
     private BigDecimal stepOrder;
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
     private BigDecimal receiptLine;
     private String mfgCageCode;
     private String usedIn1916Samp;
     private String traceFromHost;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateSourceInspDue;
     
     private BigDecimal purchHeaderNoteMtsn;
    private String partDesc;
    private String vName;
    private String contractHeader;
    private BigDecimal contractLineItem;
    private String priorityRating;
    private String inspectFirst;
    private String inspectLast;
    private String startedFirst;
    private String startedLast;
    private String modifiedFirst;
    private String modifiedLast;
    private String  partCriticalityDesc;
     //CONTRACT_HEADER,CONTRACT_LINE_ITEM,PRIORITY_RATING
    private String finalQry;
    private String modelNumber;
    private String receiptNum;

    public ReceivingInspectionRecordReportDTO() {
    }
    
    
//     public ReceivingInspectionRecordReportDTO(Object[] element) {
//        this.riRecordPk = (BigDecimal) element[0];
//        this.risn = (BigDecimal) element[1];
//        this.receiverNum = (String) element[2];
//        this.partNumber = (String) element[3];
//        this.partRevision = (String) element[4];
//        this.supplier = (String) element[5];
//        this.manufacturer = (String) element[6];
//        this.poNumber = (String) element[7];
//        this.lineNumber = (Long) element[8];
//        this.RStatus = (String) element[9];
//        this.commRefNum = (String) element[10];
//        this.inspRequired = (String) element[11];
//
//        // private String lotNumber;
//        this.lotQty = (BigDecimal) element[12];
//        this.qtyOpen = (BigDecimal) element[13];
//        this.qtyAccepted = (BigDecimal) element[14];
//        this.qtyRejected = (BigDecimal) element[15];
//        this.qtyScrap = (BigDecimal) element[16];
//        this.qtyMrb = (BigDecimal) element[17];
//        this.inspBy = (String) element[18];
//        this.dateRec = (element[19] != null) ? (Date) element[19] : null;
//        this.dateInsp = (element[20] != null) ? (Date) element[20] : null;
//        this.dateCompleted = (element[21] != null) ? (Date) element[21] : null;
//        this.dueDate = (element[22] != null) ? (Date) element[22] : null;
//        this.drawingRev = (String) element[23];
//        this.lotNumber = (String) element[24];
//        this.country = (String) element[25];
//        this.sampleSize = (BigDecimal) element[26];
//        this.workOrder = (String) element[27];
//        this.location = (String) element[28];
//        this.warehouse = (String) element[29];
//        this.iitype = (String) element[30];
//        this.wdsProject = (String) element[31];
//        this.purchPrice = (BigDecimal) element[32];
//        this.inspPriority = (String) element[33];
//        this.inspRequired = (String) element[34];
//        this.shelfLifeExpire = (element[35] != null) ? (Date) element[35] : null;
//        this.timeSpent = (Long) element[36];
//        this.partGroup = (String) element[37];
//        this.snPattern = (String) element[38];
//        this.qtyStocked = (BigDecimal) element[39];
//        this.lotResultMtsn = (Long) element[40];
//        this.currentOperation = (String) element[41];
//        this.currentOperDesc = (String) element[42];
//        this.factoryCode = (String) element[43];
//        this.hostOrderNumber = (String) element[44];
//        // private Long releaseNum;
//        this.fromHost = (String) element[45];
//        this.origLotQty = (BigDecimal) element[46];
//        this.srcsn = (Long) element[47];
//        this.srcDateInserted = (element[48] != null) ? (Date) element[48] : null;
//        this.inspStatus = (String) element[49];
//        this.inspOrigin = (String) element[50];
//        this.isSerialized = (String) element[51];
//        this.srcTotalQtyRcvd = (BigDecimal) element[52];
//        this.srcRmainQtyAcpt = (BigDecimal) element[53];
//        this.srcFullyReceived = (String) element[54];
//        this.attachmentGrp = (long) element[55];
//        this.businessUnit = (String) element[56];
//        this.serializedDateCd = (String) element[57];
//        this.startedBy = (String) element[58];
//        this.whoModified = (String) element[59];
//        this.dateModified = (element[60] != null) ? (Date) element[60] : null;
//        this.reinspect = (String) element[61];
//        this.usedInZ14Samp = (String) element[62];
//        this.usedInAutoSamp = (String) element[63];
//        this.releaseNum = (Long) element[64];
//
//        this.autoReceiver = (String) element[65];
//        this.revision = (long) element[66];
//        this.isTextRevised = (String) element[67];
//        this.isAttachmentRevised = (String) element[68];
//        this.hasDateCodes = (String) element[69];
//        this.auditCommentsMtsn = (Long) element[70];
//        this.programCode = (String) element[71];
//        this.partBuyer = (String) element[72];
//        this.isKeyDataModified = (String) element[73];
//        this.issuingAgencyCode = (String) element[74];
//        this.enterpriseIdentifier = (String) element[75];
//        this.siteCode = (String) element[76];
//
//        this.hasInspectorAttach = (String) element[77];
//        this.drawingNumber = (String) element[78];
//        this.additionalChanges = (String) element[79];
//        this.riFirstArticleId = (Long) element[80];
//        this.mfgProcessRef = (String) element[81];
//        this.hostOrganization = (String) element[82];
//        this.hostPoKey = (Long) element[83];
//        this.isLotControlled = (String) element[84];
//        this.useInvtAbbrv = (String) element[85];
//        this.isLotSerial = (String) element[86];
//        this.purchDetailViewed = (String) element[87];
//        this.purchNotesMtsn = (Long) element[88];
//        this.purchAttachmentGrp = (long) element[89];
//        this.qtyDestroyed = (BigDecimal) element[90];
//        this.ardNumber = (String) element[91];
//        this.mfgPartNumber = (String) element[92];
//        this.hostInspId = (Long) element[93];
//        this.whoResp = (String) element[94];
//        this.countryOfMelt = (String) element[95];
//        // private String countryOfMelt
//        this.dateCreated = (element[96] != null) ? (Date) element[96] : null;
//        this.supplierPartNumber = (String) element[97];
//        this.partFamily = (String) element[98];
//        this.unitOfMeasure = (String) element[99];
//        this.autoReceivedMethod = (String) element[100];
//        this.partCriticalityCode = (String) element[101];
//        this.stepOrder = (Long) element[102];
//        this.stepOrderDesc = (String) element[103];
//        this.salesOrderNumber = (String) element[104];
//        this.salesOrderLineNumber = (String) element[105];
//        this.hostMrpType = (String) element[106];
//        this.hostLastImportDate = (element[107] != null) ? (Date) element[107] : null;
//        this.customerNumber = (String) element[108];
//        this.purchasingUom = (String) element[109];
//        this.inventoryUom = (String) element[110];
//        this.ptiUomConvFactor = (BigDecimal) element[111];
//        this.ptiUomConvMethod = (String) element[112];
//        this.ptiInvUomConvRounding = (String) element[113];
//        this.contract = (String) element[114];
//        this.receiptLine = (Long) element[115];
//        this.mfgCageCode = (String) element[116];
//        this.usedIn1916Samp = (String) element[117];
//        this.traceFromHost = (String) element[118];
//        this.dateSourceInspDue = (element[119] != null) ? (Date) element[119] : null;
//
//        
//         this.purchHeaderNoteMtsn = (Long) element[120];
//         this.partDesc = (String) element[121];
//         this.vName = (String) element[122];
//         this.contractHeader = (String) element[123];
//         this.contractLineItem = (Long) element[124];
//         this.priorityRating = (String) element[125];
//         this.inspectFirst = (String) element[126];
//         this.inspectLast = (String) element[127];
//         this.startedFirst = (String) element[128];
//         this.startedLast = (String) element[129];
//         this.modifiedFirst = (String) element[130];
//         this.modifiedLast = (String) element[131];
//    
//    }
    
    
    public ReceivingInspectionRecordReportDTO(Object[] element) {
        this.risn = (BigDecimal) element[0];
        this.receiverNum = (String) element[1];
        this.partNumber = (String) element[2];
        this.partRevision = (String) element[3];
        this.supplier = (String) element[4];
        this.manufacturer = (String) element[5];
        this.poNumber = (String) element[6];
        this.lineNumber = (BigDecimal) element[7];
        this.RStatus = (String) element[8];
        this.commRefNum = (String) element[9];
        this.inspRequired = (String) element[10];
        this.lotQty = (BigDecimal) element[11];
        this.qtyOpen = (BigDecimal) element[12];
        this.qtyAccepted = (BigDecimal) element[13];
        this.qtyRejected = (BigDecimal) element[14];
        this.qtyScrap = (BigDecimal) element[15];
        this.qtyMrb = (BigDecimal) element[16];
        this.inspBy = (String) element[17];
        this.dateRec = (element[18] != null) ? (Date) element[18] : null;
        this.dateInsp = (element[19] != null) ? (Date) element[19] : null;
        this.dateCompleted = (element[20] != null) ? (Date) element[20] : null;
        this.dueDate = (element[21] != null) ? (Date) element[21] : null;
        this.drawingRev = (String) element[22];
        this.lotNumber = (String) element[23];
        this.country = (String) element[24];
        this.sampleSize = (BigDecimal) element[25];
        this.workOrder = (String) element[26];
        this.location = (String) element[27];
        this.warehouse = (String) element[28];
        this.iitype = (String) element[29];
        this.wdsProject = (String) element[30];
        this.purchPrice = (BigDecimal) element[31];
        this.inspPriority = (String) element[32];

        this.shelfLifeExpire = (element[33] != null) ? (Date) element[33] : null;
        this.timeSpent = (BigDecimal) element[34];
        this.partGroup = (String) element[35];
        this.snPattern = (String) element[36];
        this.qtyStocked = (BigDecimal) element[37];
        this.lotResultMtsn = (BigDecimal) element[38];
        this.currentOperation = (String) element[39];
        this.currentOperDesc = (String) element[40];
        this.factoryCode = (String) element[41];
        this.hostOrderNumber = (String) element[42];
        // private Long releaseNum;
        this.fromHost = (String) element[43];
        this.origLotQty = (BigDecimal) element[44];
        this.srcsn = (BigDecimal) element[45];
        this.srcDateInserted = (element[46] != null) ? (Date) element[46] : null;
        this.inspStatus = (String) element[47];
        this.inspOrigin = (String) element[48];
        this.isSerialized = (String) element[49];
        this.srcTotalQtyRcvd = (BigDecimal) element[50];
        this.srcRmainQtyAcpt = (BigDecimal) element[51];
        this.srcFullyReceived = (String) element[52];
        this.attachmentGrp = (BigDecimal) element[53];
        this.businessUnit = (String) element[54];
        this.serializedDateCd = (String) element[55];
        this.startedBy = (String) element[56];
        this.whoModified = (String) element[57];
        this.dateModified = (element[58] != null) ? (Date) element[58] : null;
        this.reinspect = (String) element[59];
        this.usedInZ14Samp = (String) element[60];
        this.usedInAutoSamp = (String) element[61];
        this.releaseNum = (BigDecimal) element[62];
        this.autoReceiver = (String) element[63];
        this.revision = (BigDecimal) element[64];
        this.isTextRevised = (String) element[65];
        this.isAttachmentRevised = (String) element[66];
        this.hasDateCodes = (String) element[67];
        this.auditCommentsMtsn = (BigDecimal) element[68];
        this.programCode = (String) element[69];
        this.partBuyer = (String) element[70];
        this.isKeyDataModified = (String) element[71];
        this.issuingAgencyCode = (String) element[72];
        this.enterpriseIdentifier = (String) element[73];
        this.siteCode = (String) element[74];
        this.hasInspectorAttach = (String) element[75];
        this.drawingNumber = (String) element[76];
        this.additionalChanges = (String) element[77];
        this.riFirstArticleId = (BigDecimal) element[78];
        this.mfgProcessRef = (String) element[79];
        this.hostOrganization = (String) element[80];
        this.hostPoKey = (BigDecimal) element[81];
        this.isLotControlled = (String) element[82];
        this.useInvtAbbrv = (String) element[83];
        this.isLotSerial = (String) element[84];
        this.purchDetailViewed = (String) element[85];
        this.purchNotesMtsn = (BigDecimal) element[86];
        this.purchAttachmentGrp = (BigDecimal) element[87];
        this.qtyDestroyed = (BigDecimal) element[88];
        this.ardNumber = (String) element[89];
        this.mfgPartNumber = (String) element[90];
        this.hostInspId = (BigDecimal) element[91];
        this.whoResp = (String) element[92];
        this.countryOfMelt = (String) element[93];
        // private String countryOfMelt
        this.dateCreated = (element[94] != null) ? (Date) element[94] : null;
        this.supplierPartNumber = (String) element[95];
        this.partFamily = (String) element[96];
        this.unitOfMeasure = (String) element[97];
        this.autoReceivedMethod = (String) element[98];
        this.partCriticalityCode = (String) element[99];
        this.stepOrder = (BigDecimal) element[100];
        this.stepOrderDesc = (String) element[101];
        this.salesOrderNumber = (String) element[102];
        this.salesOrderLineNumber = (String) element[103];
        this.hostMrpType = (String) element[104];
        this.hostLastImportDate = (element[105] != null) ? (Date) element[105] : null;
        this.customerNumber = (String) element[106];
        this.purchasingUom = (String) element[107];
        this.inventoryUom = (String) element[108];
        this.ptiUomConvFactor = (BigDecimal) element[109];
        this.ptiUomConvMethod = (String) element[110];
        this.ptiInvUomConvRounding = (String) element[111];
        this.contract = (String) element[112];
        this.receiptLine = (BigDecimal) element[113];
        this.riRecordPk = (BigDecimal) element[114];
        this.mfgCageCode = (String) element[115];
        this.usedIn1916Samp = (String) element[116];
        this.traceFromHost = (String) element[117];
        this.dateSourceInspDue = (element[118] != null) ? (Date) element[118] : null;

        //this.inspRequired = (String) element[34];
        this.purchHeaderNoteMtsn = (BigDecimal) element[119];
        this.partDesc = (String) element[120];
        this.vName = (String) element[121];
        this.contractHeader = (String) element[122];
        this.contractLineItem = (BigDecimal) element[123];
        this.priorityRating = (String) element[124];
        this.inspectFirst = (String) element[125];
        this.inspectLast = (String) element[126];
        this.startedFirst = (String) element[127];
        this.startedLast = (String) element[128];
        this.modifiedFirst = (String) element[129];
        this.modifiedLast = (String) element[130];
        this.partCriticalityDesc = (String) element[131];
        this.modelNumber = (String) element[132];
        this.receiptNum = (String) element[133];
    }

    public BigDecimal getRiRecordPk() {
        return riRecordPk;
    }

    public void setRiRecordPk(BigDecimal riRecordPk) {
        this.riRecordPk = riRecordPk;
    }

    public BigDecimal getRisn() {
        return risn;
    }

    public void setRisn(BigDecimal risn) {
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

    public BigDecimal getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(BigDecimal lineNumber) {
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

    public BigDecimal getTimeSpent() {
        return timeSpent;
    }

    public void setTimeSpent(BigDecimal timeSpent) {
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

    public BigDecimal getLotResultMtsn() {
        return lotResultMtsn;
    }

    public void setLotResultMtsn(BigDecimal lotResultMtsn) {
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

    public BigDecimal getSrcsn() {
        return srcsn;
    }

    public void setSrcsn(BigDecimal srcsn) {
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

    public BigDecimal getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(BigDecimal attachmentGrp) {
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

    public BigDecimal getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(BigDecimal releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getAutoReceiver() {
        return autoReceiver;
    }

    public void setAutoReceiver(String autoReceiver) {
        this.autoReceiver = autoReceiver;
    }

    public BigDecimal getRevision() {
        return revision;
    }

    public void setRevision(BigDecimal revision) {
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

    public BigDecimal getAuditCommentsMtsn() {
        return auditCommentsMtsn;
    }

    public void setAuditCommentsMtsn(BigDecimal auditCommentsMtsn) {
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

    public BigDecimal getRiFirstArticleId() {
        return riFirstArticleId;
    }

    public void setRiFirstArticleId(BigDecimal riFirstArticleId) {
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

    public BigDecimal getHostPoKey() {
        return hostPoKey;
    }

    public void setHostPoKey(BigDecimal hostPoKey) {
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

    public BigDecimal getPurchNotesMtsn() {
        return purchNotesMtsn;
    }

    public void setPurchNotesMtsn(BigDecimal purchNotesMtsn) {
        this.purchNotesMtsn = purchNotesMtsn;
    }

    public BigDecimal getPurchAttachmentGrp() {
        return purchAttachmentGrp;
    }

    public void setPurchAttachmentGrp(BigDecimal purchAttachmentGrp) {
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

    public BigDecimal getHostInspId() {
        return hostInspId;
    }

    public void setHostInspId(BigDecimal hostInspId) {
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

    public BigDecimal getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(BigDecimal stepOrder) {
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

    public BigDecimal getReceiptLine() {
        return receiptLine;
    }

    public void setReceiptLine(BigDecimal receiptLine) {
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

    public Date getDateSourceInspDue() {
        return dateSourceInspDue;
    }

    public void setDateSourceInspDue(Date dateSourceInspDue) {
        this.dateSourceInspDue = dateSourceInspDue;
    }

    public BigDecimal getPurchHeaderNoteMtsn() {
        return purchHeaderNoteMtsn;
    }

    public void setPurchHeaderNoteMtsn(BigDecimal purchHeaderNoteMtsn) {
        this.purchHeaderNoteMtsn = purchHeaderNoteMtsn;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getvName() {
        return vName;
    }

    public void setvName(String vName) {
        this.vName = vName;
    }

    public String getContractHeader() {
        return contractHeader;
    }

    public void setContractHeader(String contractHeader) {
        this.contractHeader = contractHeader;
    }

    public BigDecimal getContractLineItem() {
        return contractLineItem;
    }

    public void setContractLineItem(BigDecimal contractLineItem) {
        this.contractLineItem = contractLineItem;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public String getInspectFirst() {
        return inspectFirst;
    }

    public void setInspectFirst(String inspectFirst) {
        this.inspectFirst = inspectFirst;
    }

    public String getInspectLast() {
        return inspectLast;
    }

    public void setInspectLast(String inspectLast) {
        this.inspectLast = inspectLast;
    }

    public String getStartedFirst() {
        return startedFirst;
    }

    public void setStartedFirst(String startedFirst) {
        this.startedFirst = startedFirst;
    }

    public String getStartedLast() {
        return startedLast;
    }

    public void setStartedLast(String startedLast) {
        this.startedLast = startedLast;
    }

    public String getModifiedFirst() {
        return modifiedFirst;
    }

    public void setModifiedFirst(String modifiedFirst) {
        this.modifiedFirst = modifiedFirst;
    }

    public String getModifiedLast() {
        return modifiedLast;
    }

    public void setModifiedLast(String modifiedLast) {
        this.modifiedLast = modifiedLast;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getPartCriticalityDesc() {
        return partCriticalityDesc;
    }

    public void setPartCriticalityDesc(String partCriticalityDesc) {
        this.partCriticalityDesc = partCriticalityDesc;
    }

    public String getFinalQry() {
        return finalQry;
    }

    public void setFinalQry(String finalQry) {
        this.finalQry = finalQry;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getReceiptNum() {
        return receiptNum;
    }

    public void setReceiptNum(String receiptNum) {
        this.receiptNum = receiptNum;
    }
}
