/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
/**
 *
 * @author Dhaivat
 */
public class SFSWorkListQueryRequestDTO{
    
    
    private String partNumber;
    private String workOrder;
    private String workCenter;
    private String currentOperation;
    private String lastOperation;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
    private String dateReleased;
    private String factoryCode;
    private String warehouse;
    private String serialNumber;
    private String workOrderStatus;
    private long maxRecordCount;
    private String businessUnit;
    private String masterBusinessUnit;
    private String projectAccess;
    private String activateProjAccs;
    private Long sigNumOfPrjCh;
    private String inclNullProjects;
    private String loginId;
    
    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getCurrentOperation() {
        return currentOperation;
    }

    public void setCurrentOperation(String currentOperation) {
        this.currentOperation = currentOperation;
    }

    public String getLastOperation() {
        return lastOperation;
    }

    public void setLastOperation(String lastOperation) {
        this.lastOperation = lastOperation;
    }

    public String getDateReleased() {
        return dateReleased;
    }

    public void setDateReleased(String dateReleased) {
        this.dateReleased = dateReleased;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public long getMaxRecordCount() {
        return maxRecordCount;
    }

    public void setMaxRecordCount(long maxRecordCount) {
        this.maxRecordCount = maxRecordCount;
    }
    
    public String getProjectAccess() {
        return projectAccess;
    }

    public void setProjectAccess(String projectAccess) {
        this.projectAccess = projectAccess;
    }

    public String getActivateProjAccs() {
        return activateProjAccs;
    }

    public void setActivateProjAccs(String activateProjAccs) {
        this.activateProjAccs = activateProjAccs;
    }

    public Long getSigNumOfPrjCh() {
        return sigNumOfPrjCh;
    }

    public void setSigNumOfPrjCh(Long sigNumOfPrjCh) {
        this.sigNumOfPrjCh = sigNumOfPrjCh;
    }

    public String getInclNullProjects() {
        return inclNullProjects;
    }

    public void setInclNullProjects(String inclNullProjects) {
        this.inclNullProjects = inclNullProjects;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
}
