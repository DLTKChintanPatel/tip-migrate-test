// LINT_TAG 544314CF08E8E6D0E27CE8BD8FF41884A308EC85B405F1DA438DD7C94E0EE773

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

public class StgReceiver extends StgMasterBase {
    private long receiverId;
    private String receiverNum;
    private String partNumber;
    private String partRevision;
    private String supplier;
    private String manufacturer;
    private String project;
    private String poNumber;
    private Long lineNumber;
    private String commRefNum;
    private String hostOrderNumber;
    private String inspRequired;
    private BigDecimal lotQty;
    @JsonSerialize(using = UTCDateSerializer.class)
    private Date dateRec;
    @JsonSerialize(using = UTCDateSerializer.class)
    private Date dueDate;
    private BigDecimal purchPrice;
    private String factoryCode;
    private String location;
    private String warehouse;
    @JsonSerialize(using = UTCDateSerializer.class)
    private Date dateCompleted;
    private String partBuyer;
    private Long hostPoKey;
    private String siteCode;
    private String unitOfMeasure;
    private String inspPriority;
    private String mfgPartNumber;
    private String supplierPartNumber;
    private Long receiptLine;
    private String customerNumber;
    private long attachmentGrp;
    private String attachmentOnlyUpdate;
    private Long releaseNum;
    private String receiptNum;
    private String inspOrigin;
    private String transactionType;
    private String parentTransactionId;
    private String lotNumber;
    private Long shipmentNum;
    private String workOrder;
    private Long stepOrder;
    private String stepOrderDesc;
    private Long projectId;
    private Long taskId;
    private String custom1;
    private String custom2;
    private String custom3;
    private String inspectionStatusCode;
    private String partGroup;
    private String purchasingUom;
    private String isSerialControlled;
    private String isTraceableControlled;

    private String country;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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

    public Long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(Long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }

    public long getReceiverId() {
        return receiverId;
    }

    public void setReceiverId(long receiverId) {
        this.receiverId = receiverId;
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

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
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

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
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

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public BigDecimal getPurchPrice() {
        return purchPrice;
    }

    public void setPurchPrice(BigDecimal purchPrice) {
        this.purchPrice = purchPrice;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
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

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public Long getHostPoKey() {
        return hostPoKey;
    }

    public void setHostPoKey(Long hostPoKey) {
        this.hostPoKey = hostPoKey;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getInspPriority() {
        return inspPriority;
    }

    public void setInspPriority(String inspPriority) {
        this.inspPriority = inspPriority;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public Long getReceiptLine() {
        return receiptLine;
    }

    public void setReceiptLine(Long receiptLine) {
        this.receiptLine = receiptLine;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getAttachmentOnlyUpdate() {
        return attachmentOnlyUpdate;
    }

    public void setAttachmentOnlyUpdate(String attachmentOnlyUpdate) {
        this.attachmentOnlyUpdate = attachmentOnlyUpdate;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getReceiptNum() {
        return receiptNum;
    }

    public void setReceiptNum(String receiptNum) {
        this.receiptNum = receiptNum;
    }

    public String getInspOrigin() {
        return inspOrigin;
    }

    public void setInspOrigin(String inspOrigin) {
        this.inspOrigin = inspOrigin;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getParentTransactionId() {
        return parentTransactionId;
    }

    public void setParentTransactionId(String parentTransactionId) {
        this.parentTransactionId = parentTransactionId;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getCustom1() {
        return custom1;
    }

    public void setCustom1(String custom1) {
        this.custom1 = custom1;
    }

    public String getCustom2() {
        return custom2;
    }

    public void setCustom2(String custom2) {
        this.custom2 = custom2;
    }

    public String getCustom3() {
        return custom3;
    }

    public void setCustom3(String custom3) {
        this.custom3 = custom3;
    }

    public String getInspectionStatusCode() {
        return inspectionStatusCode;
    }

    public void setInspectionStatusCode(String inspectionStatusCode) {
        this.inspectionStatusCode = inspectionStatusCode;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getPurchasingUom() {
        return purchasingUom;
    }

    public void setPurchasingUom(String purchasingUom) {
        this.purchasingUom = purchasingUom;
    }

    public String getIsSerialControlled() {
        return isSerialControlled;
    }

    public void setIsSerialControlled(String isSerialControlled) {
        this.isSerialControlled = isSerialControlled;
    }

    public String getIsTraceableControlled() {
        return isTraceableControlled;
    }

    public void setIsTraceableControlled(String isTraceableControlled) {
        this.isTraceableControlled = isTraceableControlled;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    @Override
    public String toString() {
        return "StgReceiver{" +
                "receiverId=" + receiverId +
                ", receiverNum='" + receiverNum + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", supplier='" + supplier + '\'' +
                ", manufacturer='" + manufacturer + '\'' +
                ", project='" + project + '\'' +
                ", poNumber='" + poNumber + '\'' +
                ", lineNumber=" + lineNumber +
                ", commRefNum='" + commRefNum + '\'' +
                ", hostOrderNumber='" + hostOrderNumber + '\'' +
                ", inspRequired='" + inspRequired + '\'' +
                ", lotQty=" + lotQty +
                ", dateRec=" + dateRec +
                ", dueDate=" + dueDate +
                ", purchPrice=" + purchPrice +
                ", factoryCode='" + factoryCode + '\'' +
                ", location='" + location + '\'' +
                ", warehouse='" + warehouse + '\'' +
                ", dateCompleted=" + dateCompleted +
                ", partBuyer='" + partBuyer + '\'' +
                ", hostPoKey=" + hostPoKey +
                ", siteCode='" + siteCode + '\'' +
                ", unitOfMeasure='" + unitOfMeasure + '\'' +
                ", inspPriority='" + inspPriority + '\'' +
                ", mfgPartNumber='" + mfgPartNumber + '\'' +
                ", supplierPartNumber='" + supplierPartNumber + '\'' +
                ", receiptLine=" + receiptLine +
                ", customerNumber='" + customerNumber + '\'' +
                ", attachmentGrp=" + attachmentGrp +
                ", attachmentOnlyUpdate='" + attachmentOnlyUpdate + '\'' +
                ", releaseNum=" + releaseNum +
                ", receiptNum='" + receiptNum + '\'' +
                ", inspOrigin='" + inspOrigin + '\'' +
                ", transactionType='" + transactionType + '\'' +
                ", parentTransactionId='" + parentTransactionId + '\'' +
                ", lotNumber='" + lotNumber + '\'' +
                ", shipmentNum=" + shipmentNum +
                ", workOrder='" + workOrder + '\'' +
                ", stepOrder=" + stepOrder +
                ", stepOrderDesc='" + stepOrderDesc + '\'' +
                ", projectId=" + projectId +
                ", taskId=" + taskId +
                ", custom1='" + custom1 + '\'' +
                ", custom2='" + custom2 + '\'' +
                ", custom3='" + custom3 + '\'' +
                ", inspectionStatusCode='" + inspectionStatusCode + '\'' +
                ", partGroup='" + partGroup + '\'' +
                '}';
    }

}
