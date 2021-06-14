// LINT_TAG 46958127D1BBC9FD8464AF6A686648D9F71606B70D19CD38738CB62A1FCE50E5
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
    private Date date_skill_obtained;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date date_skill_expired;

    public SkillPersonnelDataDTO() {
    }

    public SkillPersonnelDataDTO(Object[] element) {
        this.loginId =(String) element[0];
        this.skillLevel = (String) element[1];
        this.businessUnit = (String) element[2];
        this.rstatus = (String) element[4];
        this.date_skill_obtained = (Date) element[5];
        this.date_skill_expired = (Date) element[6];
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

    public Date getDate_skill_obtained() {
        return date_skill_obtained;
    }

    public void setDate_skill_obtained(Date date_skill_obtained) {
        this.date_skill_obtained = date_skill_obtained;
    }

    public Date getDate_skill_expired() {
        return date_skill_expired;
    }

    public void setDate_skill_expired(Date date_skill_expired) {
        this.date_skill_expired = date_skill_expired;
    }
}