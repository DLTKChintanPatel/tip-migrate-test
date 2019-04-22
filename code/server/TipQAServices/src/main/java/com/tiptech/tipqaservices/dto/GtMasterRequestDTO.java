// LINT_TAG 2D9A564BB44169C65CBBBE51AC7FD44B97276D5132497CD10C246503B9B8F012
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;


public class GtMasterRequestDTO extends RequestDTO {
    
    private String toolNum;
    private String businessUnit;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getToolNum())) {
            message = addMessage(message, "\nTool Number : ");
            message.append(getToolNum());
        }
        return message;
    }

}
