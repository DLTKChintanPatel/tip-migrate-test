// LINT_TAG D48C11B59E524259A11930A91C3513CE8D7ECA5783871E8CC2EBFA621A70CF11
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author rs
 */
public class FindFormReceiverRequestDTO extends PaginationRequestDTO{
    private String receiverNumber;
    private String partNumber;
    private String poNumber;
    private Long poLineNumber;
    private String supplier;
    private String inspectedBy;
    private String project;
    private Date dateDue;
    private Date dateCompleted;
    private String inspectionRequired;
    private Date dateModified;
    private String partGroup;
    private String commodityCode;
    private String programCode;
    private String partCriticalityCode;
    private String customer;
    private String siteCode;
    private boolean isNotTraceble;
    private boolean isSerialized;
    private boolean isLotControlled;
    private Boolean dateCompletedCheck;

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLineNumber() {
        return poLineNumber;
    }

    public void setPoLineNumber(Long poLineNumber) {
        this.poLineNumber = poLineNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public Date getDateDue() {
        return dateDue;
    }

    public void setDateDue(Date dateDue) {
        this.dateDue = dateDue;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getInspectionRequired() {
        return inspectionRequired;
    }

    public void setInspectionRequired(String inspectionRequired) {
        this.inspectionRequired = inspectionRequired;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public boolean isIsNotTraceble() {
        return isNotTraceble;
    }

    public void setIsNotTraceble(boolean isNotTraceble) {
        this.isNotTraceble = isNotTraceble;
    }

    public boolean isIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(boolean isSerialized) {
        this.isSerialized = isSerialized;
    }

    public boolean isIsLotControlled() {
        return isLotControlled;
    }

    public void setIsLotControlled(boolean isLotControlled) {
        this.isLotControlled = isLotControlled;
    }

    public Boolean getDateCompletedCheck() {
        return dateCompletedCheck;
    }

    public void setDateCompletedCheck(Boolean dateCompletedCheck) {
        this.dateCompletedCheck = dateCompletedCheck;
    }
}
