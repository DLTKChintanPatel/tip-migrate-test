// LINT_TAG E5F67FA52837D7983D29D3A7F590040A693735B836B887FCF224989681A8A318
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author CSD5597
 */
public class GDmCustomerRelResponseDTO {
    
    private BigDecimal GDmCustomerRelPk;
    private BigDecimal dmDocumentPk;
    private BigDecimal siteId;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String customerNumber;
    private String customerName;
    private String institution;
    private String state;
    private String address1;
    private String address2;
    private String address3;
    private String address4;
    
     public GDmCustomerRelResponseDTO(Object[] element) {
        this.GDmCustomerRelPk = (BigDecimal) element[0];
        this.dmDocumentPk = (BigDecimal) element[1];
        this.siteId = (BigDecimal) element[2];
        this.businessUnit = (String) element[3];
        this.whoModified = (String) element[4];
        this.dateModified = (element[5] != null) ? (Date) element[5] : null;
        this.customerNumber = (String) element[6];
        this.institution = (String) element[7];
        this.state = (String) element[8];
        this.address1 = (String) element[9];
        this.address2 = (String) element[10];
        this.address3 = (String) element[11];
        this.address4 = (String) element[12];
    }

    public BigDecimal getGDmCustomerRelPk() {
        return GDmCustomerRelPk;
    }

    public void setGDmCustomerRelPk(BigDecimal GDmCustomerRelPk) {
        this.GDmCustomerRelPk = GDmCustomerRelPk;
    }

    public BigDecimal getDmDocumentPk() {
        return dmDocumentPk;
    }

    public void setDmDocumentPk(BigDecimal dmDocumentPk) {
        this.dmDocumentPk = dmDocumentPk;
    }

    public BigDecimal getSiteId() {
        return siteId;
    }

    public void setSiteId(BigDecimal siteId) {
        this.siteId = siteId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getInstitution() {
        return institution;
    }

    public void setInstitution(String institution) {
        this.institution = institution;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getAddress1() {
        return address1;
    }

    public void setAddress1(String address1) {
        this.address1 = address1;
    }

    public String getAddress2() {
        return address2;
    }

    public void setAddress2(String address2) {
        this.address2 = address2;
    }

    public String getAddress3() {
        return address3;
    }

    public void setAddress3(String address3) {
        this.address3 = address3;
    }

    public String getAddress4() {
        return address4;
    }

    public void setAddress4(String address4) {
        this.address4 = address4;
    }
     
}
