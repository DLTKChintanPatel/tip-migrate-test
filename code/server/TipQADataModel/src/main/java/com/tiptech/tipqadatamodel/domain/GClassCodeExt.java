// LINT_TAG D66B13D42BE5C7A0B4D67D0352290AC952593CB7DD0098B2BC4E9F35E3F28810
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
 * @author rs
 */
public class GClassCodeExt extends DomainBase{
    private long GClassCodePk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    private String businessUnit;

    public GClassCodeExt() {
    }

    public GClassCodeExt(long GClassCodePk, String revisedBy, Date dateRevised, String businessUnit) {
        this.GClassCodePk = GClassCodePk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
    }

    public long getGClassCodePk() {
        return GClassCodePk;
    }

    public void setGClassCodePk(long GClassCodePk) {
        this.GClassCodePk = GClassCodePk;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
