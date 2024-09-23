// LINT_TAG 79F8BE2590A10E2014E9E38532FDEF01B5849A20C5E26737506A98CDD7DF0645
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRel;


/**
 *
 * @author rs
 */
public class DmCustomersDTO extends GCustomer{
    private long GDmCustomerRelPk;
    private long dmDocumentPk;
    private long customerPk;
    private long siteId;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String address1;
    private String address2;
    private String address3;
    private String address4;
    private String state;
    private String institution;

    private String notification;

    public DmCustomersDTO() {
    }

    public DmCustomersDTO(GDmCustomerRel temp){
        this.dmDocumentPk = temp.getDmDocumentPk();
        this.siteId = temp.getSiteId();
        this.whoModified = temp.getWhoModified();
        this.dateModified = temp.getDateModified();
        this.businessUnit = temp.getBusinessUnit();
        this.setGCustomerPk(temp.getgCustomerPk());
        this.setNotification(temp.getNotification());
        this.setCustomerNumber(temp.getCustomer());
    }

    public DmCustomersDTO(Object[] temp) { 
        this.dmDocumentPk = ((BigDecimal)temp[0]).longValue();
        this.siteId = ((BigDecimal)temp[1]).longValue();
        this.whoModified = (String) temp[2];
        this.dateModified = (Date) temp[3];
        this.businessUnit = (String) temp[4];
        this.setCustomerNumber((String) temp[5]);
        this.setCustomerName((String) temp[6]);
        this.setHostCustomerId((String) temp[7]);
        this.setRStatus((String) temp[8]);
        this.setAppliesToFracas((String) temp[9]);
        this.setDateLastLogin((Date) temp[10]);
        this.setIssuingAgencyCode((String) temp[11]);
        this.setEnterpriseIdentifier((String) temp[12]);
        this.setHostMrpType((String) temp[13]);
        this.setHostOrganization((String) temp[14]);
        this.setHostLastImportDate((Date) temp[15]);
        this.setGCustomerPk(((BigDecimal)temp[16]).longValue());
        this.institution = (String) temp[17];
        this.state = (String) temp[18];
        this.address1 = (String) temp[19];
        this.address2 = (String) temp[20];
        this.address3 = (String) temp[21];
        this.address4 = (String) temp[22];
        this.setNotification((String) temp[23]);
    }

    public long getGDmCustomerRelPk() {
        return GDmCustomerRelPk;
    }

    public void setGDmCustomerRelPk(long GDmCustomerRelPk) {
        this.GDmCustomerRelPk = GDmCustomerRelPk;
    }

    public long getDmDocumentPk() {
        return dmDocumentPk;
    }

    public void setDmDocumentPk(long dmDocumentPk) {
        this.dmDocumentPk = dmDocumentPk;
    }

    public long getCustomerPk() {
        return customerPk;
    }

    public void setCustomerPk(long customerPk) {
        this.customerPk = customerPk;
    }

    public long getSiteId() {
        return siteId;
    }

    public void setSiteId(long siteId) {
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

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getInstitution() {
        return institution;
    }

    public void setInstitution(String institution) {
        this.institution = institution;
    }

    public String getNotification() {
        return notification;
    }

    public void setNotification(String notification) {
        this.notification = notification;
    }

    @Override
    public String toString() {
        return "DmCustomersDTO{" +
                "GDmCustomerRelPk=" + GDmCustomerRelPk +
                ", dmDocumentPk=" + dmDocumentPk +
                ", customerPk=" + customerPk +
                ", siteId=" + siteId +
                ", businessUnit='" + businessUnit + '\'' +
                ", whoModified='" + whoModified + '\'' +
                ", dateModified=" + dateModified +
                ", address1='" + address1 + '\'' +
                ", address2='" + address2 + '\'' +
                ", address3='" + address3 + '\'' +
                ", address4='" + address4 + '\'' +
                ", state='" + state + '\'' +
                ", institution='" + institution + '\'' +
                ", notification='" + notification + '\'' +
                '}';
    }
}
