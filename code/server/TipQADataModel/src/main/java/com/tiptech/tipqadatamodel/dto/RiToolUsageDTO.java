// LINT_TAG 6BBC49091D43DEAFD9A760D15019AD31D0B40CD9AD1D87DE1386D02DCFDF014B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Anand
 */
public class RiToolUsageDTO extends RequestDTO {

    private long riResultToolUsagePk;
    private long usageSn;
    private long risn;
    private String toolNum;
    private String critCode;
    private String critType;
    private Long critSn;
    private String loginid;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateUsed;
    private String businessUnit;
    private long revision;
    private String reasonModified;
    private String toolNumDesc;
    private String toolFamily;

    public RiToolUsageDTO() {
    }

    public RiToolUsageDTO(Object[] queryResult) {
        this.usageSn = ((BigDecimal)queryResult[0]).longValueExact();;
        this.risn = ((BigDecimal)queryResult[1]).longValueExact();
        this.toolNum = (String)queryResult[2];
        this.critCode = (String)queryResult[3];
        this.critType = (String)queryResult[4];
        if(queryResult[5] != null) {
            this.critSn = ((BigDecimal)queryResult[5]).longValueExact();
        }
        this.loginid = (String)queryResult[6];
        if(queryResult[7] != null) {
            this.dateUsed = (Date)queryResult[7];
        }
        this.businessUnit = (String)queryResult[8];
        this.revision = ((BigDecimal)queryResult[9]).longValueExact();
        this.reasonModified = (String)queryResult[10];
        this.riResultToolUsagePk = ((BigDecimal)queryResult[11]).longValueExact();
        this.toolNumDesc = (String)queryResult[12];
        this.toolFamily = (String) queryResult[13];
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

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        if(StringUtils.isEmpty(getToolNum())) {
            message = addMessage(message, "\nTool Number : ");
            message.append(getToolNum());
        }
        return message;
    }

    @Override
    public String toString() {
        return "RiToolUsageDTO{" + "riResultToolUsagePk=" + riResultToolUsagePk + ", usageSn=" + usageSn + ", risn=" + risn + ", toolNum=" + toolNum + ", critCode=" + critCode + ", critType=" + critType + ", critSn=" + critSn + ", loginid=" + loginid + ", dateUsed=" + dateUsed + ", businessUnit=" + businessUnit + ", revision=" + revision + ", reasonModified=" + reasonModified + ", toolNumDesc=" + toolNumDesc + '}';
    }
    
}
