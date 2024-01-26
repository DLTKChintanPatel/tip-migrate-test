// LINT_TAG 99497A6A1A4C94D620D8FF6635E5B3363B94DDB892A7E4C5D1318EBEBB86D65E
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

public class CmVoidDTO {

    private long cmsn;
    private String cmnumber;
    private String cmType;
    private Long typeRev;
    private String cmStatus;
    private String cmPn;
    private String cmPo;
    private String cmSummary;
    private String cmWhoResp;
    private String whoModified;
    private String businessUnit;
    private Boolean isCMVoidRecordViewOnly;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;

    public CmVoidDTO() {

    }

    public CmVoidDTO(Object[] item) {
        int i = 0;
        this.cmsn = ((BigDecimal) item[i++]).longValue();
        this.cmnumber = (String) item[i++];
        this.cmType = (String) item[i++];
        this.typeRev = item[i] != null? ((BigDecimal) item[i]).longValue(): 0L;
        i++;
        this.cmStatus = (String) item[i++];
        this.cmPn = (String) item[i++];
        this.cmPo = (String) item[i++];
        this.cmSummary = (String) item[i++];
        this.cmWhoResp = (String) item[i++];
        this.whoModified = (String) item[i++];
        this.businessUnit = (String) item[i++];
        this.dateModified = (Date) item[i];
    }

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getCmnumber() {
        return cmnumber;
    }

    public void setCmnumber(String cmnumber) {
        this.cmnumber = cmnumber;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }

    public String getCmStatus() {
        return cmStatus;
    }

    public void setCmStatus(String cmStatus) {
        this.cmStatus = cmStatus;
    }

    public String getCmPn() {
        return cmPn;
    }

    public void setCmPn(String cmPn) {
        this.cmPn = cmPn;
    }

    public String getCmPo() {
        return cmPo;
    }

    public void setCmPo(String cmPo) {
        this.cmPo = cmPo;
    }

    public String getCmSummary() {
        return cmSummary;
    }

    public void setCmSummary(String cmSummary) {
        this.cmSummary = cmSummary;
    }

    public String getCmWhoResp() {
        return cmWhoResp;
    }

    public void setCmWhoResp(String cmWhoResp) {
        this.cmWhoResp = cmWhoResp;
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

    public Boolean getCMVoidRecordViewOnly() {
        return isCMVoidRecordViewOnly;
    }

    public void setCMVoidRecordViewOnly(Boolean CMVoidRecordViewOnly) {
        isCMVoidRecordViewOnly = CMVoidRecordViewOnly;
    }
}
