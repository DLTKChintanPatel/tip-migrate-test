/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SaveSourceInspectionRowRequestDTO extends UserLoginResponseDTO{
 
    private long risn;
    private boolean isCompleting;
    private boolean isSaving;
    private boolean isCriteriaRowSaving;
    private String inspStatus;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal qtyMrb;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    //private long revision;
    private String hostOrderNumber;
    private List<SiInspectionSaveCritDTO> riCrit;
    private List<SiSerialNumberSaveDTO> serialNumbers;
    private String inspBy;
    private String supplier;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public boolean isIsCompleting() {
        return isCompleting;
    }

    public void setIsCompleting(boolean isCompleting) {
        this.isCompleting = isCompleting;
    }

    public boolean isIsSaving() {
        return isSaving;
    }

    public void setIsSaving(boolean isSaving) {
        this.isSaving = isSaving;
    }

    public boolean isIsCriteriaRowSaving() {
        return isCriteriaRowSaving;
    }

    public void setIsCriteriaRowSaving(boolean isCriteriaRowSaving) {
        this.isCriteriaRowSaving = isCriteriaRowSaving;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public List<SiInspectionSaveCritDTO> getRiCrit() {
        return riCrit;
    }

    public void setRiCrit(List<SiInspectionSaveCritDTO> riCrit) {
        this.riCrit = riCrit;
    }

    public List<SiSerialNumberSaveDTO> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<SiSerialNumberSaveDTO> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    
}
