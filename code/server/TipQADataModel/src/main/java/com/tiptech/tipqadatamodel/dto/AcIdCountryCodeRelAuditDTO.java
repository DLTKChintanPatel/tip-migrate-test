// LINT_TAG 574EA4E945525BB3CBC67FABE0C113A4B5BBA85B5B5596067723AB72CFD7749A
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class AcIdCountryCodeRelAuditDTO {
    private long acIdCntryCodeRelAuditPk;
    private String loginid;
    private String countryCode;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String recordStatus;
    private String countryName;
    
    public AcIdCountryCodeRelAuditDTO() {
        
    }
    
    public AcIdCountryCodeRelAuditDTO(Object[] element) {
        this.loginid = (String)element[0];
        this.countryCode = (String)element[1];
        this.dateModified = (Date)element[2];
        this.whoModified = (String)element[3];
        this.recordStatus = (String)element[4];
        this.acIdCntryCodeRelAuditPk = ((Number)element[5]).longValue();
//        this.countryName = (String)element[6];
    }

    public void setAcIdCntryCodeRelAuditPk(long acIdCntryCodeRelAuditPk) {
        this.acIdCntryCodeRelAuditPk = acIdCntryCodeRelAuditPk;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }

    public void setCountryName(String countryName) {
        this.countryName = countryName;
    }

    public long getAcIdCntryCodeRelAuditPk() {
        return acIdCntryCodeRelAuditPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public String getCountryName() {
        return countryName;
    }
}
