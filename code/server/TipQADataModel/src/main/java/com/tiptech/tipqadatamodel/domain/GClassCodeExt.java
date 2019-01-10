// LINT_TAG 709B0D138D2388B74F7FBBD456FC666E3FC195AC0BF2DD85B69E454F905D91B4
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
