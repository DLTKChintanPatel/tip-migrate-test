// LINT_TAG 691ADFC00A677F302E3F374E96917BA8557B8F86F0F8CFF30E999D0AA93061D4
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class ChVoidComplaintResponseDTO {

    private long chsn;
    private String businessUnit;
    private String chType;
    private Long chTypeRev;
    private String chStatus;

    private String chnumber;
    private Date chDateAware;
    private String sourceCode;
    private String customerNumber;
    private String customerType;

    private Long casn;
    private String chLetter;
    private String partNumber;
    private String productModelNum;
    private String lotNumber;
    private String serialNum;

    private Date dateOfIncident;

    private Long ncsn;

    public ChVoidComplaintResponseDTO(Object[] element) {
        this.chsn = element[0] == null ? null : ((Number) element[0]).longValue();
        this.businessUnit = (String) element[1];
        this.chType = (String) element[2];
        this.chTypeRev = element[3] == null ? null : (Long) ((Number) element[3]).longValue();
        this.chStatus = (String) element[4];
        this.chnumber = (String) element[5];
        this.chDateAware = (Date) element[6];
        this.sourceCode = (String) element[7];
        this.customerNumber = (String) element[8];
        this.customerType = (String) element[9];
        this.chLetter = (String) element[10];
        this.partNumber = (String) element[11];
        this.lotNumber = (String) element[12];
        this.productModelNum = (String) element[13];
        this.serialNum = (String) element[14];
        this.casn = element[15] == null ? null : (Long) ((Number) element[15]).longValue();
        this.dateOfIncident = (Date) element[16];
        this.ncsn = element[17] == null ? null : (Long) ((Number) element[17]).longValue();
    }

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }

    public Long getChTypeRev() {
        return chTypeRev;
    }

    public void setChTypeRev(Long chTypeRev) {
        this.chTypeRev = chTypeRev;
    }

    public String getChStatus() {
        return chStatus;
    }

    public void setChStatus(String chStatus) {
        this.chStatus = chStatus;
    }

    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public Date getChDateAware() {
        return chDateAware;
    }

    public void setChDateAware(Date chDateAware) {
        this.chDateAware = chDateAware;
    }

    public String getSourceCode() {
        return sourceCode;
    }

    public void setSourceCode(String sourceCode) {
        this.sourceCode = sourceCode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getCustomerType() {
        return customerType;
    }

    public void setCustomerType(String customerType) {
        this.customerType = customerType;
    }

    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getProductModelNum() {
        return productModelNum;
    }

    public void setProductModelNum(String productModelNum) {
        this.productModelNum = productModelNum;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public Date getDateOfIncident() {
        return dateOfIncident;
    }

    public void setDateOfIncident(Date dateOfIncident) {
        this.dateOfIncident = dateOfIncident;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

}
