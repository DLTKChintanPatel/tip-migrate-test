// LINT_TAG BA62AAD138FB2B57FD1208720D8604B72F4A781BF9146894B15D1213BF9AB3FB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author CSD5602
 */
public class GtToolFamilyResponseDTO extends BaseDTO { 
    
   private String toolFamily;
     private String toolFamilyDesc;
     private long revision;
     private Long gtGoodCal;
     private Long gtBadCal;
     private Long prcntGoodFreq;
     private Long prcntBadFreq;
     private Long minFreq;
     private Long maxFreq;
     @JsonSerialize(using = UTCDateSerializer.class)
     @JsonDeserialize(using = UTCDateDeserializer.class)
     private Date dateModified;
     private String whoModified;
     private String status;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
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
