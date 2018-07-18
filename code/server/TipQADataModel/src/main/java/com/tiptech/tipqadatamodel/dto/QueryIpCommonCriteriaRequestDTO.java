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
 * @author rs
 */
public class QueryIpCommonCriteriaRequestDTO extends BaseRequestDTO{
    private String critCode;
    private String skillLevel;
    private String defectLocation;
    private String referenceLocation;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date critDate;
    private String whoModified;
    private String critStatus;
    private boolean requireRevision;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public Date getCritDate() {
        return critDate;
    }

    public void setCritDate(Date critDate) {
        this.critDate = critDate;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    
    public String getCritStatus() {
        return critStatus;
    }
    
    public void setCritStatus(String critStatus) {
        this.critStatus = critStatus;
    }

    public boolean isRequireRevision() {
        return requireRevision;
    }

    public void setRequireRevision(boolean requireRevision) {
        this.requireRevision = requireRevision;
    }
    
    public boolean validate() throws Exception {
        if(this.getBusinessUnit() != null && !this.getBusinessUnit().equals("")) {
            return true;
        } else {
            throw new Exception("no businessUnit specified");
        }
    }
}
