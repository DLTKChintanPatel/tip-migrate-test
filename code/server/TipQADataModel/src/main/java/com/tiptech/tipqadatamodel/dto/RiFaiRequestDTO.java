// LINT_TAG F3407C02611CFF86691F14FC6F6E869DCEF305EF7845100ECD22C8544DA8A7E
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
 * @author Anand
 */
public class RiFaiRequestDTO extends BaseDTO{
    
    private String partNumber;
    private String partRevision;
    private String manufacturer;
    private String VNumber;
    private String siteCode;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date firstDate;
    private String partType;
    private String faiType;
    private String reviewedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date reviewDate;
    private String faiOrgCode;
    private String poNumber;
    private Long risn;
    private String faiComplete;
    private String completedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    private String hardCopy;
     private String businessUnit;

    public String getPartNumber() {
        return partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public String getVNumber() {
        return VNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public Date getFirstDate() {
        return firstDate;
    }

    public String getPartType() {
        return partType;
    }

    public String getFaiType() {
        return faiType;
    }

    public String getReviewedBy() {
        return reviewedBy;
    }

    public Date getReviewDate() {
        return reviewDate;
    }

    public String getFaiOrgCode() {
        return faiOrgCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public Long getRisn() {
        return risn;
    }

    public String getFaiComplete() {
        return faiComplete;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public String getHardCopy() {
        return hardCopy;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
