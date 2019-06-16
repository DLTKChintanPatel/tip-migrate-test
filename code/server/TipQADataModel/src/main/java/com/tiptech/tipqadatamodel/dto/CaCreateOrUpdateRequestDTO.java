// LINT_TAG EFCDAFD141CB2B8068724ECD76F09065B4F656E19804A1397CA6692516023A79
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;

/**
 *
 * @author Anand
 */
public class CaCreateOrUpdateRequestDTO {

    //common
    private String loginId;
    private boolean isCaCreating;
    private boolean isCaUpdating;
    private boolean isCaDeleting;
    private boolean userAcceptedAllWarnings;
    private String businessUnit;
    private Correct correct;
    private String followupText;
    private String effectivenessText;
    private String dateExtendedComments;
    private String modLinkNum;

    public CaCreateOrUpdateRequestDTO(String loginId, boolean isCaCreating, boolean isCaUpdating, boolean isCaDeleting, boolean userAcceptedAllWarnings, String businessUnit, Correct correct) {
        this.loginId = loginId;
        this.isCaCreating = isCaCreating;
        this.isCaUpdating = isCaUpdating;
        this.isCaDeleting = isCaDeleting;
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
        this.businessUnit = businessUnit;
        this.correct = correct;
    }

    public CaCreateOrUpdateRequestDTO() {
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsCaCreating() {
        return isCaCreating;
    }

    public void setIsCaCreating(boolean isCaCreating) {
        this.isCaCreating = isCaCreating;
    }

    public boolean isIsCaUpdating() {
        return isCaUpdating;
    }

    public void setIsCaUpdating(boolean isCaUpdating) {
        this.isCaUpdating = isCaUpdating;
    }

    public boolean isIsCaDeleting() {
        return isCaDeleting;
    }

    public void setIsCaDeleting(boolean isCaDeleting) {
        this.isCaDeleting = isCaDeleting;
    }

    public boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public Correct getCorrect() {
        return correct;
    }

    public void setCorrect(Correct correct) {
        this.correct = correct;
    }    
    
    public String getFollowupText() {
        return followupText;
    }

    public void setFollowupText(String followupText) {
        this.followupText = followupText;
    }

    public String getEffectivenessText() {
        return effectivenessText;
    }

    public void setEffectivenessText(String effectivenessText) {
        this.effectivenessText = effectivenessText;
    }

    public String getModLinkNum() {
        return modLinkNum;
    }

    public void setModLinkNum(String modLinkNum) {
        this.modLinkNum = modLinkNum;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Create or Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public String getDateExtendedComments() {
        return dateExtendedComments;
    }

    public void setDateExtendedComments(String dateExtendedComments) {
        this.dateExtendedComments = dateExtendedComments;
    }

    @Override
    public String toString() {
        return "CaCreateOrUpdateRequestDTO{" + "loginId=" + loginId + ", isCaCreating=" + isCaCreating + ", isCaUpdating=" + isCaUpdating + ", isCaDeleting=" + isCaDeleting + ", userAcceptedAllWarnings=" + userAcceptedAllWarnings + ", businessUnit=" + businessUnit + ", correct=" + correct + ", followupText=" + followupText + ", effectivenessText=" + effectivenessText + ", dateExtendedComments=" + dateExtendedComments + '}';
    }
    
    

}
