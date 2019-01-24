// LINT_TAG 87E1FDBB8B5FF100858D59E718D2408749D3A810CF7B566C08E7D042AB9011BF
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;


public class ChComplaintFindFormDTO {
    private String chnumber;
    private String chSummary;
    private String customerNumber;
    private Date chDateCreat;
    private Date dateModified;
    
    public ChComplaintFindFormDTO() {
        
    }
    
    public ChComplaintFindFormDTO(Object[] element) {
        this.chnumber = (String)element[0];
        this.chSummary = (String)element[1];
        this.customerNumber = (String)element[2];
        this.chDateCreat = (Date)element[3];
        this.dateModified = (Date)element[4];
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
}