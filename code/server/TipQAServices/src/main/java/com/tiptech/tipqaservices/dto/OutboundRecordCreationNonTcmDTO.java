// LINT_TAG E4341C085D32775C9DD95FD2C2E20EDFB51E444D6A471D4D265A4DD8F8323833
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.Date;

public class OutboundRecordCreationNonTcmDTO {

    private String subinventory;
    private String unitOfMeasure;
    private String partRevision;
    private String warehouse;
    private String partNumber;
    private String businessUnit;
    private Long projectId;
    private Long taskId;
    private String locatorId;
    private String lotNumber;
    private String serialnum;
    private BigDecimal transactionQuantity;
    private Date expirationDate;
    private String hostOrganization; // it may be of numeric type; but G_HOST_TRANS has the field as alpha and the current G_SN_TRANSACTION has the field as alpha too
    // but as the requirement has G_SN_TRANSACTION.HOST_ORGANIZATION as of type numeric, for safety we should send host organization as string from client side
    private String invAbbr;

    public String getSubinventory() {
        return subinventory;
    }

    public void setSubinventory(String subinventory) {
        this.subinventory = subinventory;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getLocatorId() {
        return locatorId;
    }

    public void setLocatorId(String locatorId) {
        this.locatorId = locatorId;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public BigDecimal getTransactionQuantity() {
        return transactionQuantity;
    }

    public void setTransactionQuantity(BigDecimal transactionQuantity) {
        this.transactionQuantity = transactionQuantity;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Date getExpirationDate() {
        return expirationDate;
    }

    public void setExpirationDate(Date expirationDate) {
        this.expirationDate = expirationDate;
    }

    public String getInvAbbr() {
        return invAbbr;
    }

    public void setInvAbbr(String invAbbr) {
        this.invAbbr = invAbbr;
    }

    @Override
    public String toString() {
        return "OutboundRecordCreationNonTcmDTO{" + "subinventory=" + subinventory + ", unitOfMeasure=" + unitOfMeasure + ", partRevision=" + partRevision + ", warehouse=" + warehouse + ", partNumber=" + partNumber + ", businessUnit=" + businessUnit + ", projectId=" + projectId + ", taskId=" + taskId + ", locatorId=" + locatorId + ", lotNumber=" + lotNumber + ", serialnum=" + serialnum + ", transactionQuantity=" + transactionQuantity + ", expirationDate=" + expirationDate + ", hostOrganization=" + hostOrganization + '}';
    }
    
    
    
}
