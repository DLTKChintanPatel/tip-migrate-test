/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class InternalCustSerialNumRelQueryRequestDTO extends BaseRequestDTO{
    private String operator;
    private String internalSerialNumber;
    private String assignRevision;
    private String partNumber;
    private String endUsePartModelNumber;
    private String workOrder;
    private String customerSerialNumber;
    private String salesOrderNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfOperationFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfOperationTo;
    private String assetIdentifier;
    private String assetNumber;
    private String project;
    private String contract;
    private Long contractLine;
    private String customer;
    private String lastOperation;
    private String locationCode;
    private Long stepOrder;
    private Long subStepOrder;
    private String itemTypeE;
    private String itemTypeM;
    private String itemTypeP;

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getInternalSerialNumber() {
        return internalSerialNumber;
    }

    public void setInternalSerialNumber(String internalSerialNumber) {
        this.internalSerialNumber = internalSerialNumber;
    }

    public String getAssignRevision() {
        return assignRevision;
    }

    public void setAssignRevision(String assignRevision) {
        this.assignRevision = assignRevision;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getEndUsePartModelNumber() {
        return endUsePartModelNumber;
    }

    public void setEndUsePartModelNumber(String endUsePartModelNumber) {
        this.endUsePartModelNumber = endUsePartModelNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getCustomerSerialNumber() {
        return customerSerialNumber;
    }

    public void setCustomerSerialNumber(String customerSerialNumber) {
        this.customerSerialNumber = customerSerialNumber;
    }

    public String getSalesOrderNumber() {
        return salesOrderNumber;
    }

    public void setSalesOrderNumber(String salesOrderNumber) {
        this.salesOrderNumber = salesOrderNumber;
    }

    public Date getDateOfOperationFrom() {
        return dateOfOperationFrom;
    }

    public void setDateOfOperationFrom(Date dateOfOperationFrom) {
        this.dateOfOperationFrom = dateOfOperationFrom;
    }

    public Date getDateOfOperationTo() {
        return dateOfOperationTo;
    }

    public void setDateOfOperationTo(Date dateOfOperationTo) {
        this.dateOfOperationTo = dateOfOperationTo;
    }

    public String getAssetIdentifier() {
        return assetIdentifier;
    }

    public void setAssetIdentifier(String assetIdentifier) {
        this.assetIdentifier = assetIdentifier;
    }

    public String getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(String assetNumber) {
        this.assetNumber = assetNumber;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public Long getContractLine() {
        return contractLine;
    }

    public void setContractLine(Long contractLine) {
        this.contractLine = contractLine;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getLastOperation() {
        return lastOperation;
    }

    public void setLastOperation(String lastOperation) {
        this.lastOperation = lastOperation;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getItemTypeE() {
        return itemTypeE;
    }

    public void setItemTypeE(String itemTypeE) {
        this.itemTypeE = itemTypeE;
    }

    public String getItemTypeM() {
        return itemTypeM;
    }

    public void setItemTypeM(String itemTypeM) {
        this.itemTypeM = itemTypeM;
    }

    public String getItemTypeP() {
        return itemTypeP;
    }

    public void setItemTypeP(String itemTypeP) {
        this.itemTypeP = itemTypeP;
    }
    
    
}
