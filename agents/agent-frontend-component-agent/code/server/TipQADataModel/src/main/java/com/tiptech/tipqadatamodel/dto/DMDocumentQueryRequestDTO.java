// LINT_TAG D2C09B64E09BEBD0A3A0BDAFFD4E17C43D0D1A0F43C8AC90C2FEF992DB2A8F67
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author Anand
 */
public class DMDocumentQueryRequestDTO {
    
    private String loginId;
    private String businessUnit;
    private String dmsn;
    private String documentIdentifier;
    private String docTitle;
    private String dmReferenceDoc;
    private String dmTypeCode;
    private String dmCategory;
    private String deptNumber;
    private String assignedTo;
    //customer
    private String docAuthor;
    private String owner;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCreateFrom;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCreateTo;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateReleasedFrom;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateReleasedTo;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date docReviewDateFrom;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date docReviewDateTo;
    private String factoryCode;
    private String location;
    private String programCode;
    private String keyword;
    private String contract;
    private String project;
    private String priorityRating;
    private String isDocSuperseded;
    private String isObsoleteDocument;
    private String isFillInTemplate;
    private String partNumber;
    private String customerNumber;
    private String supplier;
    private String siteCode;
    //show where used
    private String isParentDocument;
    private String isOwnedByParent;
    private String isForAttachmentBar;
    private boolean authenticated;
    private List<String> businessUnits;
    private Map<String, Set<String>> supplierSiteCodeMap;
    private boolean fromDmViewer;

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDmsn() {
        return dmsn;
    }

    public void setDmsn(String dmsn) {
        this.dmsn = dmsn;
    }

    public String getDocumentIdentifier() {
        return documentIdentifier;
    }

    public void setDocumentIdentifier(String documentIdentifier) {
        this.documentIdentifier = documentIdentifier;
    }

    public String getDocTitle() {
        return docTitle;
    }

    public void setDocTitle(String docTitle) {
        this.docTitle = docTitle;
    }

    public String getDmReferenceDoc() {
        return dmReferenceDoc;
    }

    public void setDmReferenceDoc(String dmReferenceDoc) {
        this.dmReferenceDoc = dmReferenceDoc;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getDmCategory() {
        return dmCategory;
    }

    public void setDmCategory(String dmCategory) {
        this.dmCategory = dmCategory;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public String getDocAuthor() {
        return docAuthor;
    }

    public void setDocAuthor(String docAuthor) {
        this.docAuthor = docAuthor;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public Date getDateCreateFrom() {
        return dateCreateFrom;
    }

    public void setDateCreateFrom(Date dateCreateFrom) {
        this.dateCreateFrom = dateCreateFrom;
    }

    public Date getDateCreateTo() {
        return dateCreateTo;
    }

    public void setDateCreateTo(Date dateCreateTo) {
        this.dateCreateTo = dateCreateTo;
    }

    public Date getDateReleasedFrom() {
        return dateReleasedFrom;
    }

    public void setDateReleasedFrom(Date dateReleasedFrom) {
        this.dateReleasedFrom = dateReleasedFrom;
    }

    public Date getDateReleasedTo() {
        return dateReleasedTo;
    }

    public void setDateReleasedTo(Date dateReleasedTo) {
        this.dateReleasedTo = dateReleasedTo;
    }

    public Date getDocReviewDateFrom() {
        return docReviewDateFrom;
    }

    public void setDocReviewDateFrom(Date docReviewDateFrom) {
        this.docReviewDateFrom = docReviewDateFrom;
    }

    public Date getDocReviewDateTo() {
        return docReviewDateTo;
    }

    public void setDocReviewDateTo(Date docReviewDateTo) {
        this.docReviewDateTo = docReviewDateTo;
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

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public String getIsDocSuperseded() {
        return isDocSuperseded;
    }

    public void setIsDocSuperseded(String isDocSuperseded) {
        this.isDocSuperseded = isDocSuperseded;
    }

    public String getIsFillInTemplate() {
        return isFillInTemplate;
    }

    public void setIsFillInTemplate(String isFillInTemplate) {
        this.isFillInTemplate = isFillInTemplate;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getIsParentDocument() {
        return isParentDocument;
    }

    public void setIsParentDocument(String isParentDocument) {
        this.isParentDocument = isParentDocument;
    }

    public String getIsOwnedByParent() {
        return isOwnedByParent;
    }

    public void setIsOwnedByParent(String isOwnedByParent) {
        this.isOwnedByParent = isOwnedByParent;
    }

    public String getIsForAttachmentBar() {
        return isForAttachmentBar;
    }

    public void setIsForAttachmentBar(String isForAttachmentBar) {
        this.isForAttachmentBar = isForAttachmentBar;
    }

    public String getIsObsoleteDocument() {
        return isObsoleteDocument;
    }

    public void setIsObsoleteDocument(String isObsoleteDocument) {
        this.isObsoleteDocument = isObsoleteDocument;
    }

    public boolean isAuthenticated() {
        return authenticated;
    }

    public void setAuthenticated(boolean authenticated) {
        this.authenticated = authenticated;
    }

    public List<String> getBusinessUnits() {
        return businessUnits;
    }

    public void setBusinessUnits(List<String> businessUnits) {
        this.businessUnits = businessUnits;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() { return supplierSiteCodeMap; }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) { this.supplierSiteCodeMap = supplierSiteCodeMap; }


    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null && this.getBusinessUnits().isEmpty()) {
            String message = "DM Document request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
                    //+ ":\nDMSN : " + getDmsn();
                    //+ ":\nSite Code : " + getSiteCode()
                    //+ ":\nSupplier Number : " + getSupplierNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    public String getKeyword() {
        return keyword;
    }

    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }

    public boolean getFromDmViewer() {
        return fromDmViewer;
    }

    public void setFromDmViewer(boolean fromDmViewer) {
        this.fromDmViewer = fromDmViewer;
    }
}
