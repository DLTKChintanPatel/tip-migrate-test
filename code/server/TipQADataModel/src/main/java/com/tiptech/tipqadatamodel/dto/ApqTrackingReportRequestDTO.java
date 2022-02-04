// LINT_TAG 81FA7C534F750DF9838A6DE4A112B046E6D4A47250AFB744E16AA2FB8BCB45F2
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class ApqTrackingReportRequestDTO {
    private List<String> apqTypeList;
    private List<String> apqStatusList;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateCreatedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreatedTo;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateDueFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateDueTo;
    private String partBuyer;
    private String planner;
    private String partNumber;
    private String modelNumber;
    private String whoModified;
    private String customer;
    private String supplierNumber;
    private String siteCode;
    private String poNumber;
    private String partCriticalityCode;
    private String commRefNum;
    private String productGroup;
    private String programCode;
    private String salesOrder;
    private String project;
    private String contract;
    private String poLine;
    private String riskAssessmentLevel;
    private String apqDrawNum;
    private String groupBy;
    private String includeInactiveTypes;
    private String isReportTypePDF;
    private String businessUnit;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public List<String> getApqTypeList() {
        return apqTypeList;
    }

    public void setApqTypeList(List<String> apqTypeList) {
        this.apqTypeList = apqTypeList;
    }

    public List<String> getApqStatusList() {
        return apqStatusList;
    }

    public void setApqStatusList(List<String> apqStatusList) {
        this.apqStatusList = apqStatusList;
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

    public Date getDateDueFrom() {
        return dateDueFrom;
    }

    public void setDateDueFrom(Date dateDueFrom) {
        this.dateDueFrom = dateDueFrom;
    }

    public Date getDateDueTo() {
        return dateDueTo;
    }

    public void setDateDueTo(Date dateDueTo) {
        this.dateDueTo = dateDueTo;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getSalesOrder() {
        return salesOrder;
    }

    public void setSalesOrder(String salesOrder) {
        this.salesOrder = salesOrder;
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

    public String getPoLine() {
        return poLine;
    }

    public void setPoLine(String poLine) {
        this.poLine = poLine;
    }

    public String getRiskAssessmentLevel() {
        return riskAssessmentLevel;
    }

    public void setRiskAssessmentLevel(String riskAssessmentLevel) {
        this.riskAssessmentLevel = riskAssessmentLevel;
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public String getIncludeInactiveTypes() {
        return includeInactiveTypes;
    }

    public void setIncludeInactiveTypes(String includeInactiveTypes) {
        this.includeInactiveTypes = includeInactiveTypes;
    }

    public String getIsReportTypePDF() {
        return isReportTypePDF;
    }

    public void setIsReportTypePDF(String isReportTypePDF) {
        this.isReportTypePDF = isReportTypePDF;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getApqDrawNum() {
        return apqDrawNum;
    }

    public void setApqDrawNum(String apqDrawNum) {
        this.apqDrawNum = apqDrawNum;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
