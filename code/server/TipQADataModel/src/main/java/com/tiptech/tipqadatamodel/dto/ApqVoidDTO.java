// LINT_TAG 593B7EAAE755B39A464B17CC3A69A540D88327FCAE897A60F56557925288A3D8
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

import java.math.BigDecimal;
import java.util.Date;

public class ApqVoidDTO extends BaseRequestDTO {

    private long apqsn;
    private String apqnumber;
    private String apqType;
    private String apqStatus;
    private String apqPn;
    private String apqPo;
    private String apqSummary;
    private String apqWhoResp;
    private String whoModified;
    private String businessUnit;
    private long typeRev;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;

    public ApqVoidDTO() {

    }

    public ApqVoidDTO(Object[] item) {
        int i = 0;
        this.apqsn = ((BigDecimal) item[i++]).longValue();
        this.apqnumber = (String) item[i++];
        this.apqType = (String) item[i++];
        this.apqStatus = (String) item[i++];
        this.apqPn = (String) item[i++];
        this.apqPo = (String) item[i++];
        this.apqSummary = (String) item[i++];
        this.apqWhoResp = (String) item[i++];
        this.whoModified = (String) item[i++];
        this.businessUnit = (String) item[i++];
        this.dateModified = (Date) item[i++];
        this.typeRev = ((BigDecimal) item[i]).longValue();
    }

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public String getApqnumber() {
        return apqnumber;
    }

    public void setApqnumber(String apqnumber) {
        this.apqnumber = apqnumber;
    }

    public String getApqType() {
        return apqType;
    }

    public void setApqType(String apqType) {
        this.apqType = apqType;
    }

    public String getApqStatus() {
        return apqStatus;
    }

    public void setApqStatus(String apqStatus) {
        this.apqStatus = apqStatus;
    }

    public String getApqPn() {
        return apqPn;
    }

    public void setApqPn(String apqPn) {
        this.apqPn = apqPn;
    }

    public String getApqPo() {
        return apqPo;
    }

    public void setApqPo(String apqPo) {
        this.apqPo = apqPo;
    }

    public String getApqSummary() {
        return apqSummary;
    }

    public void setApqSummary(String apqSummary) {
        this.apqSummary = apqSummary;
    }

    public String getApqWhoResp() {
        return apqWhoResp;
    }

    public void setApqWhoResp(String apqWhoResp) {
        this.apqWhoResp = apqWhoResp;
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

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }
}
