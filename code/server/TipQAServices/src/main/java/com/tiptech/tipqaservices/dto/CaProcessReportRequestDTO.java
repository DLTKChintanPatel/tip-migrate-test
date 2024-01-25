// LINT_TAG 19B87695124189CB895B7AD8C647C177BE541A540BC237770B158F96FDFD03E7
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
public class CaProcessReportRequestDTO extends BaseRequestDTO {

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
