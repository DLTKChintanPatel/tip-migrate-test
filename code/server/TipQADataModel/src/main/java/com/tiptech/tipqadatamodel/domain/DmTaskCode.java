// LINT_TAG FCB7233972B4EC46CE79450FE74E44F31E85843E1F3AC4BE2604A31E0C7C159E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Ryali
 */
public class DmTaskCode extends DomainBase {

     private long dmTaskCodePk;
     private String taskCode;
     private String taskDesc;
     private Long taskPlanMtsn;
     private long attachGrpTaskPlan;
     @JsonProperty("RStatus")
     private String RStatus;
     private String businessUnit;
     private String appliesToDM;
     private String taskPlanCompletion;

    public DmTaskCode() {
    }

	
    public DmTaskCode(long dmTaskCodePk, String taskCode, long attachGrpTaskPlan, String RStatus, String businessUnit, String appliesToDM, String taskPlanCompletion) {
        this.dmTaskCodePk = dmTaskCodePk;
        this.taskCode = taskCode;
        this.attachGrpTaskPlan = attachGrpTaskPlan;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.appliesToDM = appliesToDM;
        this.appliesToDM = taskPlanCompletion;
    }
    public DmTaskCode(long dmTaskCodePk, String taskCode, String taskDesc, Long taskPlanMtsn, long attachGrpTaskPlan, String RStatus, String businessUnit, String appliesToDM, String taskPlanCompletion) {
       this.dmTaskCodePk = dmTaskCodePk;
       this.taskCode = taskCode;
       this.taskDesc = taskDesc;
       this.taskPlanMtsn = taskPlanMtsn;
       this.attachGrpTaskPlan = attachGrpTaskPlan;
       this.RStatus = RStatus;
       this.businessUnit = businessUnit;
       this.appliesToDM = appliesToDM;
       this.appliesToDM = taskPlanCompletion;
    }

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

}
