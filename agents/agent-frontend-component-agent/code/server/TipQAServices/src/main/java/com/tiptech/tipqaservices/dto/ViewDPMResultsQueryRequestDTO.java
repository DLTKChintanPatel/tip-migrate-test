/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class ViewDPMResultsQueryRequestDTO extends BaseRequestDTO{
    private String partNumber;
    private String partGrp;
    private String operationCode;
    private Long opportunities;
    private Long defects;
    private Long onePointDpm;
    private Long threePointDpm;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCalculatedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCalculatedTo;
    private String appliesToAll;
    private String appliesToIp;
    private String appliesToSn;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartGrp() {
        return partGrp;
    }

    public void setPartGrp(String partGrp) {
        this.partGrp = partGrp;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getOpportunities() {
        return opportunities;
    }

    public void setOpportunities(Long opportunities) {
        this.opportunities = opportunities;
    }

    public Long getDefects() {
        return defects;
    }

    public void setDefects(Long defects) {
        this.defects = defects;
    }

    public Long getOnePointDpm() {
        return onePointDpm;
    }

    public void setOnePointDpm(Long onePointDpm) {
        this.onePointDpm = onePointDpm;
    }

    public Long getThreePointDpm() {
        return threePointDpm;
    }

    public void setThreePointDpm(Long threePointDpm) {
        this.threePointDpm = threePointDpm;
    }

    public Date getDateCalculatedFrom() {
        return dateCalculatedFrom;
    }

    public void setDateCalculatedFrom(Date dateCalculatedFrom) {
        this.dateCalculatedFrom = dateCalculatedFrom;
    }

    public Date getDateCalculatedTo() {
        return dateCalculatedTo;
    }

    public void setDateCalculatedTo(Date dateCalculatedTo) {
        this.dateCalculatedTo = dateCalculatedTo;
    }

    public String getAppliesToAll() {
        return appliesToAll;
    }

    public void setAppliesToAll(String appliesToAll) {
        this.appliesToAll = appliesToAll;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToSn() {
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn) {
        this.appliesToSn = appliesToSn;
    }
    
    
}
