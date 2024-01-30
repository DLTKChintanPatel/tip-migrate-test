// LINT_TAG 8102510A68826BE901637930584C461119F5947BF5C92C4C9960D89BF5D377B0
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
public class AmApprovalRequestDTO extends RequestDTO {

    private Long amsn;
    private String businessUnit;
    private String auditApproved;
    private String whoApproved;

    public AmApprovalRequestDTO() {
    }

    public Long getAmsn() {
        return amsn;
    }

    public void setAmsn(Long amsn) {
        this.amsn = amsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAuditApproved() {
        return auditApproved;
    }

    public void setAuditApproved(String auditApproved) {
        this.auditApproved = auditApproved;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getAmsn() == null || getAmsn() < 1) {
            message = addMessage(message, "\nAMSN : ");
            message.append(getAmsn());
        }
        if(!"T".equals(getAuditApproved()) && !"F".equals(getAuditApproved())) {
            message = addMessage(message, "\nAudit Approved : ");
            message.append(getAuditApproved());
        }
        return message;
    }
}
