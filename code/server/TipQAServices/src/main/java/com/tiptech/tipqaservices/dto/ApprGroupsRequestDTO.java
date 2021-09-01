// LINT_TAG 38EE0FF21E71376F3382790F4038D051EB2BCAF50385DA033600F83447A254A3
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
    private boolean approval;
    private boolean beingUpdatedFormAgent;
    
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

    public boolean isApproval() {
        return approval;
    }

    public void setApproval(boolean approval) {
        this.approval = approval;
    }

    public boolean getBeingUpdatedFormAgent() {
        return beingUpdatedFormAgent;
    }

    public void setBeingUpdatedFormAgent(boolean beingUpdatedFormAgent) {
        this.beingUpdatedFormAgent = beingUpdatedFormAgent;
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
