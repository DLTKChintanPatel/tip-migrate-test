// LINT_TAG E5B26B3248948FBFA721C71D5C2AD040D043464C9BF7F84944FE3F4E5104C6BE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author lgh
 */
public class CaProcessReportTypeRequestDTO extends BaseRequestDTO {

    private String caRptType;

    public String getCaRptType() {
        return caRptType;
    }

    public void setCaRptType(String caRptType) {
        this.caRptType = caRptType;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
