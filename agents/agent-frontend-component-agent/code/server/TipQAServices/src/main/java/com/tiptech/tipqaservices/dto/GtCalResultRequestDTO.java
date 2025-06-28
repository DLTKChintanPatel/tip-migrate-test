// LINT_TAG 88F59FAA77AD29062F9006BFD25FAF33BBE5C1B2E38E05F574D9DD007E36A3D2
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
    private String labelType;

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

    public String getLabelType() {
        return labelType;
    }

    public void setLabelType(String labelType) {
        this.labelType = labelType;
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
