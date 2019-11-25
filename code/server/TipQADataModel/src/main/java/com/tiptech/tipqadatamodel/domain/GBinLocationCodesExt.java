// LINT_TAG 7EB590FB8F2929D93FC42F8BA6D7090BC70AF538425FFDA0A97C4A0C11340A9D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;


public class GBinLocationCodesExt extends DomainBase{
    private long gBinLocationCodesPk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    @JsonIgnore
    private GBinLocationCodes gBinLocationCodes;

    public GBinLocationCodesExt() {
    }

    public GBinLocationCodesExt(long gBinLocationCodesPk, String revisedBy, Date dateRevised) {
        this.gBinLocationCodesPk = gBinLocationCodesPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
    }

    public long getgBinLocationCodesPk() {
        return gBinLocationCodesPk;
    }

    public void setgBinLocationCodesPk(long gBinLocationCodesPk) {
        this.gBinLocationCodesPk = gBinLocationCodesPk;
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

    public GBinLocationCodes getgBinLocationCodes() {
        return gBinLocationCodes;
    }

    public void setgBinLocationCodes(GBinLocationCodes gBinLocationCodes) {
        this.gBinLocationCodes = gBinLocationCodes;
    }
}
