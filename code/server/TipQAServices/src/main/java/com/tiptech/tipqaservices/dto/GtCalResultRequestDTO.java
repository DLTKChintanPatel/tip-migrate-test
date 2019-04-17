// LINT_TAG 18EAC19696186AFB3528672528DA8486AA486F34A779A8BBE13A9A67B606E064
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class GtCalResultRequestDTO extends RequestDTO {

    private Long gtsn;
    private String businessUnit;

    public GtCalResultRequestDTO() {
    }

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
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
        if(getGtsn() == null || getGtsn() < 1) {
            message = addMessage(message, "\nGTSN : ");
            message.append(getGtsn());
        }
        return message;
    }
}
