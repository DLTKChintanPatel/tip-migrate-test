/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class RiToolUsageDTO {
   
     private long riResultToolUsagePk;
     private long usageSn;
     private long risn;
     private String toolNum;
     private String critCode;
     private String critType;
     private Long critSn;
     private String loginid;
     private Date dateUsed;
     private String businessUnit;
     private long revision;
     private String reasonModified;

     
    public RiToolUsageDTO(){

    }
    
    public RiToolUsageDTO(Object[] queryResult){
        this.usageSn = ((BigDecimal)queryResult[0]).longValueExact();;
        this.risn = ((BigDecimal)queryResult[1]).longValueExact();
        this.toolNum = (String)queryResult[2];
        this.critCode = (String)queryResult[3];
        this.critType = (String)queryResult[4];
        this.critSn = ((BigDecimal)queryResult[5]).longValueExact();
        this.loginid = (String)queryResult[6];
        this.dateUsed = (Date)queryResult[7];
        this.businessUnit = (String)queryResult[8];
        this.revision = ((BigDecimal)queryResult[9]).longValueExact();
        this.reasonModified = (String)queryResult[10];
        this.riResultToolUsagePk = ((BigDecimal)queryResult[11]).longValueExact();
        //this.toolNumDesc = (String)queryResult[12];
    } 
    
    public long getRiResultToolUsagePk() {
        return riResultToolUsagePk;
    }

    public void setRiResultToolUsagePk(long riResultToolUsagePk) {
        this.riResultToolUsagePk = riResultToolUsagePk;
    }

    public long getUsageSn() {
        return usageSn;
    }

    public void setUsageSn(long usageSn) {
        this.usageSn = usageSn;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public Date getDateUsed() {
        return dateUsed;
    }

    public void setDateUsed(Date dateUsed) {
        this.dateUsed = dateUsed;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
    }
     
     
}
