// LINT_TAG B4CB74AA7199D8CAC86A97B09C83246BC74EEC752234FA0D1343CCC69016FA17
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaLinkedDocumentsRequestDTO;
import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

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
    private List<CaLinkedDocumentsRequestDTO> initialLinkedDocuments;
    private boolean caLinkedDocumentModified;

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

    public List<CaLinkedDocumentsRequestDTO> getInitialLinkedDocuments() {
        return initialLinkedDocuments;
    }

    public void setInitialLinkedDocuments(List<CaLinkedDocumentsRequestDTO> initialLinkedDocuments) {
        this.initialLinkedDocuments = initialLinkedDocuments;
    }

    public boolean getCaLinkedDocumentModified() {
        return caLinkedDocumentModified;
    }

    public void setCaLinkedDocumentModified(boolean caLinkedDocumentModified) {
        this.caLinkedDocumentModified = caLinkedDocumentModified;
    }

    @Override
    public String toString() {
        return "CaCreateOrUpdateRequestDTO{" + "loginId=" + loginId + ", isCaCreating=" + isCaCreating + ", isCaUpdating=" + isCaUpdating + ", isCaDeleting=" + isCaDeleting + ", userAcceptedAllWarnings=" + userAcceptedAllWarnings + ", businessUnit=" + businessUnit + ", correct=" + correct + ", followupText=" + followupText + ", effectivenessText=" + effectivenessText + ", dateExtendedComments=" + dateExtendedComments + '}';
    }
    
    

}
