// LINT_TAG FCEF0532CE67C0CF30F6631A460CF96FB6D19D59468D2767D7C9B43698931330
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;
/**
 *
 * @author habibur
 */
public class StgRepairOrder extends StgMasterBase {
    private Long repairOrderId;
    private String repairNumber;
    private String workOrder;
    private String partNumber;
    private String partRevision;
    private String serialNumber;
    private String problemDescription;
    private String customerNumber;
    private String serviceRequestNumber;
    private String requestType;
    private Date dateCreated;
    private Date dateClosed;
    private Date resolveByDate;
    private Date promiseDate;
    private BigDecimal quantity;
    private String unitOfMeasure;
    private BigDecimal quantityRcvd;
    private BigDecimal quantityShipped;
    private BigDecimal quantityInWip;
    
    public StgRepairOrder(String repairNumber, String workOrder, String partNumber, String partRevision, String serialNumber, String problemDescription, String customerNumber, String serviceRequestNumber, String requestType, Date dateCreated, Date dateClosed, Date resolveByDate, Date promiseDate, BigDecimal quantity, String unitOfMeasure, BigDecimal quantityRcvd, BigDecimal quantityShipped, BigDecimal quantityInWip, String businessUnit, String transType, String rStatus, int errorCode, String errorMsg, String hostOrganization, Date hostLastImportDate, String hostMrpType, Date hostLastModifiedDate) throws SQLException {
        this.repairNumber = repairNumber;
        this.workOrder = workOrder;
        this.partNumber = partNumber;
        this.partRevision = partRevision;
        this.serialNumber = serialNumber;
        this.problemDescription = problemDescription;
        this.customerNumber = customerNumber;
        this.serviceRequestNumber = serviceRequestNumber;
        this.requestType = requestType;
        this.dateCreated = dateCreated;
        this.dateClosed = dateClosed;
        this.resolveByDate = resolveByDate;
        this.promiseDate = promiseDate;
        this.quantity = quantity;
        this.unitOfMeasure = unitOfMeasure;
        this.quantityRcvd = quantityRcvd;
        this.quantityShipped = quantityShipped;
        this.quantityInWip = quantityInWip;
        
        super.setBusinessUnit(businessUnit);
        super.setTransType(transType);
        super.setrStatus(rStatus);
        super.setErrorCode(errorCode);
        super.setErrorMsg(errorMsg);
        super.setHostLastImportDate(hostLastImportDate);
        super.setHostOrganization(hostOrganization);
        super.setHostMrpType(hostMrpType);
        super.setHostLastModifiedDate(hostLastModifiedDate);
    }
    
    public StgRepairOrder(){
        super();
    }
    
    public Long getRepairOrderId() {
        return repairOrderId;
    }

    public void setRepairOrderId(Long repairOrderId) {
        this.repairOrderId = repairOrderId;
    }
    
    public String getRepairNumber() {
        return repairNumber;
    }

    public void setRepairNumber(String repairNumber) {
        this.repairNumber = repairNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getProblemDescription() {
        return problemDescription;
    }

    public void setProblemDescription(String problemDescription) {
        this.problemDescription = problemDescription;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getServiceRequestNumber() {
        return serviceRequestNumber;
    }

    public void setServiceRequestNumber(String serviceRequestNumber) {
        this.serviceRequestNumber = serviceRequestNumber;
    }

    public String getRequestType() {
        return requestType;
    }

    public void setRequestType(String requestType) {
        this.requestType = requestType;
    }

    public Date getDateCreated() {
        return dateCreated;
    }

    public void setDateCreated(Date dateCreated) {
        this.dateCreated = dateCreated;
    }

    public Date getDateClosed() {
        return dateClosed;
    }

    public void setDateClosed(Date dateClosed) {
        this.dateClosed = dateClosed;
    }

    public Date getResolveByDate() {
        return resolveByDate;
    }

    public void setResolveByDate(Date resolveByDate) {
        this.resolveByDate = resolveByDate;
    }

    public Date getPromiseDate() {
        return promiseDate;
    }

    public void setPromiseDate(Date promiseDate) {
        this.promiseDate = promiseDate;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public BigDecimal getQuantityRcvd() {
        return quantityRcvd;
    }

    public void setQuantityRcvd(BigDecimal quantityRcvd) {
        this.quantityRcvd = quantityRcvd;
    }

    public BigDecimal getQuantityShipped() {
        return quantityShipped;
    }

    public void setQuantityShipped(BigDecimal quantityShipped) {
        this.quantityShipped = quantityShipped;
    }

    public BigDecimal getQuantityInWip() {
        return quantityInWip;
    }

    public void setQuantityInWip(BigDecimal quantityInWip) {
        this.quantityInWip = quantityInWip;
    }

    @Override
    public String toString() {
        return "StgRepairOrder{" +
                "repairOrderId=" + repairOrderId +
                ", repairNumber='" + repairNumber + '\'' +
                ", workOrder='" + workOrder + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", serialNumber='" + serialNumber + '\'' +
                ", problemDescription='" + problemDescription + '\'' +
                ", customerNumber='" + customerNumber + '\'' +
                ", serviceRequestNumber='" + serviceRequestNumber + '\'' +
                ", requestType='" + requestType + '\'' +
                ", dateCreated=" + dateCreated +
                ", dateClosed=" + dateClosed +
                ", resolveByDate=" + resolveByDate +
                ", promiseDate=" + promiseDate +
                ", quantity=" + quantity +
                ", unitOfMeasure='" + unitOfMeasure + '\'' +
                ", quantityRcvd=" + quantityRcvd +
                ", quantityShipped=" + quantityShipped +
                ", quantityInWip=" + quantityInWip +
                '}';
    }
}
