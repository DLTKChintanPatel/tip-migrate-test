/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.PurchasingDetailUpdatePo;
import java.util.List;

/**
 * author: mwi
 */

public class PurchasingDetailMassUpdateRequestDTO {
    private List<PurchasingDetailUpdatePo> purchasingDetailRecords;
    private String businessUnit;
    private String masterBusinessUnit;
    private String activateOutboundPoRouting;
    private String newRouteCode;
    private String newInspRequired;
    private String loginId;
    private PurchasingDetailListRequestDTO queryBuilderRequest;

    public List<PurchasingDetailUpdatePo> getPurchasingDetailRecords() {
        return purchasingDetailRecords;
    }

    public void setPurchasingDetailRecords(List<PurchasingDetailUpdatePo> purchasingDetailRecords) {
        this.purchasingDetailRecords = purchasingDetailRecords;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getActivateOutboundPoRouting() {
        return activateOutboundPoRouting;
    }

    public void setActivateOutboundPoRouting(String activateOutboundPoRouting) {
        this.activateOutboundPoRouting = activateOutboundPoRouting;
    }

    public String getNewRouteCode() {
        return newRouteCode;
    }

    public void setNewRouteCode(String newRouteCode) {
        this.newRouteCode = newRouteCode;
    }

    public String getNewInspRequired() {
        return newInspRequired;
    }

    public void setNewInspRequired(String newInspRequired) {
        this.newInspRequired = newInspRequired;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public PurchasingDetailListRequestDTO getQueryBuilderRequest() {
        return queryBuilderRequest;
    }

    public void setQueryBuilderRequest(PurchasingDetailListRequestDTO queryBuilderRequest) {
        this.queryBuilderRequest = queryBuilderRequest;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }
                 
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Purchasing Detail Mass Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
