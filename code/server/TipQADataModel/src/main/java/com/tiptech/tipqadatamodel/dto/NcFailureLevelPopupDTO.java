package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcFailureLevelPopup;

public class NcFailureLevelPopupDTO extends NcFailureLevelPopup {

    private String letterAndLine;
    private String compLvlDefectCodeDesc;
    private String subLvlCauseCodeDesc;
    private String subLvlDefectCodeDesc;
    private String subLvlFailureDesc;
    private String compLvlFailureDesc;
    private String additionalCommentText;
    private String compLvlfaultCorrectedDesc;
    private String dateRevisedStringForReport;
    private String unitLevelFailureComment;

    public String getLetterAndLine() {
        return letterAndLine;
    }

    public void setLetterAndLine(String letterAndLine) {
        this.letterAndLine = letterAndLine;
    }

    public String getCompLvlDefectCodeDesc() {
        return compLvlDefectCodeDesc;
    }

    public void setCompLvlDefectCodeDesc(String compLvlDefectCodeDesc) {
        this.compLvlDefectCodeDesc = compLvlDefectCodeDesc;
    }

    public String getSubLvlCauseCodeDesc() {
        return subLvlCauseCodeDesc;
    }

    public void setSubLvlCauseCodeDesc(String subLvlCauseCodeDesc) {
        this.subLvlCauseCodeDesc = subLvlCauseCodeDesc;
    }

    public String getSubLvlDefectCodeDesc() {
        return subLvlDefectCodeDesc;
    }

    public void setSubLvlDefectCodeDesc(String subLvlDefectCodeDesc) {
        this.subLvlDefectCodeDesc = subLvlDefectCodeDesc;
    }

    public String getSubLvlFailureDesc() {
        return subLvlFailureDesc;
    }

    public void setSubLvlFailureDesc(String subLvlFailureDesc) {
        this.subLvlFailureDesc = subLvlFailureDesc;
    }

    public String getCompLvlFailureDesc() {
        return compLvlFailureDesc;
    }

    public void setCompLvlFailureDesc(String compLvlFailureDesc) {
        this.compLvlFailureDesc = compLvlFailureDesc;
    }

    public String getAdditionalCommentText() {
        return additionalCommentText;
    }

    public void setAdditionalCommentText(String additionalCommentText) {
        this.additionalCommentText = additionalCommentText;
    }

    public String getCompLvlfaultCorrectedDesc() {
        return compLvlfaultCorrectedDesc;
    }

    public void setCompLvlfaultCorrectedDesc(String faultCorrectedDesc) {
        this.compLvlfaultCorrectedDesc = faultCorrectedDesc;
    }

    public String getDateRevisedStringForReport() {
        return dateRevisedStringForReport;
    }

    public void setDateRevisedStringForReport(String dateRevisedStringForReport) {
        this.dateRevisedStringForReport = dateRevisedStringForReport;
    }

    public String getUnitLevelFailureComment() {
        return unitLevelFailureComment;
    }

    public void setUnitLevelFailureComment(String unitLevelFailureComment) {
        this.unitLevelFailureComment = unitLevelFailureComment;
    }
}
