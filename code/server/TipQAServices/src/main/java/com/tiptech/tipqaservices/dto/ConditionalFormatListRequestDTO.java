// LINT_TAG 37229F8224C30A974697F4B3332536B90BB85183CF3821582CD48CBE76FD04B5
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
public class ConditionalFormatListRequestDTO extends RequestDTO {

    private String moduleType;

    public ConditionalFormatListRequestDTO() {
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(moduleType)) {
            message = addMessage(message, "\nModule Type : ");
            message.append(moduleType);
        }
        return message;
    }
}
