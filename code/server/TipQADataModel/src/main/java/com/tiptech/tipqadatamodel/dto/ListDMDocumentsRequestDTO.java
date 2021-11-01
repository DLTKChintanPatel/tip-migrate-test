// LINT_TAG 3A1D7168647DC127A0ADB116358872FE5E69A8174E28DF87C99664E3218D5E00
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author tab
 */
public class ListDMDocumentsRequestDTO extends BaseRequestDTO {

    private String loginId;
    private Long dmsn;
    private String title;
    private String dmType;
    private String dmCategoryCode;
    private String referenceDocument;
    private String factoryCode;
    private String locationCode;
    private String keyword;
    private Boolean findFillInTemplates;
    private String identifier;
    private String departmentNumber;
    private String programCode;
    private String customer;
    private String partNumber;
    private String assignedTo;
    private String owner;
    private String author;
    private String contract;
    private String project;
    private String priorityRating;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreatedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreatedTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date datePeriodicReviewFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date datePeriodicReviewTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReleasedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReleasedTo;
    private String useCase;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDmType() {
        return dmType;
    }

    public void setDmType(String dmType) {
        this.dmType = dmType;
    }

    public String getDmCategoryCode() {
        return dmCategoryCode;
    }

    public void setDmCategoryCode(String dmCategoryCode) {
        this.dmCategoryCode = dmCategoryCode;
    }

    public String getReferenceDocument() {
        return referenceDocument;
    }

    public void setReferenceDocument(String referenceDocument) {
        this.referenceDocument = referenceDocument;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getKeyword() {
        return keyword;
    }

    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }

    public Boolean isFindFillInTemplates() {
        return findFillInTemplates;
    }

    public void setFindFillInTemplates(Boolean findFillInTemplates) {
        this.findFillInTemplates = findFillInTemplates;
    }

    public String getIdentifier() {
        return identifier;
    }

    public void setIdentifier(String identifier) {
        this.identifier = identifier;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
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

    public Date getDatePeriodicReviewFrom() {
        return datePeriodicReviewFrom;
    }

    public void setDatePeriodicReviewFrom(Date datePeriodicReviewFrom) {
        this.datePeriodicReviewFrom = datePeriodicReviewFrom;
    }

    public Date getDatePeriodicReviewTo() {
        return datePeriodicReviewTo;
    }

    public void setDatePeriodicReviewTo(Date datePeriodicReviewTo) {
        this.datePeriodicReviewTo = datePeriodicReviewTo;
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

    public String getUseCase() {
        return useCase;
    }

    public void setUseCase(String useCase) {
        this.useCase = useCase;
    }
    
    
}
