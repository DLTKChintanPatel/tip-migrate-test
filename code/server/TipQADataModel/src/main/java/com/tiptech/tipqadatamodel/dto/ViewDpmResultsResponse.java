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
public class ViewDpmResultsResponse extends GDpmResults{
    private String partGroup;
    private String proprietary;
    private String countryCode;

    public ViewDpmResultsResponse(Object[] element) {
        this.dpmSn = element[0] != null ? ((Number)element[0]).longValue() : 0;
        this.partNumber = (String)element[1];
        this.operationCode = (String)element[2];
        this.calcDate = (Date)element[3];
        this.opportunityQty = element[4] != null? (BigDecimal)element[4] : BigDecimal.ZERO;
        this.defectQty = element[5] != null? (BigDecimal)element[5] : BigDecimal.ZERO;
        this.dpm1 = element[6] != null? (BigDecimal)element[6] : BigDecimal.ZERO;
        this.dpm3 = element[7] != null? (BigDecimal)element[7] : BigDecimal.ZERO;
        this.appliesTo = (String)element[8];
        this.businessUnit = (String)element[9];
        this.partGroup = (String)element[11];
        this.proprietary = (String)element[12];
        this.countryCode = (String)element[13];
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
