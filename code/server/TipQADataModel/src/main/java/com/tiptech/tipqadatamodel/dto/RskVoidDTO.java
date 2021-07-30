// LINT_TAG F975EEC48C857395BD44C5F13C1D6DE61577BBCE0B13BAE8677E92CC878ED6A1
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

public class RskVoidDTO extends BaseRequestDTO {

    private long rsksn;
    private String rsknumber;
    private String rskType;
    private String rskStatus;
    private String rskPn;
    private String rskPo;
    private String rskSummary;
    private String rskWhoResp;
    private String whoModified;
    private String businessUnit;

    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateModified;

    public RskVoidDTO() {

    }

    public RskVoidDTO(Object[] item) {
        int i = 0;
        this.rsksn = ((BigDecimal) item[i++]).longValue();
        this.rsknumber = (String) item[i++];
        this.rskType = (String) item[i++];
        this.rskStatus = (String) item[i++];
        this.rskPn = (String) item[i++];
        this.rskPo = (String) item[i++];
        this.rskSummary = (String) item[i++];
        this.rskWhoResp = (String) item[i++];
        this.whoModified = (String) item[i++];
        this.businessUnit = (String) item[i++];
        this.dateModified = (Date) item[i];
    }

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public String getRsknumber() {
        return rsknumber;
    }

    public void setRsknumber(String rsknumber) {
        this.rsknumber = rsknumber;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public String getRskStatus() {
        return rskStatus;
    }

    public void setRskStatus(String rskStatus) {
        this.rskStatus = rskStatus;
    }

    public String getRskPn() {
        return rskPn;
    }

    public void setRskPn(String rskPn) {
        this.rskPn = rskPn;
    }

    public String getRskPo() {
        return rskPo;
    }

    public void setRskPo(String rskPo) {
        this.rskPo = rskPo;
    }

    public String getRskSummary() {
        return rskSummary;
    }

    public void setRskSummary(String rskSummary) {
        this.rskSummary = rskSummary;
    }

    public String getRskWhoResp() {
        return rskWhoResp;
    }

    public void setRskWhoResp(String rskWhoResp) {
        this.rskWhoResp = rskWhoResp;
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
