// LINT_TAG E6E7B9B91282D357580A5560570845A30E5EDF1AEAF5EE372EB7F203D761D057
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
 * @author Ryali
 */
public class DmTaskCodeRequestDTO extends RequestDTO {
    
     private long dmTaskCodePk;
     private String taskCode;
     private String taskDesc;
     private Long taskPlanMtsn;
     private long attachGrpTaskPlan;
     private String RStatus;
     private String businessUnit;
     private String appliesToDM;
     private String taskPlanCompletion;

    public long getDmTaskCodePk() {
        return dmTaskCodePk;
    }

    public void setDmTaskCodePk(long dmTaskCodePk) {
        this.dmTaskCodePk = dmTaskCodePk;
    }

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
    }

    public String getTaskDesc() {
        return taskDesc;
    }

    public void setTaskDesc(String taskDesc) {
        this.taskDesc = taskDesc;
    }

    public Long getTaskPlanMtsn() {
        return taskPlanMtsn;
    }

    public void setTaskPlanMtsn(Long taskPlanMtsn) {
        this.taskPlanMtsn = taskPlanMtsn;
    }

    public long getAttachGrpTaskPlan() {
        return attachGrpTaskPlan;
    }

    public void setAttachGrpTaskPlan(long attachGrpTaskPlan) {
        this.attachGrpTaskPlan = attachGrpTaskPlan;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToDM() {
        return appliesToDM;
    }

    public void setAppliesToDM(String appliesToDM) {
        this.appliesToDM = appliesToDM;
    }

    public String getTaskPlanCompletion() {
        return taskPlanCompletion;
    }

    public void setTaskPlanCompletion(String taskPlanCompletion) {
        this.taskPlanCompletion = taskPlanCompletion;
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
