// LINT_TAG 828265ED8827DF3E8576DAB88FDD9F1DCED97CB413F41FD5E208DE4CED4D8344
package com.tiptech.tipqadatamodel.dto;

public class TmJobCodeToSkillLevelRelationDetailsDTO {

    private long tmJobCodeToSkillsPk;
    private String jobCode;
    private String skillLevel;
    private String businessUnit;
    private String origBusinessUnit;
    private String skillDesc;

    public TmJobCodeToSkillLevelRelationDetailsDTO() {
    }

    public TmJobCodeToSkillLevelRelationDetailsDTO(Object[] element) {
        this.jobCode = (String) element[0];
        this.skillLevel = (String) element[1];
        this.businessUnit = (String) element[2];
        this.origBusinessUnit = (String) element[3];
        this.tmJobCodeToSkillsPk = element[4] == null ? null : (Long) ((Number) element[4]).longValue();
        this.skillDesc = (String) element[5];
    }

    public long getTmJobCodeToSkillsPk() {
        return tmJobCodeToSkillsPk;
    }

    public void setTmJobCodeToSkillsPk(long tmJobCodeToSkillsPk) {
        this.tmJobCodeToSkillsPk = tmJobCodeToSkillsPk;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getSkillDesc() {
        return skillDesc;
    }

    public void setSkillDesc(String skillDesc) {
        this.skillDesc = skillDesc;
    }

}
