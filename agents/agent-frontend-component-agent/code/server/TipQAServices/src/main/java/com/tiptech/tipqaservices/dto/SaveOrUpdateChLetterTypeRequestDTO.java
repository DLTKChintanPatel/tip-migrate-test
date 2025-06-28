// LINT_TAG EA259ECDDA1C0BBC15B18CF987FCA749FFA753FBFF7633F83A48684D28238DDD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChStandardLetter;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SaveOrUpdateChLetterTypeRequestDTO extends BaseRequestDTO {

    private ChStandardLetter chLetterType;
    private boolean introductionUpdated;
    private String introductionText;
    private boolean closingUpdated;
    private String closingText;

    private boolean isNew;
    private boolean isDeleting;

    public ChStandardLetter getChLetterType() {
        return chLetterType;
    }

    public void setChLetterType(ChStandardLetter chLetterType) {
        this.chLetterType = chLetterType;
    }

    public String getIntroductionText() {
        return introductionText;
    }

    public void setIntroductionText(String introductionText) {
        this.introductionText = introductionText;
    }

    public String getClosingText() {
        return closingText;
    }

    public void setClosingText(String closingText) {
        this.closingText = closingText;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public boolean isIntroductionUpdated() {
        return introductionUpdated;
    }

    public void setIntroductionUpdated(boolean introductionUpdated) {
        this.introductionUpdated = introductionUpdated;
    }

    public boolean isClosingUpdated() {
        return closingUpdated;
    }

    public void setClosingUpdated(boolean closingUpdated) {
        this.closingUpdated = closingUpdated;
    }

}
