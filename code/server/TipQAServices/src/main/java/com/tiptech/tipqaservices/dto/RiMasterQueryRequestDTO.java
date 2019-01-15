// LINT_TAG 883FE1BB26E64EC8AB7CD97FED92415B3B955D74E3B03D08B5608950F01B8E76
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class RiMasterQueryRequestDTO {
    private String partNumber;
    private String partRev ;
    private String supplier;
    private String siteCode;
    private String manufacturer;
    private String defectLocation;
    private String partFamily;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfFirstReceipt;
    private String partCriticalityCode;
    private String recordUsedInFirstRcptChk;

    private Long lotsSkipped;
    private Long qualificationLots;
    private Long skipLots;
    private Long qualifyingLotsReq;
    private Long overrideNumberOfDays;
    private String reasonChangedSkipLot;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateLastInspected;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateLastSkipped;
    private String recordUsedInSkipLotChk;

    private String currentLevel;
    private String previousLevel;
    private String changeDirection;
    private String revisedBy;
    private String changeSource;
    private String reasonChangedSampling;
    private String currentLevelRevision;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    private String disContSampl;
    private String recordUsedInSampling;
    private String businessUnit;
    private String rStatus;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRev() {
        return partRev;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public Date getDateOfFirstReceipt() {
        return dateOfFirstReceipt;
    }

    public void setDateOfFirstReceipt(Date dateOfFirstReceipt) {
        this.dateOfFirstReceipt = dateOfFirstReceipt;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getRecordUsedInFirstRcptChk() {
        return recordUsedInFirstRcptChk;
    }

    public void setRecordUsedInFirstRcptChk(String recordUsedInFirstRcptChk) {
        this.recordUsedInFirstRcptChk = recordUsedInFirstRcptChk;
    }

    public Long getLotsSkipped() {
        return lotsSkipped;
    }

    public void setLotsSkipped(Long lotsSkipped) {
        this.lotsSkipped = lotsSkipped;
    }

    public Long getQualificationLots() {
        return qualificationLots;
    }

    public void setQualificationLots(Long qualificationLots) {
        this.qualificationLots = qualificationLots;
    }

    public Long getSkipLots() {
        return skipLots;
    }

    public void setSkipLots(Long skipLots) {
        this.skipLots = skipLots;
    }

    public Long getQualifyingLotsReq() {
        return qualifyingLotsReq;
    }

    public void setQualifyingLotsReq(Long qualifyingLotsReq) {
        this.qualifyingLotsReq = qualifyingLotsReq;
    }

    public Long getOverrideNumberOfDays() {
        return overrideNumberOfDays;
    }

    public void setOverrideNumberOfDays(Long overrideNumberOfDays) {
        this.overrideNumberOfDays = overrideNumberOfDays;
    }

    public String getReasonChangedSkipLot() {
        return reasonChangedSkipLot;
    }

    public void setReasonChangedSkipLot(String reasonChangedSkipLot) {
        this.reasonChangedSkipLot = reasonChangedSkipLot;
    }

    public Date getDateLastInspected() {
        return dateLastInspected;
    }

    public void setDateLastInspected(Date dateLastInspected) {
        this.dateLastInspected = dateLastInspected;
    }

    public Date getDateLastSkipped() {
        return dateLastSkipped;
    }

    public void setDateLastSkipped(Date dateLastSkipped) {
        this.dateLastSkipped = dateLastSkipped;
    }

    public String getRecordUsedInSkipLotChk() {
        return recordUsedInSkipLotChk;
    }

    public void setRecordUsedInSkipLotChk(String recordUsedInSkipLotChk) {
        this.recordUsedInSkipLotChk = recordUsedInSkipLotChk;
    }

    public String getCurrentLevel() {
        return currentLevel;
    }

    public void setCurrentLevel(String currentLevel) {
        this.currentLevel = currentLevel;
    }

    public String getPreviousLevel() {
        return previousLevel;
    }

    public void setPreviousLevel(String previousLevel) {
        this.previousLevel = previousLevel;
    }

    public String getChangeDirection() {
        return changeDirection;
    }

    public void setChangeDirection(String changeDirection) {
        this.changeDirection = changeDirection;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getChangeSource() {
        return changeSource;
    }

    public void setChangeSource(String changeSource) {
        this.changeSource = changeSource;
    }

    public String getReasonChangedSampling() {
        return reasonChangedSampling;
    }

    public void setReasonChangedSampling(String reasonChangedSampling) {
        this.reasonChangedSampling = reasonChangedSampling;
    }

    public String getCurrentLevelRevision() {
        return currentLevelRevision;
    }

    public void setCurrentLevelRevision(String currentLevelRevision) {
        this.currentLevelRevision = currentLevelRevision;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getDisContSampl() {
        return disContSampl;
    }

    public void setDisContSampl(String disContSampl) {
        this.disContSampl = disContSampl;
    }

    public String getRecordUsedInSampling() {
        return recordUsedInSampling;
    }

    public void setRecordUsedInSampling(String recordUsedInSampling) {
        this.recordUsedInSampling = recordUsedInSampling;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }
    
    
}
