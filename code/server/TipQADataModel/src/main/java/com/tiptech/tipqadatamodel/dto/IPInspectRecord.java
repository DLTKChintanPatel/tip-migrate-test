// LINT_TAG A57AC09BBC2D01D4FE6B8AEDE10FC74604EEBFB72792F0440358A93EFFD23322
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Paul
 */
public class IPInspectRecord {

    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date dateInsp;
    private String workOrder;
    private String partNumber;
    private String partDesc;
    private String partRevision;
    private String partCriticalityCode;
    private String partCriticalityDesc;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String programCode;
    private String workCenter;
    private BigDecimal lotQty;
    private String commRefNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date orderDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dueDate;
    private String location;
    private String project;
    private String contract;
    private String factoryCode;
    private String drawingRev;
    private String iptype;
    private String partGroup;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyScrap;
    private BigDecimal qtyMrb;
    private String country;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateCompleted;
    private String hostOrderNumber;
    private Long ipsn;
    private String inspStatus;
    private String currentOperation;
    private String currentOperDesc;
    private String drawingNumber;
    private String supplierPartNumber;
    private String mfgProcessRef;
    private String mfgPartNumber;
    private String partPlanner;
    private String isKeyDataModified;
    private String checkedOut;
    private String checkedOutBy;
    private String copiedOffline;
    private String warehouse;
    private String reinspect;
    private String startedBy;
    private String inspBy;
    private String fracasIdentifier;
    private String productGroup;
    private String productSubgroup;
    private String workSupervisor;
    private String salesOrderNumber;
    private String salesOrderLineNumber;
    private String customerNumber;
    private String customerName;
    private String hostOrganization;
    private String typeCode;
    private String isSerialized;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date dateModified;
    private String whoModified;
    private Long revision;
    private Long ipRecordPk;
    private Long typeRev;
    private String fromHost;
    private String serializedFrmHst;
    private String isLotControlled;
    private Long lotResultMtsn;
    private String rStatus;
    private Long attachmentGrp;
    private String usedInZ14Samp;
    private String businessUnit;
    private String usedIn1916Samp;
    private String supplier;
    private String additionalChanges;
    private Long origLotQty;
    private String processCode;
    private List<CustomDataDTO> additionalFields;
    private List<String> attachFileNames;
    private String lotResultText;
    private String comments;
    private Long auditCommentsMtsn;
    private String projectDesc;
    private String compositeKey;
    private Long totalCount;

    @JsonIgnore
    private List<MemoTextForReportDTO> lotResultContent;

    public IPInspectRecord () {}

    public Long getOrigLotQty() {
        return origLotQty;
    }

