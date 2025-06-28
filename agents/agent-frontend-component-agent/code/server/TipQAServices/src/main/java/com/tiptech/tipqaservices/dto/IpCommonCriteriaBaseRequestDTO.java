// LINT_TAG 59FAC6697A2DD36E7A5F04E75FB001E8AE2135AA3BB058099CD2C6F88C013B7A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

/**
 *
 * @author Dhaivat
 */
public class IpCommonCriteriaBaseRequestDTO{
    private String critCode;
    private String businessUnit;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || StringHelper.isNullorEmpty(this.getCritCode())) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() + "\nCritCode:" +getCritCode();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
}
