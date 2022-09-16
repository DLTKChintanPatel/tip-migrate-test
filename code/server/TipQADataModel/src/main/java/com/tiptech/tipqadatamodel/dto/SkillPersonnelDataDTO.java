// LINT_TAG 7797ABE133A4BD680F321C54AD99187888F9B0E8AC7CEA7351C8A505FBB6C528
package com.tiptech.tipqadatamodel.dto;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.io.Serializable;
import java.util.Date;

public class SkillPersonnelDataDTO  extends BaseDTO implements Serializable {
    private String loginId;
    private String skillLevel;
    private String businessUnit;
    private String rstatus;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateSkillObtained;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateSkillExpires;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateExtended;

    public SkillPersonnelDataDTO() {
    }

    public SkillPersonnelDataDTO(Object[] element) {
        this.loginId =(String) element[0];
        this.skillLevel = (String) element[1];
        this.businessUnit = (String) element[2];
        this.rstatus = (String) element[4];
        this.dateSkillObtained = (Date) element[5];
        this.dateSkillExpires = (Date) element[6];
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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

    public String getRstatus() {
        return rstatus;
    }

    public void setRstatus(String rstatus) {
        this.rstatus = rstatus;
    }

    public Date getDateSkillObtained() {
        return dateSkillObtained;
    }

    public void setDateSkillObtained(Date dateSkillObtained) {
        this.dateSkillObtained = dateSkillObtained;
    }

    public Date getDateSkillExpires() {
        return dateSkillExpires;
    }

    public void setDateSkillExpires(Date dateSkillExpires) {
        this.dateSkillExpires = dateSkillExpires;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }
}