    public void setOrigLotQty(Long origLotQty) {
        this.origLotQty = origLotQty;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getAdditionalChanges() {
        return additionalChanges;
    }

    public void setAdditionalChanges(String additionalChanges) {
        this.additionalChanges = additionalChanges;
    }

    public Date getDateInsp () {
        return dateInsp;
    }

    public void setDateInsp ( Date dateInsp ) {
        this.dateInsp = dateInsp;
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getPartDesc () {
        return partDesc;
    }

    public void setPartDesc ( String partDesc ) {
        this.partDesc = partDesc;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public String getPartCriticalityCode () {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode ( String partCriticalityCode ) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getPartCriticalityDesc () {
        return partCriticalityDesc;
    }

    public void setPartCriticalityDesc ( String partCriticalityDesc ) {
        this.partCriticalityDesc = partCriticalityDesc;
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder () {
        return stepOrder;
    }

    public void setStepOrder ( Long stepOrder ) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub () {
        return stepOrderSub;
    }

    public void setStepOrderSub ( Long stepOrderSub ) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getProgramCode () {
        return programCode;
    }

    public void setProgramCode ( String programCode ) {
        this.programCode = programCode;
    }

    public String getWorkCenter () {
        return workCenter;
    }

    public void setWorkCenter ( String workCenter ) {
        this.workCenter = workCenter;
    }

    public BigDecimal getLotQty () {
        return lotQty;
    }

    public void setLotQty ( BigDecimal lotQty ) {
        this.lotQty = lotQty;
    }

    public String getCommRefNum () {
        return commRefNum;
    }

    public void setCommRefNum ( String commRefNum ) {
        this.commRefNum = commRefNum;
    }

    public Date getOrderDate () {
        return orderDate;
    }

    public void setOrderDate ( Date orderDate ) {
        this.orderDate = orderDate;
    }

    public Date getDueDate () {
        return dueDate;
    }

    public void setDueDate ( Date dueDate ) {
        this.dueDate = dueDate;
    }

    public String getLocation () {
        return location;
    }

    public void setLocation ( String location ) {
        this.location = location;
    }

    public String getProject () {
        return project;
    }

    public void setProject ( String project ) {
        this.project = project;
    }

    public String getContract () {
        return contract;
    }

    public void setContract ( String contract ) {
        this.contract = contract;
    }

    public String getFactoryCode () {
        return factoryCode;
    }

    public void setFactoryCode ( String factoryCode ) {
        this.factoryCode = factoryCode;
    }

    public String getDrawingRev () {
        return drawingRev;
    }

    public void setDrawingRev ( String drawingRev ) {
        this.drawingRev = drawingRev;
    }

    public String getIptype () {
        return iptype;
    }

    public void setIptype ( String iptype ) {
        this.iptype = iptype;
    }

    public String getPartGroup () {
        return partGroup;
    }

    public void setPartGroup ( String partGroup ) {
        this.partGroup = partGroup;
    }

    public BigDecimal getQtyAccepted () {
        return qtyAccepted;
    }

    public void setQtyAccepted ( BigDecimal qtyAccepted ) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyScrap () {
        return qtyScrap;
    }

    public void setQtyScrap ( BigDecimal qtyScrap ) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getQtyMrb () {
        return qtyMrb;
    }

    public void setQtyMrb ( BigDecimal qtyMrb ) {
        this.qtyMrb = qtyMrb;
    }

    public String getCountry () {
        return country;
    }

    public void setCountry ( String country ) {
        this.country = country;
    }

    public Date getDateCompleted () {
        return dateCompleted;
    }

    public void setDateCompleted ( Date dateCompleted ) {
        this.dateCompleted = dateCompleted;
    }

    public String getHostOrderNumber () {
        return hostOrderNumber;
    }

    public void setHostOrderNumber ( String hostOrderNumber ) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public Long getIpsn () {
        return ipsn;
    }

    public void setIpsn ( Long ipsn ) {
        this.ipsn = ipsn;
    }

    public String getInspStatus () {
        return inspStatus;
    }

    public void setInspStatus ( String inspStatus ) {
        this.inspStatus = inspStatus;
    }

    public String getCurrentOperation () {
        return currentOperation;
    }

    public void setCurrentOperation ( String currentOperation ) {
        this.currentOperation = currentOperation;
    }

    public String getCurrentOperDesc () {
        return currentOperDesc;
    }

    public void setCurrentOperDesc ( String currentOperDesc ) {
        this.currentOperDesc = currentOperDesc;
    }

    public String getDrawingNumber () {
        return drawingNumber;
    }

    public void setDrawingNumber ( String drawingNumber ) {
        this.drawingNumber = drawingNumber;
    }

    public String getSupplierPartNumber () {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber ( String supplierPartNumber ) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public String getMfgProcessRef () {
        return mfgProcessRef;
    }

    public void setMfgProcessRef ( String mfgProcessRef ) {
        this.mfgProcessRef = mfgProcessRef;
    }

    public String getMfgPartNumber () {
        return mfgPartNumber;
    }

    public void setMfgPartNumber ( String mfgPartNumber ) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getPartPlanner () {
        return partPlanner;
    }

    public void setPartPlanner ( String partPlanner ) {
        this.partPlanner = partPlanner;
    }

    public String getIsKeyDataModified () {
        return isKeyDataModified;
    }

    public void setIsKeyDataModified ( String isKeyDataModified ) {
        this.isKeyDataModified = isKeyDataModified;
    }

    public String getCheckedOut () {
        return checkedOut;
    }

    public void setCheckedOut ( String checkedOut ) {
        this.checkedOut = checkedOut;
    }

    public String getCheckedOutBy () {
        return checkedOutBy;
    }

    public void setCheckedOutBy ( String checkedOutBy ) {
        this.checkedOutBy = checkedOutBy;
    }

    public String getCopiedOffline () {
        return copiedOffline;
    }

    public void setCopiedOffline ( String copiedOffline ) {
        this.copiedOffline = copiedOffline;
    }

    public String getWarehouse () {
        return warehouse;
    }

    public void setWarehouse ( String warehouse ) {
        this.warehouse = warehouse;
    }

    public String getReinspect () {
        return reinspect;
    }

    public void setReinspect ( String reinspect ) {
        this.reinspect = reinspect;
    }

    public String getStartedBy () {
        return startedBy;
    }

    public void setStartedBy ( String startedBy ) {
        this.startedBy = startedBy;
    }

    public String getInspBy () {
        return inspBy;
    }

    public void setInspBy ( String inspBy ) {
        this.inspBy = inspBy;
    }

    public String getFracasIdentifier () {
        return fracasIdentifier;
    }

    public void setFracasIdentifier ( String fracasIdentifier ) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public String getProductGroup () {
        return productGroup;
    }

    public void setProductGroup ( String productGroup ) {
        this.productGroup = productGroup;
    }

    public String getProductSubgroup () {
        return productSubgroup;
    }

    public void setProductSubgroup ( String productSubgroup ) {
        this.productSubgroup = productSubgroup;
    }

    public String getWorkSupervisor () {
        return workSupervisor;
    }

    public void setWorkSupervisor ( String workSupervisor ) {
        this.workSupervisor = workSupervisor;
    }

    public String getSalesOrderNumber () {
        return salesOrderNumber;
    }

    public void setSalesOrderNumber ( String salesOrderNumber ) {
        this.salesOrderNumber = salesOrderNumber;
    }

    public String getSalesOrderLineNumber () {
        return salesOrderLineNumber;
    }

    public void setSalesOrderLineNumber ( String salesOrderLineNumber ) {
        this.salesOrderLineNumber = salesOrderLineNumber;
    }

    public String getCustomerNumber () {
        return customerNumber;
    }

    public void setCustomerNumber ( String customerNumber ) {
        this.customerNumber = customerNumber;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getHostOrganization () {
        return hostOrganization;
    }

    public void setHostOrganization ( String hostOrganization ) {
        this.hostOrganization = hostOrganization;
    }

    public String getTypeCode () {
        return typeCode;
    }

    public void setTypeCode ( String typeCode ) {
        this.typeCode = typeCode;
    }

    public String getIsSerialized () {
        return isSerialized;
    }

    public void setIsSerialized ( String isSerialized ) {
        this.isSerialized = isSerialized;
    }

    public Date getDateModified () {
        return dateModified;
    }

    public void setDateModified ( Date dateModified ) {
        this.dateModified = dateModified;
    }

    public String getWhoModified () {
        return whoModified;
    }

    public void setWhoModified ( String whoModified ) {
        this.whoModified = whoModified;
    }

    public Long getRevision () {
        return revision;
    }

    public void setRevision ( Long revision ) {
        this.revision = revision;
    }

    public Long getIpRecordPk () {
        return ipRecordPk;
    }

    public void setIpRecordPk ( Long ipRecordPk ) {
        this.ipRecordPk = ipRecordPk;
    }

    public Long getAttachmentGrp () {
        return attachmentGrp;
    }

    public void setAttachmentGrp ( Long attachmentGrp ) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getFromHost () {
        return fromHost;
    }

    public void setFromHost ( String fromHost ) {
        this.fromHost = fromHost;
    }

    public String getIsLotControlled () {
        return isLotControlled;
    }

    public void setIsLotControlled ( String isLotControlled ) {
        this.isLotControlled = isLotControlled;
    }

    public Long getLotResultMtsn () {
        return lotResultMtsn;
    }

    public void setLotResultMtsn ( Long lotResultMtsn ) {
        this.lotResultMtsn = lotResultMtsn;
    }

    public String getSerializedFrmHst () {
        return serializedFrmHst;
    }

    public void setSerializedFrmHst ( String serializedFrmHst ) {
        this.serializedFrmHst = serializedFrmHst;
    }

    public Long getTypeRev () {
        return typeRev;
    }

    public void setTypeRev ( Long typeRev ) {
        this.typeRev = typeRev;
    }

    public String getUsedInZ14Samp () {
        return usedInZ14Samp;
    }

    public void setUsedInZ14Samp ( String usedInZ14Samp ) {
        this.usedInZ14Samp = usedInZ14Samp;
    }

    public String getrStatus () {
        return rStatus;
    }

    public void setrStatus ( String rStatus ) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getUsedIn1916Samp () {
        return usedIn1916Samp;
    }

    public void setUsedIn1916Samp ( String usedIn1916Samp ) {
        this.usedIn1916Samp = usedIn1916Samp;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
}

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public List<String> getAttachFileNames() {
        return attachFileNames;
    }

    public void setAttachFileNames(List<String> attachFileNames) {
        this.attachFileNames = attachFileNames;
    }

    public String getLotResultText() {
        return lotResultText;
    }

    public void setLotResultText(String lotResultText) {
        this.lotResultText = lotResultText;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public Long getAuditCommentsMtsn() {
        return auditCommentsMtsn;
    }

    public void setAuditCommentsMtsn(Long auditCommentsMtsn) {
        this.auditCommentsMtsn = auditCommentsMtsn;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    public List<MemoTextForReportDTO> getLotResultContent() {
        return lotResultContent;
    }

    public void setLotResultContent(List<MemoTextForReportDTO> lotResultContent) {
        this.lotResultContent = lotResultContent;
    }

    public String getCompositeKey() {
        return compositeKey;
    }

    public void setCompositeKey(String compositeKey) {
        this.compositeKey = compositeKey;
    }

    // Issue 2407204: Optimistic Locking Version Control
    private Long version;

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }

}
