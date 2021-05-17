// LINT_TAG FEB4ECB65767E0B263D67478A56DFC7B401A7965C83A8D1B91EB192782A3964B
package com.tiptech.tipqadatamodel.dto;
import java.io.IOException;
import java.io.Serializable;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;
import java.sql.SQLException;


public class SFEDashboardSkillsDataDTO  extends BaseDTO implements Serializable {
    private String skill;
    private Timestamp dateSkillObtained;
    private Timestamp dateSkillExpires;
    private Timestamp classScheduledDate;

    public SFEDashboardSkillsDataDTO() {
    }

    public SFEDashboardSkillsDataDTO(Object[] element) {
        this.skill = (String) element[0];
        this.dateSkillObtained = (Timestamp) element[1];
        this.dateSkillExpires = (Timestamp) element[2];
        this.classScheduledDate = (Timestamp) element[3];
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
}