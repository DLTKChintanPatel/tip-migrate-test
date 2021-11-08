// LINT_TAG 7E7F7F2D134544A4193860AB0C682B3EDDA77CB284AEB27B431CFB0F91D31EFF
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
    private boolean beingUpdatedFromAgent;
    private boolean isCreating;
    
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

    public boolean getBeingUpdatedFromAgent() {
        return beingUpdatedFromAgent;
    }

    public void setBeingUpdatedFromAgent(boolean beingUpdatedFromAgent) {
        this.beingUpdatedFromAgent = beingUpdatedFromAgent;
    }
    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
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
