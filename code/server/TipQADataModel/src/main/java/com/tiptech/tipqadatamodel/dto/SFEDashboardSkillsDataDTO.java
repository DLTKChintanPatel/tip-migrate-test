// LINT_TAG 8EDCDF58769A60F789B62A1CEC6683E5CC3D3D890A9C863F88BE456310394B3D
package com.tiptech.tipqadatamodel.dto;
import java.io.Serializable;
import java.sql.Timestamp;
import java.util.Date;


public class SFEDashboardSkillsDataDTO  extends BaseDTO implements Serializable {
    private String skill;
    private Timestamp dateSkillObtained;
    private Timestamp dateSkillExpires;
    private Timestamp classScheduledDate;
    private Date dateExtended;

    public SFEDashboardSkillsDataDTO() {
    }

    public SFEDashboardSkillsDataDTO(Object[] element) {
        this.skill = (String) element[0];
        this.dateSkillObtained = (Timestamp) element[1];
        this.dateSkillExpires = (Timestamp) element[2];
        this.classScheduledDate = (Timestamp) element[3];
        this.dateExtended = element[4] != null ? (Date) element[4] : null;
    }

    public String getSkill() {
        return skill;
    }

    public void setSkill(String skill) {
        this.skill = skill;
    }

    public Timestamp getDateSkillObtained() {
        return dateSkillObtained;
    }

    public void setDateSkillObtained(Timestamp dateSkillObtained) {
        this.dateSkillObtained = dateSkillObtained;
    }

    public Timestamp getDateSkillExpires() {
        return dateSkillExpires;
    }

    public void setDateSkillExpires(Timestamp dateSkillExpires) {
        this.dateSkillExpires = dateSkillExpires;
    }

    public Timestamp getClassScheduledDate() {
        return classScheduledDate;
    }

    public void setClassScheduledDate(Timestamp classScheduledDate) {
        this.classScheduledDate = classScheduledDate;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }
}