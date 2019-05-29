// LINT_TAG 15B04205F8EE4A2FD049B8456B2E06D3DD32DACF4978125F45D32554DA744898
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtCommCodeReponseDTO extends BaseDTO{
    
     private String commRefNum;
     private String commDesc;
     private String appliesToCalibration;
     private String appliesToPm;
     private String status;
     private String businessUnit;
     private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateRevised;

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getCommDesc() {
        return commDesc;
    }

    public void setCommDesc(String commDesc) {
        this.commDesc = commDesc;
    }

    public String getAppliesToCalibration() {
        return appliesToCalibration;
    }

    public void setAppliesToCalibration(String appliesToCalibration) {
        this.appliesToCalibration = appliesToCalibration;
    }

    public String getAppliesToPm() {
        return appliesToPm;
    }

    public void setAppliesToPm(String appliesToPm) {
        this.appliesToPm = appliesToPm;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
     
     
    
}
