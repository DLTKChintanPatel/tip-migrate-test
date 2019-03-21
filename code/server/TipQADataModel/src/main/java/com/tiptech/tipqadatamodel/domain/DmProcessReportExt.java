// LINT_TAG F5C66D6452ECA6BCBEEC88728CF9AA25EA53665D286975F9E497804C8A6C6346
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
public class DmProcessReportExt extends DomainBase {
    private String rptHeader;
    private String businessUnit;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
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
