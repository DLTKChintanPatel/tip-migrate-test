package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class SaveInspectionRowRequestDTO extends UserLoginResponseDTO {

    private long ipsn;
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
    private List<InspectionSaveCritDTO> ipCrit;
    private List<SerialNumberSaveDTO> serialNumbers;
    private String inspBy;

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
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

//    public long getRevision() {
//        return revision;
//    }
//
//    public void setRevision(long revision) {
//        this.revision = revision;
//    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public List<InspectionSaveCritDTO> getIpCrit() {
        return ipCrit;
    }

    public void setIpCrit(List<InspectionSaveCritDTO> ipCrit) {
        this.ipCrit = ipCrit;
    }

    public List<SerialNumberSaveDTO> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<SerialNumberSaveDTO> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }
    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }
    
    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }
    
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(1000)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n ipsn : ")
                .append(this.ipsn)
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
                .append(this.ipCrit != null ? this.ipCrit.size() : "NULL")
                .append("/n serialNumbers size : ")
                .append(this.serialNumbers != null ?this.serialNumbers.size() : "NULL")
                .append("/n inspBy : ")
                .append(this.inspBy);

        if(this.ipCrit !=null && ipCrit.size() > 0) {
            InspectionSaveCritDTO inspSaveCritDTO = null;
            for(int i=0; i<ipCrit.size(); i++) {
                inspSaveCritDTO = ipCrit.get(i);
                strBu.append("/n InspectionSaveCritDTO :" +  i +": ")
                        .append(inspSaveCritDTO.toString());
            }
        }

        if(this.serialNumbers !=null && serialNumbers.size() > 0) {
            SerialNumberSaveDTO serialNumberSaveDTO = null;
            for(int i=0; i<serialNumbers.size(); i++) {
                serialNumberSaveDTO = serialNumbers.get(i);
                strBu.append("/n SerialNumberSaveDTO :" +  i +": ")
                        .append(serialNumberSaveDTO.toString());
            }
        }
        return strBu.toString();
    }
}
