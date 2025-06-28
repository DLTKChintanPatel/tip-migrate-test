// LINT_TAG 6DC3642D14F92354F4797B1D099A58302241BAEB080CBC2E5CA11735099733C6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author rs
 */
public class DmProcessReportExt extends DomainBase {
    private String rptHeader;
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String revisedBy;

    public DmProcessReportExt(String rptHeader, String businessUnit, Date dateRevised, String revisedBy) {
        this.rptHeader = rptHeader;
        this.businessUnit = businessUnit;
        this.dateRevised = dateRevised;
        this.revisedBy = revisedBy;
    }

    public DmProcessReportExt() {
    }

    public String getRptHeader() {
        return rptHeader;
    }

    public void setRptHeader(String rptHeader) {
        this.rptHeader = rptHeader;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }
}
