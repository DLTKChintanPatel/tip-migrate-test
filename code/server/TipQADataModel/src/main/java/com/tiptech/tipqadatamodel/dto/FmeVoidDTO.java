// LINT_TAG 17248EBF80AA8CF1DD04657B0C84ABFBF99AC1A3E933D16CD1351EC2EC1F60A7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class FmeVoidDTO extends BaseRequestDTO {

    private long fmesn;
    private String fmenumber;
    private String fmeType;
    private String fmeStatus;
    private String fmePn;
    private String fmePo;
    private String fmeSummary;
    private String fmeWhoResp;
    private String whoModified;
    private String businessUnit;

    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateModified;

    public FmeVoidDTO() {

    }

    public FmeVoidDTO(Object[] item) {
        int i = 0;
        this.fmesn = ((BigDecimal) item[i++]).longValue();
        this.fmenumber = (String) item[i++];
        this.fmeType = (String) item[i++];
        this.fmeStatus = (String) item[i++];
        this.fmePn = (String) item[i++];
        this.fmePo = (String) item[i++];
        this.fmeSummary = (String) item[i++];
        this.fmeWhoResp = (String) item[i++];
        this.whoModified = (String) item[i++];
        this.businessUnit = (String) item[i++];
        this.dateModified = (Date) item[i];
    }

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public String getFmenumber() {
        return fmenumber;
    }

    public void setFmenumber(String fmenumber) {
        this.fmenumber = fmenumber;
    }

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public String getFmeStatus() {
        return fmeStatus;
    }

    public void setFmeStatus(String fmeStatus) {
        this.fmeStatus = fmeStatus;
    }

    public String getFmePn() {
        return fmePn;
    }

    public void setFmePn(String fmePn) {
        this.fmePn = fmePn;
    }

    public String getFmePo() {
        return fmePo;
    }

    public void setFmePo(String fmePo) {
        this.fmePo = fmePo;
    }

    public String getFmeSummary() {
        return fmeSummary;
    }

    public void setFmeSummary(String fmeSummary) {
        this.fmeSummary = fmeSummary;
    }

    public String getFmeWhoResp() {
        return fmeWhoResp;
    }

    public void setFmeWhoResp(String fmeWhoResp) {
        this.fmeWhoResp = fmeWhoResp;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
}
