// LINT_TAG 290B7CB6F7E29CC973BBFC4DEE2719CEAA89DC45760C818E8CD82DBCE1EDD676
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;


public class ChComplaintFindFormDTO {
    private String chnumber;
    private String chSummary;
    private String customerNumber;
    private String chType;
    private String partNumber;
    private String businessUnit;
    private Date chDateCreat;
    private Date dateModified;
    private String chStatus;
    private BigDecimal chsn;
    
    public ChComplaintFindFormDTO() {
        
    }
    
    public ChComplaintFindFormDTO(Object[] element) {
        this.chnumber = (String)element[0];
        this.chSummary = (String)element[1];
        this.customerNumber = (String)element[2];
        this.chDateCreat = (Date)element[3];
        this.dateModified = (Date)element[4];
        this.chType = (String)element[5];
        this.partNumber = (String)element[6];
        this.businessUnit = (String)element[7];
        this.chStatus = (String) element[8];
        this.chsn = (BigDecimal) element[9];
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public void setChSummary(String chSummary) {
        this.chSummary = chSummary;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setChDateCreat(Date chDateCreat) {
        this.chDateCreat = chDateCreat;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getChnumber() {
        return chnumber;
    }

    public String getChSummary() {
        return chSummary;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public Date getChDateCreat() {
        return chDateCreat;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getChStatus() {
        return chStatus;
    }

    public void setChStatus(String chStatus) {
        this.chStatus = chStatus;
    }

    public BigDecimal getChsn() {
        return chsn;
    }

    public void setChsn(BigDecimal chsn) {
        this.chsn = chsn;
    }
}
