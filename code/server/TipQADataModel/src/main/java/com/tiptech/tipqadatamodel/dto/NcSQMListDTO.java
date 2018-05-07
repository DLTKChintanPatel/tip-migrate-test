/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class NcSQMListDTO {

    private String siteCode;
    private String ncNumber;
    private String ncType;
    private String ncStatus;
    private String ncPartNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateCreated;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateClosed;
    private String ncSummary;
    private String ncPo;
    private Long ncLn;
    private long ncsn;
    private long ncTypeRev;
    private Boolean isNcViewOnly;
    private String ncWhoResp;
    private Long releaseNum;
    private String ncSupplier;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateCheckedIn;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateCheckedOut;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)     
    private Date dateReleased;
    private String checkedInBy;
    private String checkedOutBy;
    private String releasedBy;
    private String checkedStatus;
    private Boolean physicalAccountability;

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcPartNumber() {
        return ncPartNumber;
    }

    public void setNcPartNumber(String ncPartNumber) {
        this.ncPartNumber = ncPartNumber;
    }

    public Date getNcDateCreated() {
        return ncDateCreated;
    }

    public void setNcDateCreated(Date ncDateCreated) {
        this.ncDateCreated = ncDateCreated;
    }

    public Date getNcDateClosed() {
        return ncDateClosed;
    }

    public void setNcDateClosed(Date ncDateClosed) {
        this.ncDateClosed = ncDateClosed;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public Long getNcLn() {
        return ncLn;
    }

    public void setNcLn(Long ncLn) {
        this.ncLn = ncLn;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public Boolean getIsNcViewOnly() {
        return isNcViewOnly;
    }

    public void setIsNcViewOnly(Boolean isNcViewOnly) {
        this.isNcViewOnly = isNcViewOnly;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }
    
    public Date getDateCheckedIn() {
        return dateCheckedIn;
    }

    public void setDateCheckedIn(Date dateCheckedIn) {
        this.dateCheckedIn = dateCheckedIn;
    }

    public Date getDateCheckedOut() {
        return dateCheckedOut;
    }

    public void setDateCheckedOut(Date dateCheckedOut) {
        this.dateCheckedOut = dateCheckedOut;
    }

    public Date getDateReleased() {
        return dateReleased;
    }

    public void setDateReleased(Date dateReleased) {
        this.dateReleased = dateReleased;
    }

    public String getCheckedInBy() {
        return checkedInBy;
    }

    public void setCheckedInBy(String checkedInBy) {
        this.checkedInBy = checkedInBy;
    }

    public String getCheckedOutBy() {
        return checkedOutBy;
    }

    public void setCheckedOutBy(String checkedOutBy) {
        this.checkedOutBy = checkedOutBy;
    }

    public String getReleasedBy() {
        return releasedBy;
    }

    public void setReleasedBy(String releasedBy) {
        this.releasedBy = releasedBy;
    }

    public String getCheckedStatus() {
        return checkedStatus;
    }

    public void setCheckedStatus(String checkedStatus) {
        this.checkedStatus = checkedStatus;
    }    

    public Boolean getPhysicalAccountability() {
        return physicalAccountability;
    }

    public void setPhysicalAccountability(Boolean physicalAccountability) {
        this.physicalAccountability = physicalAccountability;
    }
    
}
