// LINT_TAG A35F2AD4132EEB6CA5578729FEF5B786A94E883FFAFC9090AF61523DBC86A6E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author CSD5602
 */
public class GtToolFamilyRequestDTO extends BaseRequestDTO{
    
    private String toolFamily;
     private String toolFamilyDesc;
     private long revision;
     private Long gtGoodCal;
     private Long gtBadCal;
     private Long prcntGoodFreq;
     private Long prcntBadFreq;
     private Long minFreq;
     private Long maxFreq;
     private Date dateModified;
     private String whoModified;
     private String RStatus;
     private String activateFreqAdj;
     private String reqCalAdjustment;
     private Date gtCronRunDate;
     private String businessUnit;
     private boolean isNew;

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    public String getToolFamilyDesc() {
        return toolFamilyDesc;
    }

    public void setToolFamilyDesc(String toolFamilyDesc) {
        this.toolFamilyDesc = toolFamilyDesc;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Long getGtGoodCal() {
        return gtGoodCal;
    }

    public void setGtGoodCal(Long gtGoodCal) {
        this.gtGoodCal = gtGoodCal;
    }

    public Long getGtBadCal() {
        return gtBadCal;
    }

    public void setGtBadCal(Long gtBadCal) {
        this.gtBadCal = gtBadCal;
    }

    public Long getPrcntGoodFreq() {
        return prcntGoodFreq;
    }

    public void setPrcntGoodFreq(Long prcntGoodFreq) {
        this.prcntGoodFreq = prcntGoodFreq;
    }

    public Long getPrcntBadFreq() {
        return prcntBadFreq;
    }

    public void setPrcntBadFreq(Long prcntBadFreq) {
        this.prcntBadFreq = prcntBadFreq;
    }

    public Long getMinFreq() {
        return minFreq;
    }

    public void setMinFreq(Long minFreq) {
        this.minFreq = minFreq;
    }

    public Long getMaxFreq() {
        return maxFreq;
    }

    public void setMaxFreq(Long maxFreq) {
        this.maxFreq = maxFreq;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    

    public String getActivateFreqAdj() {
        return activateFreqAdj;
    }

    public void setActivateFreqAdj(String activateFreqAdj) {
        this.activateFreqAdj = activateFreqAdj;
    }

    public String getReqCalAdjustment() {
        return reqCalAdjustment;
    }

    public void setReqCalAdjustment(String reqCalAdjustment) {
        this.reqCalAdjustment = reqCalAdjustment;
    }

    public Date getGtCronRunDate() {
        return gtCronRunDate;
    }

    public void setGtCronRunDate(Date gtCronRunDate) {
        this.gtCronRunDate = gtCronRunDate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

   
    
}
