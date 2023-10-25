// LINT_TAG D25A2A54C7D65CDF74F48BFF3B4BDE6E7B9353978485265A1BCB3B2EE3AAFDE2
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class IpToolUsageDTO {   
    private long usageSn;
    private long ipsn;
    private String toolNum;
    private String toolNumDesc;
    private String critCode;
    private String critType;
    private Long critSn;
    private String loginid;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateUsed;
    private String businessUnit;
    private long revision;
    private String reasonModified;    
    private long ipResultToolUsagePk;
    private String toolFamily;
     
    public IpToolUsageDTO(){
        
    }
    
    public IpToolUsageDTO(Object[] queryResult){
        if (queryResult[0] != null){  
            this.usageSn = ((BigDecimal)queryResult[0]).longValueExact();
        }
        if (queryResult[1] != null){
            this.ipsn = ((BigDecimal)queryResult[1]).longValueExact();
        }
        this.toolNum = (String)queryResult[2];
        this.critCode = (String)queryResult[3];
        this.critType = (String)queryResult[4];
        if (queryResult[5] != null){
            this.critSn = ((BigDecimal)queryResult[5]).longValueExact();
        }
        this.loginid = (String)queryResult[6];
        this.dateUsed = (Date)queryResult[7];
        this.businessUnit = (String)queryResult[8];
        if (queryResult[9] != null){
            this.revision = ((BigDecimal)queryResult[9]).longValueExact();
        }
        this.reasonModified = (String)queryResult[10];
        if (queryResult[11] != null){
            this.ipResultToolUsagePk = ((BigDecimal)queryResult[11]).longValueExact();
        }
        this.toolNumDesc = (String)queryResult[12];
        this.toolFamily = (String) queryResult[13];
    }    

    public long getIpResultToolUsagePk() {
        return ipResultToolUsagePk;
    }

    public void setIpResultToolUsagePk(long ipResultToolUsagePk) {
        this.ipResultToolUsagePk = ipResultToolUsagePk;
    }

    public long getUsageSn() {
        return usageSn;
    }

    public void setUsageSn(long usageSn) {
        this.usageSn = usageSn;
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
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
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
    
    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}