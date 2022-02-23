// LINT_TAG 96F9F5F8BBD93539D7E7D2BDFED87F04B8845E342207BF7AA0FE1F4B2485CC3D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author rahman
 */
public class NcListingReportRequestDTO {
    private String businessUnit;
    private String ncNumber;
    private String ncPn;
    private String ncCommodity;
    private String ncLocation;
    private String ncWhoResp;
    private String ncDeptResp;
    private String ncReceivernumber;
    private String ncPo;
    private Long ncLn;
    private String ncSupplier;
    private String ncFactoryCode;
    private String customerNumber;
    private String ncContract;
    private String ncProject;
    private String ncPriority;
    private String ncProgramcode;
    private String workOrder;
    private String workCenter;
    private String groupBy;
    private Date dateCreatedFrom; 
    private Date dateCreatedTo;
    private List<String> ncStatus;
    private List<String> ncTypes;
    private boolean showSqlQuery;
    private boolean withInactiveTypes;
    private boolean withLineAndDesc;
    private boolean isReportTypePDF;
    Map<String, Set<String>> supplierSiteCodeMap;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcCommodity() {
        return ncCommodity;
    }

    public void setNcCommodity(String ncCommodity) {
        this.ncCommodity = ncCommodity;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcDeptResp() {
        return ncDeptResp;
    }

    public void setNcDeptResp(String ncDeptResp) {
        this.ncDeptResp = ncDeptResp;
    }

    public String getNcReceivernumber() {
        return ncReceivernumber;
    }

    public void setNcReceivernumber(String ncReceivernumber) {
        this.ncReceivernumber = ncReceivernumber;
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

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public String getNcFactoryCode() {
        return ncFactoryCode;
    }

    public void setNcFactoryCode(String ncFactoryCode) {
        this.ncFactoryCode = ncFactoryCode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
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

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public Date getDateCreatedFrom() {
        return dateCreatedFrom;
    }

    public void setDateCreatedFrom(Date dateCreatedFrom) {
        this.dateCreatedFrom = dateCreatedFrom;
    }

    public Date getDateCreatedTo() {
        return dateCreatedTo;
    }

    public void setDateCreatedTo(Date dateCreatedTo) {
        this.dateCreatedTo = dateCreatedTo;
    }

    public List<String> getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(List<String> ncStatus) {
        this.ncStatus = ncStatus;
    }

    public List<String> getNcTypes() {
        return ncTypes;
    }

    public void setNcTypes(List<String> ncTypes) {
        this.ncTypes = ncTypes;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    public boolean isWithInactiveTypes() {
        return withInactiveTypes;
    }

    public void setWithInactiveTypes(boolean withInactiveTypes) {
        this.withInactiveTypes = withInactiveTypes;
    }

    public boolean isWithLineAndDesc() {
        return withLineAndDesc;
    }

    public void setWithLineAndDesc(boolean withLineAndDesc) {
        this.withLineAndDesc = withLineAndDesc;
    }

    public boolean isIsReportTypePDF() {
        return isReportTypePDF;
    }

    public void setIsReportTypePDF(boolean isReportTypePDF) {
        this.isReportTypePDF = isReportTypePDF;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
