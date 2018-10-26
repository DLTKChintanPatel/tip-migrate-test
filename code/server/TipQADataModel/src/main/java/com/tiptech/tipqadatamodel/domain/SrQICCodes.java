// LINT_TAG 6503C99FBCF7A8CA81A50472B7526DCDA6BF72C4FA5960162473134BD9A3E226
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

/**
 *
 * @author Dhaivat
 */
public class SrQICCodes extends DomainBase{
    private long qicCodesPk;
    private String qicCode;
    private String qicDesc;
    private String businessUnit;
    private String rStatus;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    
    public SrQICCodes() {
    }

    public SrQICCodes(long qicCodesPk, String businessUnit) {
        this.qicCodesPk = qicCodesPk;
        this.businessUnit = businessUnit;
    }

    public SrQICCodes(long qicCodesPk, String qicCode, String qicDesc, String businessUnit, String rStatus, String revisedBy, Date dateRevised) {
        this.qicCodesPk = qicCodesPk;
        this.qicCode = qicCode;
        this.qicDesc = qicDesc;
        this.businessUnit = businessUnit;
        this.rStatus = rStatus;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
    }

    public long getQicCodesPk() {
        return qicCodesPk;
    }

    public void setQicCodesPk(long qicCodesPk) {
        this.qicCodesPk = qicCodesPk;
    }

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
    }

    public String getQicDesc() {
        return qicDesc;
    }

    public void setQicDesc(String qicDesc) {
        this.qicDesc = qicDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }
    
    
}
