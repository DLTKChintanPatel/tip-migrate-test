package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;
import static java.util.Objects.isNull;

public class InsertCommonCriteriaRequestDTO {
    private long ipsn;
    private InspectionSaveCritDTO ipCrit;
    private List<SerialNumberSaveDTO> serialNumbers;
    private BigDecimal lotQty;
    private String requireSerialMeasurements;

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }
    
    public InspectionSaveCritDTO getIpCrit() {
        return ipCrit;
    }

    public void setIpCrit(InspectionSaveCritDTO ipCrit) {
        this.ipCrit = ipCrit;
    }

    public List<SerialNumberSaveDTO> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<SerialNumberSaveDTO> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public String getRequireSerialMeasurements() {
        return requireSerialMeasurements;
    }

    public void setRequireSerialMeasurements(String requireSerialMeasurements) {
        this.requireSerialMeasurements = requireSerialMeasurements;
    }
    
    
    
        
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n ipsn : ")
                .append(this.ipsn)
                .append("/n ipCrit.isNewCriteriaRow : ")
                .append(this.ipCrit.isIsNewCriteriaRow())
                .append("/n ipCrit.isNewMeasurement : ")
                .append(this.ipCrit.isIsNewMeasurement())
                .append("/n ipCrit.isTextRevised : ")
                .append(this.ipCrit.isIsTextRevised())
                .append("/n ipCrit.isBlankInstRevised : ")
                .append(this.ipCrit.isIsBlankInstRevised())
                .append("/n ipCrit.isSuppressedCriteriaClearing : ")
                .append(this.ipCrit.isIsSuppressedCriteriaClearing())
                .append("/n serialNumbers size : ")
                .append(this.serialNumbers.size())
                .append("/n lotQty : ")
                .append(this.lotQty)
                .append("/n requireSerialMeasurements : ")
                .append(this.requireSerialMeasurements);
        
            return strBu.toString(); 
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getIpsn() == 0 || isNull(this.getIpsn())) {
            String message = "Insert Common Criteria request expects a value for the following : \nReceived the values :\nIPSN : " + getIpsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
