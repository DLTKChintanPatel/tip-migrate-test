// LINT_TAG 10F787F8CA92BF27714016C04431E98408710357176EBCC1B50E517EFACD3B2F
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
