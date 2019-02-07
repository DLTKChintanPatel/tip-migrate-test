// LINT_TAG 1EBA63341E9EDF1C0F87EDEA550F8AF9FC8C2CC8313166DFD7E6B3D50441DBF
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
public class RiMasterRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;
    private String use; // one of A(utoSample), F(irstReceipt), S(kiplot)

    public RiMasterRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getUse() {
        return use;
    }

    public void setUse(String use) {
        this.use = use;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == null || getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        if(StringUtils.isEmpty(getUse())) {
            message = addMessage(message, "\nUse : ");
            message.append(getUse());
        }
        return message;
    }

    @Override
    public String toString() {
        return "RiMasterRequestDTO{" + "businessUnit=" + businessUnit + ", risn=" + risn + ", use=" + use + '}';
    }

}
