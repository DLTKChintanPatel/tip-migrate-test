// LINT_TAG EE73A7D07E2DF47FB7ADFBDFDDFA13BC8955AECBA423EF64A542207FC0AE6AED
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
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Dhaivat
 */
@IdClass(AmCommToCritHistId.class)
@Entity
@Table(name = "AM_COMM_TO_CRIT_HIST")
public class AmCommToCritHist extends DomainBase {
     @Id
     @Column(name = "COMM_REF_NUM", nullable = false, length = 81)
     private String commRefNum;
     @Id
     @Column(name = "CRIT_CODE", nullable = false, length = 20)
     private String critCode;
     @Column(name = "CRIT_CODE_ORDER")
     private Long critCodeOrder;
     @Id
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @Column(name = "ORIG_BUSINESS_UNIT", nullable = false, length = 3)
     private String origBusinessUnit;
     @Column(name = "WHO_MODIFIED", length = 8)
     private String whoModified;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     @Id
     @Column(name = "DATE_MODIFIED")
     private Date dateModified;
     @Column(name = "R_STATUS", length = 1)
     private String rStatus;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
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

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }
     
     
}