// LINT_TAG 746223EA86BC4CA32F8F401A3D6876B24DEA13620E247FB99A6F89F276B441EF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class FindCustomElementsRequestDTO {
    
    private String label;
    private String elementType;
    private String businessUnit;
    private String appliesToOperation;
    private String appliesToNc;
    private String appliesToRi;
    private String appliesToIp;
    private String appliesToCh;

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getElementType() {
        return elementType;
    }

    public void setElementType(String elementType) {
        this.elementType = elementType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }    

    public String getAppliesToOperation() {
        return appliesToOperation;
    }

    public void setAppliesToOperation(String appliesToOperation) {
        this.appliesToOperation = appliesToOperation;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToCh() {
        return appliesToCh;
    }

    public void setAppliesToCh(String appliesToCh) {
        this.appliesToCh = appliesToCh;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (StringHelper.isNullorEmpty(getBusinessUnit())) {
            String message = "Custom Element find request expects a value for the following : \nReceived the values :"
                    +"\nBusiness Unit : "+getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
