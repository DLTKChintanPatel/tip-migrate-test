// LINT_TAG C4AA34D42D1669A73ACAB4243CD979C7961269A01DB559AF52A844C824A6E71F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class TmSkillLevelSaveUpdateDeleteRequestDTO extends BaseDTO{
    private GInspSkillLevel gInspSkillLevel;
    private String businessUnit;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private boolean isReactivating;
    private Boolean isAppicableProcModified;
    private Boolean isPreqReqSkillModified;
    private Boolean isCourseIdModified;
    private List<TmSkillToProc> tmSkillToProcList;
    private List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList;
    private List<TmSkillToCourseTemplate> tmSkillToCourseTemplateList;
    private boolean userAcceptedWarnings;

    public boolean isUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(boolean userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public GInspSkillLevel getgInspSkillLevel() {
        return gInspSkillLevel;
    }

    public void setgInspSkillLevel(GInspSkillLevel gInspSkillLevel) {
        this.gInspSkillLevel = gInspSkillLevel;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
    }

    public Boolean getIsAppicableProcModified() {
        return isAppicableProcModified;
    }

    public void setIsAppicableProcModified(Boolean isAppicableProcModified) {
        this.isAppicableProcModified = isAppicableProcModified;
    }

    public Boolean getIsPreqReqSkillModified() {
        return isPreqReqSkillModified;
    }

    public void setIsPreqReqSkillModified(Boolean isPreqReqSkillModified) {
        this.isPreqReqSkillModified = isPreqReqSkillModified;
    }

    public Boolean getIsCourseIdModified() {
        return isCourseIdModified;
    }

    public void setIsCourseIdModified(Boolean isCourseIdModified) {
        this.isCourseIdModified = isCourseIdModified;
    }

    public List<TmSkillToProc> getTmSkillToProcList() {
        return tmSkillToProcList;
    }

    public void setTmSkillToProcList(List<TmSkillToProc> tmSkillToProcList) {
        this.tmSkillToProcList = tmSkillToProcList;
    }

    public List<TmSkillToPrereqSkill> getTmSkillToPrereqSkillList() {
        return tmSkillToPrereqSkillList;
    }

    public void setTmSkillToPrereqSkillList(List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList) {
        this.tmSkillToPrereqSkillList = tmSkillToPrereqSkillList;
    }

    public List<TmSkillToCourseTemplate> getTmSkillToCourseTemplateList() {
        return tmSkillToCourseTemplateList;
    }

    public void setTmSkillToCourseTemplateList(List<TmSkillToCourseTemplate> tmSkillToCourseTemplateList) {
        this.tmSkillToCourseTemplateList = tmSkillToCourseTemplateList;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
