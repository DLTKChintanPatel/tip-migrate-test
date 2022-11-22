// LINT_TAG FCDED187116BDFA363A63EEE9346AF405150B5DDCB178EED4CF88478E1524A38
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class UserSkillLevelAccessInfo {
    private String skillLevel;
    private String skillDesc;
    private String skillCurrent;
    private String hasSkillObtained;
    private String hasSkillExpired;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateExpired;
    private  String allowSupervisorOverride;

    public UserSkillLevelAccessInfo(Object[] element, Date today) {
        this.skillLevel = (String)element[0];
        this.skillDesc = (String)element[1];
        this.hasSkillObtained = (!isNull((Date)element[2])) ? "Yes" : "No";
        this.hasSkillExpired = hasSkillExpired(element, today);
        this.dateExpired = (this.hasSkillExpired.equals("Yes")? (Date)element[3] : null);
        this.skillCurrent = (isNull((Date)element[2])) ? "No" : ((this.hasSkillExpired.equals("Yes")? "No" : "Yes"));
        if( element.length > 5 ) {
            this.allowSupervisorOverride = (String)element[5];
        }
    }
    
    
    
    private String hasSkillExpired(Object[] element, Date today){
        String skillExpired = "";
        if(isNull((Date)element[3])){
            skillExpired ="";
        }
        else if(!isNull((Date)element[3]) && (( ((Date)element[3]).compareTo(today)>0 ) ||  ((Date)element[3]).equals(today))){
            //if there is an expire date, but the expire date is today or later
            skillExpired = "No";
        }
        else if(!isNull((Date)element[3]) &&  !isNull((Date)element[4]) && (( ((Date)element[4]).compareTo(today)>0 ) ||  ((Date)element[4]).equals(today))){
            //if the expire date has passed, but the date_extended is today or later
            skillExpired = "No";
        }
        else{
            skillExpired = "Yes";
        }
        return skillExpired;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getSkillDesc() {
        return skillDesc;
    }

    public void setSkillDesc(String skillDesc) {
        this.skillDesc = skillDesc;
    }

    public String getSkillCurrent() {
        return skillCurrent;
    }

    public void setSkillCurrent(String skillCurrent) {
        this.skillCurrent = skillCurrent;
    }

    public String getHasSkillObtained() {
        return hasSkillObtained;
    }

    public void setHasSkillObtained(String hasSkillObtained) {
        this.hasSkillObtained = hasSkillObtained;
    }

    public String getHasSkillExpired() {
        return hasSkillExpired;
    }

    public void setHasSkillExpired(String hasSkillExpired) {
        this.hasSkillExpired = hasSkillExpired;
    }

    public Date getDateExpired() {
        return dateExpired;
    }

    public void setDateExpired(Date dateExpired) {
        this.dateExpired = dateExpired;
    }

    public String getAllowSupervisorOverride() {
        return allowSupervisorOverride;
    }

    public void setAllowSupervisorOverride(String allowSupervisorOverride) {
        this.allowSupervisorOverride = allowSupervisorOverride;
    }
}
