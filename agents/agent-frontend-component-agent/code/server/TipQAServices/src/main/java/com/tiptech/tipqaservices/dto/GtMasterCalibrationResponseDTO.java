// LINT_TAG FFDD4837B2A8EAC51DFED5C4F7A8AE61407DA396985B3BCC025EA83E7230398C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtMasterCalibrationResponseDTO extends BaseDTO {

    private String toolNum;
    private String businessUnit;
    private String commRefNum;
    private String calIntOrExt;
    private Long frequency;
    private String frequencyType;
    private Long origFrequency;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lastCalDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date calDueDate;
    private Long calUses;
    private Long totalNumUses;
    private String certificateNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date freqChangeDate;
    private String useAsFreqAdj;
    private String VNumber;
    private String siteCode;
    private BigDecimal calibrationCost;
    private String toolFamily;
    private String passFail;

    /**
     * @return the toolNum
     */
    public String getToolNum() {
        return toolNum;
    }

    /**
     * @param toolNum the toolNum to set
     */
    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the commRefNum
     */
    public String getCommRefNum() {
        return commRefNum;
    }

    /**
     * @param commRefNum the commRefNum to set
     */
    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    /**
     * @return the calIntOrExt
     */
    public String getCalIntOrExt() {
        return calIntOrExt;
    }

    /**
     * @param calIntOrExt the calIntOrExt to set
     */
    public void setCalIntOrExt(String calIntOrExt) {
        this.calIntOrExt = calIntOrExt;
    }

    /**
     * @return the frequency
     */
    public Long getFrequency() {
        return frequency;
    }

    /**
     * @param frequency the frequency to set
     */
    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    /**
     * @return the frequencyType
     */
    public String getFrequencyType() {
        return frequencyType;
    }

    /**
     * @param frequencyType the frequencyType to set
     */
    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    /**
     * @return the origFrequency
     */
    public Long getOrigFrequency() {
        return origFrequency;
    }

    /**
     * @param origFrequency the origFrequency to set
     */
    public void setOrigFrequency(Long origFrequency) {
        this.origFrequency = origFrequency;
    }

    /**
     * @return the lastCalDate
     */
    public Date getLastCalDate() {
        return lastCalDate;
    }

    /**
     * @param lastCalDate the lastCalDate to set
     */
    public void setLastCalDate(Date lastCalDate) {
        this.lastCalDate = lastCalDate;
    }

    /**
     * @return the calDueDate
     */
    public Date getCalDueDate() {
        return calDueDate;
    }

    /**
     * @param calDueDate the calDueDate to set
     */
    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    /**
     * @return the calUses
     */
    public Long getCalUses() {
        return calUses;
    }

    /**
     * @param calUses the calUses to set
     */
    public void setCalUses(Long calUses) {
        this.calUses = calUses;
    }

    /**
     * @return the totalNumUses
     */
    public Long getTotalNumUses() {
        return totalNumUses;
    }

    /**
     * @param totalNumUses the totalNumUses to set
     */
    public void setTotalNumUses(Long totalNumUses) {
        this.totalNumUses = totalNumUses;
    }

    /**
     * @return the certificateNum
     */
    public String getCertificateNum() {
        return certificateNum;
    }

    /**
     * @param certificateNum the certificateNum to set
     */
    public void setCertificateNum(String certificateNum) {
        this.certificateNum = certificateNum;
    }

    /**
     * @return the freqChangeDate
     */
    public Date getFreqChangeDate() {
        return freqChangeDate;
    }

    /**
     * @param freqChangeDate the freqChangeDate to set
     */
    public void setFreqChangeDate(Date freqChangeDate) {
        this.freqChangeDate = freqChangeDate;
    }

    /**
     * @return the useAsFreqAdj
     */
    public String getUseAsFreqAdj() {
        return useAsFreqAdj;
    }

    /**
     * @param useAsFreqAdj the useAsFreqAdj to set
     */
    public void setUseAsFreqAdj(String useAsFreqAdj) {
        this.useAsFreqAdj = useAsFreqAdj;
    }

    /**
     * @return the VNumber
     */
    public String getVNumber() {
        return VNumber;
    }

    /**
     * @param VNumber the VNumber to set
     */
    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    /**
     * @return the siteCode
     */
    public String getSiteCode() {
        return siteCode;
    }

    /**
     * @param siteCode the siteCode to set
     */
    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    /**
     * @return the calibrationCost
     */
    public BigDecimal getCalibrationCost() {
        return calibrationCost;
    }

    /**
     * @param calibrationCost the calibrationCost to set
     */
    public void setCalibrationCost(BigDecimal calibrationCost) {
        this.calibrationCost = calibrationCost;
    }

    /**
     * @return the toolFamily
     */
    public String getToolFamily() {
        return toolFamily;
    }

    /**
     * @param toolFamily the toolFamily to set
     */
    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    /**
     * @return the passFail
     */
    public String getPassFail() {
        return passFail;
    }

    /**
     * @param passFail the passFail to set
     */
    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

}
