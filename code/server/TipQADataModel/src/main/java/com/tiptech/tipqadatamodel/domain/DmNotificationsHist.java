// LINT_TAG 3CA44925E799D31698750AE9E6C54A156ACD22023245F762FF3EB4E85E0C303D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author CSD5601
 */
@Entity
@Table(name = "DM_NOTIFICATIONS_HIST")
public class DmNotificationsHist {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "DM_NOTIFICATIONS_HIST_PK")
    private long dmNotificationsHistPk;
     @Column(name = "DMSN", nullable = false)
     private long dmsn;
     @Column(name = "APPROVAL_GROUP", length = 8)
     private String approvalGroup;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @Column(name = "REVISION")
     private long revision;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     @Column(name = "NEXT_ESC_DATE", length = 7)
     private Date nextEscDate;
     @Column(name = "LAST_ESC_LOGINID", length = 8)
     private String lastEscLoginid;
     @Column(name = "DOC_VIEWED_DATE", length = 7)
     private Date docReviewDate;
     @Column(name = "DOC_REV", length = 5)
     private String docRev;
     @Transient
     private String Status;
     @Column(name = "DOC_VIEWED", length = 1)
     private String isVerified;
     @Column(name = "DM_NOTIFICATIONS_PK", nullable = false)
     private long dmNotificationsPk;

    @Column(name = "SUPPLIER_NUMBER", length = 30)
    private String supplier;

    @Column(name = "SUPPLIER_SITE_CODE", length = 15)
    private String siteCode;

    @Column(name = "CUSTOMER_NUMBER", length = 30)
    private String customer;

    public DmNotificationsHist() {
    }
    
     public DmNotificationsHist( long dmsn, String approvalGroup, String businessUnit) {
       this.dmNotificationsPk = dmNotificationsPk;
       this.dmsn = dmsn;
       this.approvalGroup = approvalGroup;
       this.businessUnit = businessUnit;
    }
     
     public DmNotificationsHist(long dmsn, String approvalGroup, String businessUnit, long revision, Date nextEscDate, String lastEscLoginid, Date docReviewDate, String docRev, String Status, String isVerified,long dmNotificationsPk) {
        this.dmNotificationsPk = dmNotificationsPk;
        this.dmsn = dmsn;
        this.approvalGroup = approvalGroup;
        this.businessUnit = businessUnit;
        this.revision = revision;
        this.nextEscDate = nextEscDate;
        this.lastEscLoginid = lastEscLoginid;
        this.docReviewDate = docReviewDate;
        this.docRev = docRev;
        this.Status = Status;
        this.isVerified = isVerified;
        this.dmNotificationsPk=dmNotificationsPk;
    }

    public long getDmNotificationsHistPk() {
        return dmNotificationsHistPk;
    }

    public void setDmNotificationsHistPk(long dmNotificationsHistPk) {
        this.dmNotificationsHistPk = dmNotificationsHistPk;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public Date getDocReviewDate() {
        return docReviewDate;
    }

    public void setDocReviewDate(Date docReviewDate) {
        this.docReviewDate = docReviewDate;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getStatus() {
        return Status;
    }

    public void setStatus(String Status) {
        this.Status = Status;
    }

    public String getIsVerified() {
        return isVerified;
    }

    public void setIsVerified(String isVerified) {
        this.isVerified = isVerified;
    }

    public long getDmNotificationsPk() {
        return dmNotificationsPk;
    }

    public void setDmNotificationsPk(long dmNotificationsPk) {
        this.dmNotificationsPk = dmNotificationsPk;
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

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }
}