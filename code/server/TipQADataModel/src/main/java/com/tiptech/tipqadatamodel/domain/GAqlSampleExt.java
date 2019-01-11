// LINT_TAG 36FBC0FCB85856EA37D60750C6AA123FD3733362167B1AA3F765C402D8B916FC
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
public class GAqlSampleExt extends DomainBase {
    
    private long gAqlSamplePk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    private String businessUnit;

    public GAqlSampleExt() {
    }

    public GAqlSampleExt(long gAqlSamplePk, String revisedBy, Date dateRevised, String businessUnit) {
        this.gAqlSamplePk = gAqlSamplePk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
    }

    public long getgAqlSamplePk() {
        return gAqlSamplePk;
    }

    public void setgAqlSamplePk(long gAqlSamplePk) {
        this.gAqlSamplePk = gAqlSamplePk;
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
