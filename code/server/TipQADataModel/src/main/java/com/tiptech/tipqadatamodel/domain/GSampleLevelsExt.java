// LINT_TAG 785C031EB8A504E9482FE5267D023B18E5358140CDEB31AB393C6F27786D7EB0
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
public class GSampleLevelsExt extends DomainBase {
    
    private long GSampleLevelsPk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    private String businessUnit;

    public GSampleLevelsExt() {
    }

    public GSampleLevelsExt(long GSampleLevelsPk, String revisedBy, Date dateRevised, String businessUnit) {
        this.GSampleLevelsPk = GSampleLevelsPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
    }

    public long getGSampleLevelsPk() {
        return GSampleLevelsPk;
    }

    public void setGSampleLevelsPk(long GSampleLevelsPk) {
        this.GSampleLevelsPk = GSampleLevelsPk;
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
