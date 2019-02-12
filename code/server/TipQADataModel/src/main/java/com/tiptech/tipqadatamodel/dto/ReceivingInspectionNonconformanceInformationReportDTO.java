// LINT_TAG A742EA98494599BCA97F0EFDDC3143CE8568BD6B124CBC28143BF95EEB2680CB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class ReceivingInspectionNonconformanceInformationReportDTO extends BaseDTO {

    private String ncStatus;
    private String ncNumber;
    private BigDecimal modLinkSn;
    private BigDecimal ncQtyNc;
    private String modLinkFrom;
    private String businessUnit;

    public ReceivingInspectionNonconformanceInformationReportDTO() {

    }

    public ReceivingInspectionNonconformanceInformationReportDTO(Object[] element) {

        this.ncStatus = (String) element[0];
        this.ncNumber = (String) element[1];
        this.modLinkSn = (BigDecimal) element[2];
        this.ncQtyNc = (BigDecimal) element[3];
        this.modLinkFrom = (String) element[4];
        this.businessUnit = (String) element[5];

    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public BigDecimal getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(BigDecimal modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

}
