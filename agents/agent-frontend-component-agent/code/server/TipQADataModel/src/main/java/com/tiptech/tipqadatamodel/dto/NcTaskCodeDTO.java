package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcTaskCodeDTO {

    private long ncTaskCodePk;
    private String taskCode;
    private String taskDesc;
    private Long taskPlanMtsn;
    private long attachGrpTaskPlan;
    private String RStatus;
    private String businessUnit;
    private String skillLevel;
    private String preventPriorTaskEditSeq;
    private String taskPlanType;
    private String memoText;

    public long getNcTaskCodePk() {
        return ncTaskCodePk;
    }

    public void setNcTaskCodePk(long ncTaskCodePk) {
        this.ncTaskCodePk = ncTaskCodePk;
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

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getPreventPriorTaskEditSeq() {
        return preventPriorTaskEditSeq;
    }

    public void setPreventPriorTaskEditSeq(String preventPriorTaskEditSeq) {
        this.preventPriorTaskEditSeq = preventPriorTaskEditSeq;
    }

    public String getTaskPlanType() {
        return taskPlanType;
    }

    public void setTaskPlanType(String taskPlanType) {
        this.taskPlanType = taskPlanType;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }
    
}
