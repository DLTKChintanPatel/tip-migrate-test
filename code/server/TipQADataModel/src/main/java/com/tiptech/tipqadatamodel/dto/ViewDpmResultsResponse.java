/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDpmResults;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class ViewDpmResultsResponse extends GDpmResults {
    private String partGroup;
    private String proprietary;
    private String countryCode;

    // Even though this constructor does not show any usage, it is actually being used with hibernate nativequery.
    // See class usage to all usages.
    public ViewDpmResultsResponse(BigDecimal dpmSn, String partNumber, String operationCode, Date calcDate, BigDecimal opportunityQty, BigDecimal defectQty, BigDecimal dpm1, BigDecimal dpm3, String appliesTo, String bu, BigDecimal GDpmResultsPk, String partGroup, String proprietary, String countryCode) {
        this.dpmSn = dpmSn.longValue();
        this.partNumber = partNumber;
        this.operationCode = operationCode;
        this.calcDate = calcDate;
        this.opportunityQty = opportunityQty != null ? opportunityQty : BigDecimal.ZERO;
        this.defectQty = defectQty != null ? defectQty : BigDecimal.ZERO;
        this.dpm1 = dpm1 != null ? dpm1 : BigDecimal.ZERO;
        this.dpm3 = dpm3 != null ? dpm3 : BigDecimal.ZERO;
        this.appliesTo = appliesTo;
        this.businessUnit = bu;
        this.GDpmResultsPk = GDpmResultsPk.longValue();
        this.partGroup = partGroup;
        this.proprietary = proprietary;
        this.countryCode = countryCode;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }
}
