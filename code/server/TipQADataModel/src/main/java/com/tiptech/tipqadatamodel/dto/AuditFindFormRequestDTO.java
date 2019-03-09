// LINT_TAG AD771139DDFF184F7168635B9E84DD2AF3057AD389F8840B11A4564C83459159
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class AuditFindFormRequestDTO extends BaseRequestDTO{
    private long amsn;
    private String supplier;
    private String factoryCode;
    private String location;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateStartedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateStartedTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)   
    private Date dateCompletedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)   
    private Date dateCompletedTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModifiedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModifiedTo;
    private String customerNumber;
    private String programCode;
    private String project;
    private String partNumber;
    private String commRefNumb;
    private String partGroup;

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setDateStartedFrom(Date dateStartedFrom) {
        this.dateStartedFrom = dateStartedFrom;
    }

    public void setDateStartedTo(Date dateStartedTo) {
        this.dateStartedTo = dateStartedTo;
    }

    public void setDateCompletedFrom(Date dateCompletedFrom) {
        this.dateCompletedFrom = dateCompletedFrom;
    }

    public void setDateCompletedTo(Date dateCompletedTo) {
        this.dateCompletedTo = dateCompletedTo;
    }

    public void setDateModifiedFrom(Date dateModifiedFrom) {
        this.dateModifiedFrom = dateModifiedFrom;
    }

    public void setDateModifiedTo(Date dateModifiedTo) {
        this.dateModifiedTo = dateModifiedTo;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setCommRefNumb(String commRefNumb) {
        this.commRefNumb = commRefNumb;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public long getAmsn() {
        return amsn;
    }

    public String getSupplier() {
        return supplier;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public String getLocation() {
        return location;
    }

    public Date getDateStartedFrom() {
        return dateStartedFrom;
    }

    public Date getDateStartedTo() {
        return dateStartedTo;
    }

    public Date getDateCompletedFrom() {
        return dateCompletedFrom;
    }

    public Date getDateCompletedTo() {
        return dateCompletedTo;
    }

    public Date getDateModifiedFrom() {
        return dateModifiedFrom;
    }

    public Date getDateModifiedTo() {
        return dateModifiedTo;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public String getProgramCode() {
        return programCode;
    }

    public String getProject() {
        return project;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getCommRefNumb() {
        return commRefNumb;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public String getMessage() {
        return message;
    }
}