// LINT_TAG 830EC5680A5B0312B7E37680B77C6546683E80A5319B5935B4490A105ECA2A43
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
public class SaveSourceInspectionRowRequestDTO extends UserLoginResponseDTO {

    private long risn;
    private boolean isCompleting;
    private boolean isSaving;
    private boolean isCriteriaRowSaving;
    private String inspStatus;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal qtyMrb;
    private String whoModified;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateModified;
    //private long revision;
    private String hostOrderNumber;
    private List<SiInspectionSaveCritDTO> riCrit;
    private List<SiSerialNumberSaveDTO> serialNumbers;
    private String inspBy;
    private String supplier;
    private String isInspectorRemarksRevised;
    private String inspectorRemarks;
    private String isInspectorRemarksAttachmentRevised;
    private long inspectorRemarksAttachmentGrp;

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

    public String getIsInspectorRemarksRevised() {
        return isInspectorRemarksRevised;
    }

    public void setIsInspectorRemarksRevised(String isInspectorRemarksRevised) {
        this.isInspectorRemarksRevised = isInspectorRemarksRevised;
    }

    public String getInspectorRemarks() {
        return inspectorRemarks;
    }

    public void setInspectorRemarks(String inspectorRemarks) {
        this.inspectorRemarks = inspectorRemarks;
    }

    public long getInspectorRemarksAttachmentGrp() {
        return inspectorRemarksAttachmentGrp;
    }

    public void setInspectorRemarksAttachmentGrp(long inspectorRemarksAttachmentGrp) {
        this.inspectorRemarksAttachmentGrp = inspectorRemarksAttachmentGrp;
    }

    public String getIsInspectorRemarksAttachmentRevised() {
        return isInspectorRemarksAttachmentRevised;
    }

    public void setIsInspectorRemarksAttachmentRevised(String isInspectorRemarksAttachmentRevised) {
        this.isInspectorRemarksAttachmentRevised = isInspectorRemarksAttachmentRevised;
    }
    
    @Override
    public String toString() {
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n risn : ")
                .append(this.risn)
                .append("/n isCompleting : ")
                .append(this.isCompleting)
                .append("/n isSaving : ")
                .append(this.isSaving)
                .append("/n isCriteriaRowSaving : ")
                .append(this.isCriteriaRowSaving)
                .append("/n inspStatus : ")
                .append(this.inspStatus)
                .append("/n qtyAccepted : ")
                .append(this.qtyAccepted)
                .append("/n qtyRejected : ")
                .append(this.qtyRejected)
                .append("/n qtyMrb : ")
                .append(this.qtyMrb)
                .append("/n whoModified : ")
                .append(this.whoModified)
                .append("/n dateModified : ")
                .append(this.dateModified)
                .append("/n hostOrderNumber : ")
                .append(this.hostOrderNumber)
                .append("/n ipCrit size : ")
                .append(this.riCrit.size())
                .append("/n serialNumbers size : ")
                .append(this.serialNumbers.size())
                .append("/n inspBy : ")
                .append(this.inspBy);

        return strBu.toString();
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Save Source Inspection Row request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
