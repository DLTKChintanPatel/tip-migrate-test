// LINT_TAG D0EEC03F06A3C778BC92CE59D783A75AE2A686C29AF9022EDE0678D63021CBBE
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
public class ApprGroupsRequestDTO extends RequestDTO {
    private String approvalGroup;
    private String businessUnit;
    private String groupName;
    private String forceLoginidUse;
    private String sendReminderEmail;
    private String RStatus;
    private String module;
    
    public ApprGroupsRequestDTO() {}

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public String getForceLoginidUse() {
        return forceLoginidUse;
    }

    public void setForceLoginidUse(String forceLoginidUse) {
        this.forceLoginidUse = forceLoginidUse;
    }

    public String getSendReminderEmail() {
        return sendReminderEmail;
    }

    public void setSendReminderEmail(String sendReminderEmail) {
        this.sendReminderEmail = sendReminderEmail;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }
}
