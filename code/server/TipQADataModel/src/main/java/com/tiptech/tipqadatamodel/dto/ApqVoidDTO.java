// LINT_TAG 967E69165D836B9ED1722611C3A529B3874A85A58154BC17A3E186898F85B303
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

    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateModified;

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
}
