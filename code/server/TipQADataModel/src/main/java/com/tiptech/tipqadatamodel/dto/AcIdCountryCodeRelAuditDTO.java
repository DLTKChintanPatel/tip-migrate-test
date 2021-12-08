// LINT_TAG FB1F37F82E824660ABEAB8AB0AD10758BA96B3227297CB425B4467C175B2C649
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;


public class AcIdCountryCodeRelAuditDTO {
    private long acIdCntryCodeRelAuditPk;
    private String loginid;
    private String countryCode;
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
